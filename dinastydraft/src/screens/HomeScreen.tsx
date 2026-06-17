import React from 'react';
import { Trophy, Play, Info } from 'lucide-react';

interface HomeProps {
  onNewGame: () => void;
  onContinue?: () => void;
  hasSavedGame: boolean;
}

const Home: React.FC<HomeProps> = ({ onNewGame, onContinue, hasSavedGame }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-white">
      <div className="max-w-md w-full text-center space-y-12">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="bg-primary p-4 rounded-3xl shadow-2xl shadow-primary/20">
              <Trophy size={64} className="text-white" />
            </div>
          </div>
          <h1 className="text-6xl font-black italic tracking-tighter uppercase">
            Dinasty<span className="text-primary">Draft</span>
          </h1>
          <p className="text-secondary font-medium tracking-wide uppercase text-sm">Simulador Histórico de Basquete</p>
        </div>

        <div className="space-y-4">
          {hasSavedGame && (
            <button
              onClick={onContinue}
              className="w-full bg-white text-background font-black py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-slate-200 transition-all transform hover:scale-[1.02]"
            >
              <Play fill="currentColor" /> CONTINUAR JOGADA
            </button>
          )}

          <button
            onClick={onNewGame}
            className={`w-full font-black py-4 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] ${
              hasSavedGame ? 'bg-slate-800 text-white border border-slate-700 hover:bg-slate-700' : 'bg-primary text-white hover:bg-blue-600'
            }`}
          >
            NOVA TEMPORADA
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <InfoCard label="30" sub="Times" />
          <InfoCard label="82" sub="Jogos" />
          <InfoCard label="16" sub="Playoffs" />
        </div>
      </div>
    </div>
  );
};

const InfoCard = ({ label, sub }: { label: string, sub: string }) => (
  <div className="bg-card border border-slate-700 p-4 rounded-2xl">
    <div className="text-2xl font-black text-white">{label}</div>
    <div className="text-[10px] text-secondary font-bold uppercase tracking-widest">{sub}</div>
  </div>
);

export default Home;
