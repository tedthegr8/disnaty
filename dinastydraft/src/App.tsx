import React, { useState, useEffect, useMemo } from 'react';
import { useGameState } from './hooks/useGameState';
import Home from './screens/HomeScreen';
import DraftScreen from './screens/DraftScreen';
import SeasonScreen from './screens/SeasonScreen';
import GameSimScreen from './screens/GameSimScreen';
import StandingsTable from './components/StandingsTable';
import PlayerCard from './components/PlayerCard';
import PlayoffsScreen from './screens/PlayoffsScreen';
import { ChevronLeft } from 'lucide-react';

function App() {
  const {
    season,
    draft,
    startNewGame,
    selectDraftPlayer,
    simulateNextGames,
    simulatePlayoffGame,
    resetGame
  } = useGameState();

  const [view, setView] = useState<'home' | 'draft' | 'season' | 'roster' | 'standings' | 'playoffs' | 'game_sim'>('home');

  // Sync view with game state
  useEffect(() => {
    if (season) {
      if (season.status === 'drafting') setView('draft');
      else if (view === 'home' || view === 'draft') setView('season');
    } else {
      setView('home');
    }
  }, [season, view]);

  // Find the most recently played game involving the user team
  const lastUserGame = useMemo(() => {
    if (!season) return null;

    // Check playoffs first
    if (season.playoffBracket) {
      const allPlayoffGames = season.playoffBracket.flatMap(s => s.games);
      const userPlayoffGame = [...allPlayoffGames].reverse().find(g => g.homeTeamId === season.userTeamId || g.awayTeamId === season.userTeamId);
      if (userPlayoffGame) return userPlayoffGame;
    }

    return [...season.schedule].reverse().find(g => g.played && (g.homeTeamId === season.userTeamId || g.awayTeamId === season.userTeamId));
  }, [season]);

  const [showLastGame, setShowLastGame] = useState(false);

  // Show result when a game is played
  useEffect(() => {
    if (lastUserGame && view === 'season') {
       setShowLastGame(true);
    }
  }, [lastUserGame?.id, view]);

  if (view === 'home') {
    return <Home
      onNewGame={() => {
        const name = prompt("Qual o nome do seu time?") || "Meu Time";
        startNewGame(name);
      }}
      onContinue={() => setView('season')}
      hasSavedGame={!!season}
    />;
  }

  if (view === 'draft' && draft && season) {
    const userTeam = season.teams.find(t => t.id === season.userTeamId)!;
    return <DraftScreen
      draft={draft}
      userTeam={userTeam}
      onSelectPlayer={selectDraftPlayer}
    />;
  }

  if (season) {
    const userTeam = season.teams.find(t => t.id === season.userTeamId)!;

    return (
      <div className="bg-background min-h-screen">
        {view === 'season' && (
          <SeasonScreen
            season={season}
            onSimulate={(count) => {
              simulateNextGames(count);
              if (count === 1) setShowLastGame(true);
            }}
            onViewRoster={() => setView('roster')}
            onViewStandings={() => setView('standings')}
            onViewPlayoffs={() => setView('playoffs')}
          />
        )}

        {view === 'playoffs' && (
          <PlayoffsScreen
            season={season}
            onSimulateSeries={(sid) => {
              simulatePlayoffGame(sid);
              setShowLastGame(true);
            }}
            onBack={() => setView('season')}
          />
        )}

        {view === 'roster' && (
          <div className="p-8 max-w-7xl mx-auto space-y-8">
            <button onClick={() => setView('season')} className="flex items-center gap-2 text-secondary hover:text-white font-bold">
              <ChevronLeft size={20} /> VOLTAR PARA TEMPORADA
            </button>
            <h1 className="text-4xl font-black italic uppercase">Elenco: <span className="text-primary">{userTeam.name}</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {userTeam.players.map(p => (
                <PlayerCard key={p.id} player={p} />
              ))}
            </div>

            <div className="bg-card p-8 rounded-3xl border border-slate-700">
               <h2 className="text-2xl font-black uppercase italic mb-6">Atributos Coletivos</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <StatBox label="Ataque" value={userTeam.teamAttributes.attack} />
                  <StatBox label="Defesa" value={userTeam.teamAttributes.defense} />
                  <StatBox label="Espaçamento" value={userTeam.teamAttributes.spacing} />
                  <StatBox label="Força Final" value={userTeam.teamAttributes.finalStrength} />
               </div>
            </div>
          </div>
        )}

        {view === 'standings' && (
          <div className="p-8 max-w-4xl mx-auto space-y-8">
            <button onClick={() => setView('season')} className="flex items-center gap-2 text-secondary hover:text-white font-bold">
              <ChevronLeft size={20} /> VOLTAR PARA TEMPORADA
            </button>
            <h1 className="text-4xl font-black italic uppercase">Classificação Geral</h1>
            <StandingsTable teams={season.teams} userTeamId={season.userTeamId} />
          </div>
        )}

        {showLastGame && lastUserGame && (
          <GameSimScreen
            game={lastUserGame}
            season={season}
            onClose={() => setShowLastGame(false)}
          />
        )}

        <div className="fixed bottom-4 right-4">
          <button onClick={resetGame} className="bg-danger/20 hover:bg-danger text-danger hover:text-white px-4 py-2 rounded-lg text-xs font-bold transition-all">
            REINICIAR TUDO
          </button>
        </div>
      </div>
    );
  }

  return <div>Loading...</div>;
}

const StatBox = ({ label, value }: { label: string, value: number }) => (
  <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
    <div className="text-[10px] font-black text-secondary uppercase mb-1">{label}</div>
    <div className="text-3xl font-black text-white">{value.toFixed(1)}</div>
  </div>
);

export default App;
