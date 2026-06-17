import { useState, useEffect, useCallback } from 'react';
import { Player, Team, Game, SeasonState, DraftState, PlayoffSeries } from '../types';
import { ALL_HISTORICAL_TEAMS, LEAGUE_TEAMS } from '../data/mockData';
import { calculateTeamAttributes, simulateGame } from '../logic/gameEngine';

const SAVE_KEY = 'dinastydraft_save';

export const useGameState = () => {
  const [season, setSeason] = useState<SeasonState | null>(null);
  const [draft, setDraft] = useState<DraftState | null>(null);

  // Load game
  useEffect(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSeason(parsed.season);
        setDraft(parsed.draft);
      } catch (e) {
        console.error("Failed to load game", e);
      }
    }
  }, []);

  // Save game
  useEffect(() => {
    if (season || draft) {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ season, draft }));
    }
  }, [season, draft]);

  const startNewGame = useCallback((userTeamName: string) => {
    const userTeam: Team = {
      id: 'USER_TEAM',
      name: userTeamName,
      abbreviation: userTeamName.substring(0, 3).toUpperCase(),
      type: 'user',
      players: [],
      record: { wins: 0, losses: 0, pointsFor: 0, pointsAgainst: 0 },
      teamAttributes: calculateTeamAttributes([])
    };

    const draftTeams = [...ALL_HISTORICAL_TEAMS].sort(() => Math.random() - 0.5);

    setDraft({
      currentRound: 1,
      availableTeams: draftTeams,
      selectedPlayers: [],
      completed: false
    });

    setSeason({
      userTeamId: userTeam.id,
      teams: [userTeam, ...LEAGUE_TEAMS.map(t => ({
        ...t,
        teamAttributes: calculateTeamAttributes(t.players)
      }))],
      schedule: [],
      currentWeek: 0,
      isPlayoffs: false,
      playoffBracket: null,
      status: 'drafting'
    });
  }, []);

  const selectDraftPlayer = useCallback((player: Player) => {
    if (!draft || !season) return;

    const userTeam = season.teams.find(t => t.id === season.userTeamId);
    if (!userTeam) return;

    const updatedUserTeam = {
      ...userTeam,
      players: [...userTeam.players, player],
    };

    if (updatedUserTeam.players.length === 5) {
      updatedUserTeam.teamAttributes = calculateTeamAttributes(updatedUserTeam.players);

      // Generate Schedule
      const schedule = generateSchedule([updatedUserTeam, ...season.teams.filter(t => t.id !== season.userTeamId)]);

      setSeason({
        ...season,
        teams: [updatedUserTeam, ...season.teams.filter(t => t.id !== season.userTeamId)],
        schedule,
        status: 'regular_season'
      });
      setDraft({
        ...draft,
        completed: true
      });
    } else {
      setDraft({
        ...draft,
        currentRound: draft.currentRound + 1,
        selectedPlayers: [...draft.selectedPlayers, player]
      });
      setSeason({
        ...season,
        teams: [updatedUserTeam, ...season.teams.filter(t => t.id !== season.userTeamId)]
      });
    }
  }, [draft, season]);

  const simulateNextGames = useCallback((count: number) => {
    if (!season || season.status !== 'regular_season') return;

    const updatedSchedule = [...season.schedule];
    const updatedTeams = [...season.teams];

    let simulated = 0;
    for (let i = 0; i < updatedSchedule.length && simulated < count; i++) {
      const game = updatedSchedule[i];
      if (!game.played && !game.isPlayoff) {
        const homeTeam = updatedTeams.find(t => t.id === game.homeTeamId)!;
        const awayTeam = updatedTeams.find(t => t.id === game.awayTeamId)!;

        const result = simulateGame(homeTeam, awayTeam, game.gameNumber);
        updatedSchedule[i] = result;

        // Update records
        const winner = updatedTeams.find(t => t.id === result.winnerId)!;
        const loser = updatedTeams.find(t => t.id === (result.winnerId === homeTeam.id ? awayTeam.id : homeTeam.id))!;

        winner.record.wins++;
        loser.record.losses++;

        homeTeam.record.pointsFor += result.homeScore;
        homeTeam.record.pointsAgainst += result.awayScore;
        awayTeam.record.pointsFor += result.awayScore;
        awayTeam.record.pointsAgainst += result.homeScore;

        // Simulate other teams' games to keep records balanced
        updatedTeams.filter(t => t.id !== homeTeam.id && t.id !== awayTeam.id).forEach(t => {
          const winProb = t.teamAttributes.finalStrength / 200 + 0.25; // roughly
          if (Math.random() < winProb) {
            t.record.wins++;
            t.record.pointsFor += 110;
            t.record.pointsAgainst += 105;
          } else {
            t.record.losses++;
            t.record.pointsFor += 105;
            t.record.pointsAgainst += 110;
          }
        });

        simulated++;
      }
    }

    // Ensure all teams have 82 games at the end
    const allRegularPlayed = updatedSchedule.every(g => g.isPlayoff || g.played);
    if (allRegularPlayed) {
        updatedTeams.forEach(t => {
            const currentGames = t.record.wins + t.record.losses;
            if (currentGames < 82) {
                const remaining = 82 - currentGames;
                for(let r=0; r<remaining; r++) {
                    const winProb = t.teamAttributes.finalStrength / 200 + 0.25;
                    if (Math.random() < winProb) {
                        t.record.wins++;
                        t.record.pointsFor += 110;
                        t.record.pointsAgainst += 105;
                    } else {
                        t.record.losses++;
                        t.record.pointsFor += 105;
                        t.record.pointsAgainst += 110;
                    }
                }
            }
        });
    }

    setSeason({
      ...season,
      schedule: updatedSchedule,
      teams: updatedTeams,
      status: allRegularPlayed ? 'playoffs' : 'regular_season'
    });

    if (allRegularPlayed) {
      startPlayoffs(updatedTeams, updatedSchedule);
    }
  }, [season]);

  const startPlayoffs = (teams: Team[], schedule: Game[]) => {
    const sortedTeams = [...teams].sort((a, b) => {
      if (b.record.wins !== a.record.wins) return b.record.wins - a.record.wins;
      return (b.record.pointsFor - b.record.pointsAgainst) - (a.record.pointsFor - a.record.pointsAgainst);
    }).slice(0, 16);

    const series: PlayoffSeries[] = [];
    for (let i = 0; i < 8; i++) {
      series.push({
        id: `series_r1_${i}`,
        team1Id: sortedTeams[i].id,
        team2Id: sortedTeams[15 - i].id,
        team1Wins: 0,
        team2Wins: 0,
        games: [],
        winnerId: null,
        round: 1,
        seed1: i + 1,
        seed2: 16 - i
      });
    }

    setSeason(prev => prev ? {
      ...prev,
      teams,
      schedule,
      isPlayoffs: true,
      playoffBracket: series,
      status: 'playoffs'
    } : null);
  };

  const simulatePlayoffGame = useCallback((seriesId: string) => {
    if (!season || !season.playoffBracket) return;

    const updatedBracket = JSON.parse(JSON.stringify(season.playoffBracket));
    const seriesIndex = updatedBracket.findIndex(s => s.id === seriesId);
    if (seriesIndex === -1 || updatedBracket[seriesIndex].winnerId) return;

    const series = updatedBracket[seriesIndex];
    const homeTeam = season.teams.find(t => t.id === (series.games.length % 2 === 0 ? series.team1Id : series.team2Id))!;
    const awayTeam = season.teams.find(t => t.id === (homeTeam.id === series.team1Id ? series.team2Id : series.team1Id))!;

    const result = simulateGame(homeTeam, awayTeam, series.games.length + 1, true);
    result.seriesId = series.id;

    series.games.push(result);
    if (result.winnerId === series.team1Id) {
      series.team1Wins++;
    } else {
      series.team2Wins++;
    }

    if (series.team1Wins === 4) series.winnerId = series.team1Id;
    if (series.team2Wins === 4) series.winnerId = series.team2Id;

    // Check if round finished
    const currentRound = series.round;
    const roundSeries = updatedBracket.filter(s => s.round === currentRound);
    if (roundSeries.every(s => s.winnerId)) {
      if (roundSeries.length > 1) {
        // Next round
        const nextRoundSeries: PlayoffSeries[] = [];
        for (let i = 0; i < roundSeries.length; i += 2) {
          nextRoundSeries.push({
            id: `series_r${currentRound + 1}_${i / 2}`,
            team1Id: roundSeries[i].winnerId!,
            team2Id: roundSeries[i + 1].winnerId!,
            team1Wins: 0,
            team2Wins: 0,
            games: [],
            winnerId: null,
            round: currentRound + 1,
            seed1: roundSeries[i].seed1,
            seed2: roundSeries[i+1].seed1
          });
        }
        updatedBracket.push(...nextRoundSeries);
      } else {
        // Final finished
        setSeason(prev => prev ? { ...prev, playoffBracket: updatedBracket, status: 'finished' } : null);
        return;
      }
    }

    setSeason(prev => prev ? { ...prev, playoffBracket: updatedBracket } : null);
  }, [season]);

  const resetGame = () => {
    localStorage.removeItem(SAVE_KEY);
    setSeason(null);
    setDraft(null);
  };

  return {
    season,
    draft,
    startNewGame,
    selectDraftPlayer,
    simulateNextGames,
    simulatePlayoffGame,
    resetGame
  };
};

