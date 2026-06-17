import { Player, Team, TeamAttributes, Game, PlayerBoxScore } from '../types';

export const calculateTeamAttributes = (players: Player[]): TeamAttributes => {
  if (players.length === 0) {
    return {
      scoring: 0, shooting: 0, playmaking: 0, perimeterDefense: 0, interiorDefense: 0,
      rebounding: 0, iq: 0, attack: 0, defense: 0, spacing: 0, finalStrength: 0
    };
  }

  const avg = (key: keyof Player['attributes']) =>
    players.reduce((sum, p) => sum + p.attributes[key], 0) / players.length;

  const scoring = avg('scoring');
  const shooting = avg('shooting');
  const playmaking = avg('playmaking');
  const perimeterDefense = avg('perimeterDefense');
  const interiorDefense = avg('interiorDefense');
  const rebounding = avg('rebounding');
  const iq = avg('iq');

  const attack = (scoring * 0.35) + (shooting * 0.25) + (playmaking * 0.25) + (iq * 0.15);
  const defense = (perimeterDefense * 0.40) + (interiorDefense * 0.40) + (rebounding * 0.20);

  const volume3P = players.reduce((sum, p) => sum + p.threePointVolume, 0) / players.length;
  const eliteShooters = players.filter(p => p.attributes.shooting > 85).length;
  const shooterBonusMap = [40, 55, 70, 82, 91, 99];
  const shooterBonus = shooterBonusMap[eliteShooters] || 99;

  const spacing = (shooting * 0.50) + (volume3P * 0.30) + (shooterBonus * 0.20);

  const finalStrength = (attack * 0.40) + (defense * 0.35) + (spacing * 0.15) + (iq * 0.10);

  return {
    scoring, shooting, playmaking, perimeterDefense, interiorDefense,
    rebounding, iq, attack, defense, spacing, finalStrength
  };
};

export const simulateGame = (homeTeam: Team, awayTeam: Team, gameNumber: number, isPlayoff: boolean = false): Game => {
  const homeAttrs = homeTeam.teamAttributes;
  const awayAttrs = awayTeam.teamAttributes;

  const homeRandom = 0.90 + Math.random() * 0.20;
  const awayRandom = 0.90 + Math.random() * 0.20;

  const homeGameStrength = homeAttrs.finalStrength * homeRandom;
  const awayGameStrength = awayAttrs.finalStrength * awayRandom;

  const homeBasePoints = 95 + (homeAttrs.attack * 0.35) + (homeAttrs.spacing * 0.20) - (awayAttrs.defense * 0.25);
  const awayBasePoints = 95 + (awayAttrs.attack * 0.35) + (awayAttrs.spacing * 0.20) - (homeAttrs.defense * 0.25);

  let homeScore = Math.round(homeBasePoints + (Math.random() * 20 - 10));
  let awayScore = Math.round(awayBasePoints + (Math.random() * 20 - 10));

  // Ensure winner matches higher strength
  if (homeGameStrength > awayGameStrength) {
    if (homeScore <= awayScore) homeScore = awayScore + Math.floor(Math.random() * 5) + 1;
  } else {
    if (awayScore <= homeScore) awayScore = homeScore + Math.floor(Math.random() * 5) + 1;
  }

  const winnerId = homeScore > awayScore ? homeTeam.id : awayTeam.id;

  const homeBoxScore = generateBoxScore(homeTeam, homeScore, awayTeam);
  const awayBoxScore = generateBoxScore(awayTeam, awayScore, homeTeam);

  return {
    id: `game_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    gameNumber,
    homeTeamId: homeTeam.id,
    awayTeamId: awayTeam.id,
    homeScore,
    awayScore,
    winnerId,
    played: true,
    isPlayoff,
    boxScore: {
      home: homeBoxScore,
      away: awayBoxScore
    }
  };
};

const generateBoxScore = (team: Team, totalPoints: number, opponent: Team): PlayerBoxScore[] => {
  const players = team.players;
  const teamAttrs = team.teamAttributes;
  const oppAttrs = opponent.teamAttributes;

  // Usage/Scoring weight
  const scoringWeights = players.map(p => p.attributes.scoring + p.attributes.shooting + (p.positionNumber === 1 ? 20 : 0));
  const totalScoringWeight = scoringWeights.reduce((a, b) => a + b, 0);

  // Playmaking weight
  const astWeights = players.map(p => p.attributes.playmaking + p.attributes.iq + (p.positionNumber === 1 ? 50 : 0));
  const totalAstWeight = astWeights.reduce((a, b) => a + b, 0);

  // Rebounding weight
  const rebWeights = players.map(p => p.attributes.rebounding + (p.positionNumber >= 4 ? 50 : 0));
  const totalRebWeight = rebWeights.reduce((a, b) => a + b, 0);

  const teamAst = Math.round(totalPoints / 4 + Math.random() * 10);
  const teamReb = Math.round(40 + (teamAttrs.rebounding - oppAttrs.rebounding) / 2 + Math.random() * 10);

  return players.map((p, i) => {
    const pts = Math.round((scoringWeights[i] / totalScoringWeight) * totalPoints);
    const ast = Math.round((astWeights[i] / totalAstWeight) * teamAst);
    const reb = Math.round((rebWeights[i] / totalRebWeight) * teamReb);

    const stl = Math.floor((p.attributes.perimeterDefense / 20) + Math.random() * 2);
    const blk = Math.floor((p.attributes.interiorDefense / 20) + (p.positionNumber >= 4 ? 1 : 0) + Math.random() * 2);
    const tov = Math.floor(Math.random() * 4);

    const threePM = p.attributes.shooting > 70 ? Math.floor(pts / 8 + Math.random() * 3) : Math.floor(Math.random() * 2);

    return {
      playerId: p.id,
      playerName: p.playerName,
      min: 48,
      pts,
      ast,
      reb,
      stl,
      blk,
      tov,
      threePM,
      fgPct: 40 + Math.random() * 20,
      threePPct: p.attributes.shooting / 2 + Math.random() * 10,
      ftPct: p.attributes.shooting / 1.2 + Math.random() * 10,
    };
  });
};
