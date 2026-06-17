import React from 'react';
import { Game, Team } from '../types';

interface ScoreboardProps {
  game: Game;
  homeTeam: Team;
  awayTeam: Team;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ game, homeTeam, awayTeam }) => {
  return (
    <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-6 shadow-2xl">
      <div className="flex justify-between items-center gap-8">
        {/* Away Team */}
        <div className="flex flex-col items-center flex-1">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-2 border-2 border-slate-700">
            <span className="text-xl font-black text-white">{awayTeam.abbreviation}</span>
          </div>
          <h4 className="text-sm font-bold text-secondary text-center uppercase tracking-wider">{awayTeam.name}</h4>
        </div>

        {/* Score */}
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-4">
            <span className={`text-5xl font-black ${game.winnerId === awayTeam.id ? 'text-white' : 'text-slate-500'}`}>
              {game.awayScore}
            </span>
            <span className="text-2xl font-bold text-slate-700">-</span>
            <span className={`text-5xl font-black ${game.winnerId === homeTeam.id ? 'text-white' : 'text-slate-500'}`}>
              {game.homeScore}
            </span>
          </div>
          <div className="mt-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Final</span>
          </div>
        </div>

        {/* Home Team */}
        <div className="flex flex-col items-center flex-1">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-2 border-2 border-slate-700">
            <span className="text-xl font-black text-white">{homeTeam.abbreviation}</span>
          </div>
          <h4 className="text-sm font-bold text-secondary text-center uppercase tracking-wider">{homeTeam.name}</h4>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