function generateSchedule(teams: Team[]): Game[] {
  const schedule: Game[] = [];
  let gameNum = 1;
  // Simplified schedule: each team plays others roughly equal times to reach 82
  // For 30 teams, playing each other ~2.8 times. We'll just do a loop.
  for (let i = 0; i < 82; i++) {
    for (let j = 0; j < teams.length; j++) {
      const homeTeam = teams[j];
      const awayTeam = teams[(j + i + 1) % teams.length];

      // Only add if user team is involved or to fill up other games
      // In a real 82 game season every team plays 82.
      // For MVP, let's just make sure user has 82 games and others have too.
      // A simple way is a round robin repeated.
    }
  }

  // Real 82 game schedule for 30 teams is complex.
  // Let's just generate 82 games for the user and simulate others' records proportionally.
  const userTeam = teams.find(t => t.id === 'USER_TEAM')!;
  const otherTeams = teams.filter(t => t.id !== 'USER_TEAM');

  for (let i = 0; i < 82; i++) {
    const opponent = otherTeams[i % otherTeams.length];
    schedule.push({
      id: `reg_${i}`,
      gameNumber: i + 1,
      homeTeamId: i % 2 === 0 ? userTeam.id : opponent.id,
      awayTeamId: i % 2 === 0 ? opponent.id : userTeam.id,
      homeScore: 0,
      awayScore: 0,
      winnerId: null,
      played: false,
      isPlayoff: false
    });
  }

  // To make standings work, we need other teams to have played games too.
  // We'll simulate their games against each other when user simulates.

  return schedule;
}
