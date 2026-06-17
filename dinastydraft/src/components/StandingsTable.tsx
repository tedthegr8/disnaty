import React from 'react';
import { Team } from '../types';

interface StandingsTableProps {
  teams: Team[];
  userTeamId: string;
}

const StandingsTable: React.FC<StandingsTableProps> = ({ teams, userTeamId }) => {
  const sortedTeams = [...teams].sort((a, b) => {
    if (b.record.wins !== a.record.wins) return b.record.wins - a.record.wins;
    const aDiff = a.record.pointsFor - a.record.pointsAgainst;
    const bDiff = b.record.pointsFor - b.record.pointsAgainst;
    return bDiff - aDiff;
  });

  return (
    <div className="bg-card rounded-xl overflow-hidden border border-slate-700">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-800 text-secondary uppercase text-[10px] font-bold">
          <tr>
            <th className="px-4 py-3">#</th>
            <th className="px-4 py-3">Time</th>
            <th className="px-4 py-3 text-center">V</th>
            <th className="px-4 py-3 text-center">D</th>
            <th className="px-4 py-3 text-center">%</th>
            <th className="px-4 py-3 text-right">Saldo</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {sortedTeams.map((team, index) => {
            const totalGames = team.record.wins + team.record.losses;
            const winPct = totalGames > 0 ? (team.record.wins / totalGames).toFixed(3) : '.000';
            const diff = team.record.pointsFor - team.record.pointsAgainst;
            const isUser = team.id === userTeamId;

            return (
              <tr key={team.id} className={`${isUser ? 'bg-primary/10' : ''} ${index < 16 ? 'border-l-4 border-l-success' : 'border-l-4 border-l-transparent'}`}>
                <td className="px-4 py-3 font-bold text-secondary">{index + 1}</td>
                <td className="px-4 py-3 font-bold text-white">
                  {team.name} {isUser && <span className="ml-2 text-[10px] bg-primary text-white px-1 rounded">VOCÊ</span>}
                </td>
                <td className="px-4 py-3 text-center text-white">{team.record.wins}</td>
                <td className="px-4 py-3 text-center text-white">{team.record.losses}</td>
                <td className="px-4 py-3 text-center text-secondary">{winPct}</td>
                <td className={`px-4 py-3 text-right font-mono ${diff > 0 ? 'text-success' : diff < 0 ? 'text-danger' : 'text-secondary'}`}>
                  {diff > 0 ? '+' : ''}{diff}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default StandingsTable;
