import React from 'react';
import { SeasonState, Team, PlayoffSeries } from '../types';
import { ChevronLeft, Trophy } from 'lucide-react';

interface PlayoffsScreenProps {
  season: SeasonState;
  onSimulateSeries: (seriesId: string) => void;
  onBack: () => void;
}

const PlayoffsScreen: React.FC<PlayoffsScreenProps> = ({ season, onSimulateSeries, onBack }) => {
  const bracket = season.playoffBracket || [];

  const renderSeries = (series: PlayoffSeries) => {
    const team1 = season.teams.find(t => t.id === series.team1Id)!;
    const team2 = season.teams.find(t => t.id === series.team2Id)!;

    return (
      <div key={series.id} className="bg-card border border-slate-700 rounded-xl p-3 shadow-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[9px] font-bold text-secondary uppercase">Série {series.round}</span>
          {series.winnerId && <Trophy size={12} className="text-accent" />}
        </div>

        <div className="space-y-2">
          <TeamRow team={team1} wins={series.team1Wins} isWinner={series.winnerId === team1.id} isUser={team1.id === season.userTeamId} />
          <TeamRow team={team2} wins={series.team2Wins} isWinner={series.winnerId === team2.id} isUser={team2.id === season.userTeamId} />
        </div>

        {!series.winnerId && (
          <button
            onClick={() => onSimulateSeries(series.id)}
            className="w-full mt-3 bg-primary/20 hover:bg-primary text-primary hover:text-white text-[10px] font-black py-1.5 rounded transition-all"
          >
            SIMULAR JOGO
          </button>
        )}
      </div>
    );
  };

  const rounds = [1, 2, 3, 4];

  return (
    <div className="min-h-screen bg-background text-white p-6">
      <div className="max-w-[1400px] mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 bg-card border border-slate-700 rounded-full text-secondary hover:text-white">
              <ChevronLeft size={20} />
            </button>
            <h1 className="text-4xl font-black italic uppercase">Chaveamento dos <span className="text-primary">Playoffs</span></h1>
          </div>
          {season.status === 'finished' && (
            <div className="bg-accent/10 border border-accent/20 px-6 py-3 rounded-2xl flex items-center gap-3">
              <Trophy className="text-accent" />
              <div>
                <p className="text-[10px] font-bold text-accent uppercase">Campeão Final</p>
                <p className="font-black text-xl italic uppercase">
                  {season.teams.find(t => t.id === bracket.find(s => s.round === 4)?.winnerId)?.name}
                </p>
              </div>
            </div>
          )}
        </header>

        <div className="flex gap-8 overflow-x-auto pb-8 min-h-[600px] items-start">
          {rounds.map(round => {
            const roundSeries = bracket.filter(s => s.round === round);
            if (roundSeries.length === 0 && round > 1) return null;

            return (
              <div key={round} className="flex-1 min-w-[250px] space-y-8">
                <div className="text-center py-2 bg-slate-800 rounded-lg border border-slate-700">
                  <span className="text-xs font-black text-secondary uppercase italic">
                    {round === 1 ? 'Primeira Rodada' : round === 2 ? 'Semifinais' : round === 3 ? 'Finais' : 'Grande Final'}
                  </span>
                </div>
                <div className={`flex flex-col justify-around h-full gap-8 ${round > 1 ? 'pt-8' : ''}`}>
                  {roundSeries.map(renderSeries)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const TeamRow = ({ team, wins, isWinner, isUser }: { team: Team, wins: number, isWinner: boolean, isUser: boolean }) => (
  <div className={`flex items-center justify-between p-2 rounded-lg ${isWinner ? 'bg-success/10' : 'bg-slate-800/50'} ${isUser ? 'border border-primary/40' : ''}`}>
    <div className="flex items-center gap-2 overflow-hidden">
      <span className="text-[10px] font-black text-secondary w-4 text-center">{team.abbreviation.substring(0, 2)}</span>
      <span className={`text-xs font-bold truncate ${isWinner ? 'text-success' : 'text-white'}`}>{team.name.split(' ')[0]}</span>
    </div>
    <span className={`text-sm font-black ${isWinner ? 'text-success' : wins === 3 ? 'text-accent' : 'text-white'}`}>{wins}</span>
  </div>
);

export default PlayoffsScreen;
