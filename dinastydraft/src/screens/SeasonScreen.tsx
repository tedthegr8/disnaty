import React from 'react';
import { SeasonState, Team, Game } from '../types';
import StandingsTable from '../components/StandingsTable';
import { Calendar, Play, ChevronRight, BarChart3, Users } from 'lucide-react';

interface SeasonScreenProps {
  season: SeasonState;
  onSimulate: (count: number) => void;
  onViewRoster: () => void;
  onViewStandings: () => void;
  onViewPlayoffs: () => void;
}

const SeasonScreen: React.FC<SeasonScreenProps> = ({ season, onSimulate, onViewRoster, onViewStandings, onViewPlayoffs }) => {
  const userTeam = season.teams.find(t => t.id === season.userTeamId)!;
  const nextGame = season.schedule.find(g => !g.played);
  const playedGames = season.schedule.filter(g => g.played).reverse().slice(0, 5);

  return (
    <div className="min-h-screen bg-background text-white p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left Sidebar - Stats & Navigation */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-card p-6 rounded-3xl border border-slate-700">
            <h2 className="text-secondary font-bold uppercase tracking-widest text-[10px] mb-1">Seu Time</h2>
            <h1 className="text-2xl font-black italic uppercase mb-4">{userTeam.name}</h1>

            <div className="flex items-center justify-between p-4 bg-slate-800 rounded-2xl">
              <div className="text-center">
                <div className="text-2xl font-black text-white">{userTeam.record.wins}</div>
                <div className="text-[10px] text-secondary font-bold uppercase">Vitórias</div>
              </div>
              <div className="h-8 w-px bg-slate-700"></div>
              <div className="text-center">
                <div className="text-2xl font-black text-white">{userTeam.record.losses}</div>
                <div className="text-[10px] text-secondary font-bold uppercase">Derrotas</div>
              </div>
            </div>

            <nav className="mt-8 space-y-2">
              <NavButton icon={<Users size={18} />} label="Elenco" onClick={onViewRoster} />
              <NavButton icon={<BarChart3 size={18} />} label="Classificação" onClick={onViewStandings} />
              {season.status === 'playoffs' && (
                <NavButton icon={<Calendar size={18} />} label="Playoffs" onClick={onViewPlayoffs} active />
              )}
            </nav>
          </div>

          <div className="bg-card p-6 rounded-3xl border border-slate-700">
            <h3 className="font-bold text-sm mb-4 uppercase">Últimos Jogos</h3>
            <div className="space-y-3">
              {playedGames.map(game => {
                const isHome = game.homeTeamId === userTeam.id;
                const oppId = isHome ? game.awayTeamId : game.homeTeamId;
                const opp = season.teams.find(t => t.id === oppId)!;
                const win = game.winnerId === userTeam.id;
                const userScore = isHome ? game.homeScore : game.awayScore;
                const oppScore = isHome ? game.awayScore : game.homeScore;

                return (
                  <div key={game.id} className="flex items-center justify-between text-xs">
                    <span className={`w-6 h-6 rounded flex items-center justify-center font-black ${win ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                      {win ? 'V' : 'D'}
                    </span>
                    <span className="flex-1 ml-3 font-medium text-slate-300">vs {opp.abbreviation}</span>
                    <span className="font-mono text-slate-500">{userScore}-{oppScore}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content - Simulation & Standings Preview */}
        <div className="lg:col-span-6 space-y-8">
          {/* Next Game Hero */}
          <div className="bg-primary rounded-3xl p-8 shadow-2xl shadow-primary/20 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-white/70 font-bold uppercase tracking-widest text-xs mb-6">Próximo Desafio</h2>
              {nextGame ? (
                <div className="flex items-center justify-between">
                  <TeamHero team={userTeam} />
                  <div className="text-4xl font-black italic opacity-30 italic">VS</div>
                  <TeamHero team={season.teams.find(t => t.id === (nextGame.homeTeamId === userTeam.id ? nextGame.awayTeamId : nextGame.homeTeamId))!} />
                </div>
              ) : (
                <div className="text-center py-4">
                  <h3 className="text-2xl font-black italic uppercase">Temporada Regular Finalizada</h3>
                </div>
              )}

              <div className="mt-8 grid grid-cols-3 gap-4">
                <button
                  onClick={() => onSimulate(1)}
                  className="bg-white text-primary font-black py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-100 transition-all"
                  disabled={!nextGame}
                >
                  <Play size={18} fill="currentColor" /> JOGAR
                </button>
                <button
                  onClick={() => onSimulate(5)}
                  className="bg-primary-dark/30 border border-white/20 text-white font-black py-3 rounded-xl hover:bg-white/10 transition-all"
                  disabled={!nextGame}
                >
                  +5 JOGOS
                </button>
                <button
                  onClick={() => onSimulate(82)}
                  className="bg-primary-dark/30 border border-white/20 text-white font-black py-3 rounded-xl hover:bg-white/10 transition-all"
                  disabled={!nextGame}
                >
                  TUDO
                </button>
              </div>
            </div>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-black text-xl uppercase italic">Classificação</h3>
              <button onClick={onViewStandings} className="text-primary text-xs font-bold flex items-center gap-1">
                VER COMPLETA <ChevronRight size={14} />
              </button>
            </div>
            <StandingsTable teams={season.teams.slice(0, 10)} userTeamId={season.userTeamId} />
          </div>
        </div>

        {/* Right Sidebar - League Activity / Top Players (Mocked for now) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-card p-6 rounded-3xl border border-slate-700">
            <h3 className="font-bold text-sm mb-4 uppercase">Estatísticas do Time</h3>
            <div className="space-y-4">
              <StatItem label="Ataque" value={userTeam.teamAttributes.attack.toFixed(1)} />
              <StatItem label="Defesa" value={userTeam.teamAttributes.defense.toFixed(1)} />
              <StatItem label="Espaçamento" value={userTeam.teamAttributes.spacing.toFixed(1)} />
              <StatItem label="Força Total" value={userTeam.teamAttributes.finalStrength.toFixed(1)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const NavButton = ({ icon, label, onClick, active }: { icon: any, label: string, onClick: () => void, active?: boolean }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
      active ? 'bg-primary text-white' : 'text-secondary hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const TeamHero = ({ team }: { team: Team }) => (
  <div className="text-center">
    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 border-2 border-white/30">
      <span className="text-xl font-black text-white">{team.abbreviation}</span>
    </div>
    <div className="text-sm font-black text-white uppercase truncate w-24">{team.name.split(' ')[0]}</div>
  </div>
);

const StatItem = ({ label, value }: { label: string, value: string }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-secondary">
      <span>{label}</span>
      <span className="text-white">{value}</span>
    </div>
    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
      <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, (parseFloat(value)/100)*100)}%` }}></div>
    </div>
  </div>
);

export default SeasonScreen;
