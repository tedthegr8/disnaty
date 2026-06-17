import React, { useState } from 'react';
import { Game, SeasonState } from '../types';
import Scoreboard from '../components/Scoreboard';
import BoxScoreTable from '../components/BoxScoreTable';
import { X, Trophy } from 'lucide-react';

interface GameSimScreenProps {
  game: Game;
  season: SeasonState;
  onClose: () => void;
}

const GameSimScreen: React.FC<GameSimScreenProps> = ({ game, season, onClose }) => {
  const homeTeam = season.teams.find(t => t.id === game.homeTeamId)!;
  const awayTeam = season.teams.find(t => t.id === game.awayTeamId)!;
  const [tab, setTab] = useState<'summary' | 'boxscore'>('summary');

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 overflow-y-auto p-6 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-[2rem] overflow-hidden shadow-2xl">

        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div>
            <h3 className="text-secondary font-bold uppercase tracking-widest text-[10px]">
              {game.isPlayoff ? 'PLAYOFFS - JOGO DA SÉRIE' : `TEMPORADA REGULAR - JOGO ${game.gameNumber}`}
            </h3>
            <h2 className="text-xl font-black italic uppercase text-white">Resultado da Partida</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-all text-secondary">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 space-y-8">
          <Scoreboard game={game} homeTeam={homeTeam} awayTeam={awayTeam} />

          {/* Navigation Tabs */}
          <div className="flex gap-4 border-b border-slate-800">
            <button
              onClick={() => setTab('summary')}
              className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all relative ${
                tab === 'summary' ? 'text-primary' : 'text-secondary hover:text-white'
              }`}
            >
              Destaques
              {tab === 'summary' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"></div>}
            </button>
            <button
              onClick={() => setTab('boxscore')}
              className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all relative ${
                tab === 'boxscore' ? 'text-primary' : 'text-secondary hover:text-white'
              }`}
            >
              Box Score
              {tab === 'boxscore' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"></div>}
            </button>
          </div>

          {tab === 'summary' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <TeamSummary team={awayTeam} boxScore={game.boxScore?.away || []} isWinner={game.winnerId === awayTeam.id} />
              <TeamSummary team={homeTeam} boxScore={game.boxScore?.home || []} isWinner={game.winnerId === homeTeam.id} />
            </div>
          )}

          {tab === 'boxscore' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <BoxScoreTable stats={game.boxScore?.away || []} teamName={awayTeam.name} />
              <BoxScoreTable stats={game.boxScore?.home || []} teamName={homeTeam.name} />
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-800/50 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="bg-white text-background px-8 py-3 rounded-xl font-black uppercase tracking-tighter hover:bg-slate-200 transition-all"
          >
            CONTINUAR
          </button>
        </div>
      </div>
    </div>
  );
};

const TeamSummary = ({ team, boxScore, isWinner }: { team: any, boxScore: any[], isWinner: boolean }) => {
  const topScorer = [...boxScore].sort((a, b) => b.pts - a.pts)[0];

  return (
    <div className={`p-6 rounded-2xl border-2 transition-all ${isWinner ? 'bg-primary/5 border-primary/20' : 'bg-slate-800/50 border-slate-700'}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-lg font-black text-white uppercase">{team.abbreviation}</h4>
          <p className="text-xs text-secondary font-bold uppercase">{isWinner ? 'Vencedor' : 'Derrotado'}</p>
        </div>
        {isWinner && <Trophy className="text-accent" size={24} />}
      </div>

      {topScorer && (
        <div className="space-y-2">
          <p className="text-[10px] text-secondary font-black uppercase tracking-widest">Destaque</p>
          <div className="bg-slate-900/50 p-4 rounded-xl">
            <h5 className="font-bold text-white">{topScorer.playerName}</h5>
            <div className="flex gap-4 mt-1">
              <div className="text-xs">
                <span className="text-secondary mr-1">PTS:</span>
                <span className="font-bold text-white">{topScorer.pts}</span>
              </div>
              <div className="text-xs">
                <span className="text-secondary mr-1">REB:</span>
                <span className="font-bold text-white">{topScorer.reb}</span>
              </div>
              <div className="text-xs">
                <span className="text-secondary mr-1">AST:</span>
                <span className="font-bold text-white">{topScorer.ast}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameSimScreen;
