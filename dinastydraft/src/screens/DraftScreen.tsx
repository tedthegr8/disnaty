import React, { useState, useMemo } from 'react';
import { DraftState, Player, Team } from '../types';
import PlayerCard from '../components/PlayerCard';
import { CheckCircle2, Lock } from 'lucide-react';

interface DraftScreenProps {
  draft: DraftState;
  userTeam: Team;
  onSelectPlayer: (player: Player) => void;
}

const DraftScreen: React.FC<DraftScreenProps> = ({ draft, userTeam, onSelectPlayer }) => {
  const currentHistoricalTeam = useMemo(() => {
    // Pick a team that hasn't been picked yet
    // For simplicity, we just use the current round index to pick from availableTeams
    return draft.availableTeams[draft.currentRound - 1];
  }, [draft.currentRound, draft.availableTeams]);

  const positions = [
    { number: 1, label: 'Armador' },
    { number: 2, label: 'Ala-armador' },
    { number: 3, label: 'Ala' },
    { number: 4, label: 'Ala-pivô' },
    { number: 5, label: 'Pivô' },
  ];

  const selectedPositions = userTeam.players.map(p => p.positionNumber);

  return (
    <div className="min-h-screen bg-background text-white p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h2 className="text-secondary font-bold uppercase tracking-widest text-xs">Rodada {draft.currentRound} de 5</h2>
            <h1 className="text-4xl font-black italic uppercase">Draft Inicial</h1>
          </div>
          <div className="text-right">
            <h3 className="text-xl font-black text-primary uppercase">{userTeam.name}</h3>
            <p className="text-secondary text-xs uppercase font-bold">Gerenciando Elenco</p>
          </div>
        </header>

        {/* Selected Positions Status */}
        <div className="grid grid-cols-5 gap-4">
          {positions.map(pos => {
            const player = userTeam.players.find(p => p.positionNumber === pos.number);
            return (
              <div key={pos.number} className={`p-4 rounded-2xl border-2 transition-all ${
                player ? 'bg-primary/10 border-primary shadow-lg shadow-primary/10' : 'bg-card border-slate-700'
              }`}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-black text-secondary uppercase">{pos.label}</span>
                  {player && <CheckCircle2 size={14} className="text-primary" />}
                </div>
                <div className={`font-bold ${player ? 'text-white' : 'text-slate-600'}`}>
                  {player ? player.playerName : 'ABERTO'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Current Choice */}
        <div className="space-y-6 bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black uppercase italic">
              Time Disponível: <span className="text-primary">{currentHistoricalTeam.name}</span>
            </h2>
            <p className="text-secondary text-sm">Escolha 1 jogador para uma posição ainda não preenchida.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {currentHistoricalTeam.players.map(player => {
              const isPositionTaken = selectedPositions.includes(player.positionNumber);
              return (
                <div key={player.id} className="relative group">
                  <PlayerCard
                    player={player}
                    disabled={isPositionTaken}
                    onClick={() => onSelectPlayer(player)}
                  />
                  {isPositionTaken && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[2px] rounded-xl pointer-events-none">
                      <div className="bg-slate-800 p-2 rounded-full border border-slate-700">
                        <Lock size={24} className="text-slate-500" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DraftScreen;
