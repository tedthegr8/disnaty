import React from 'react';
import { PlayerBoxScore } from '../types';

interface BoxScoreTableProps {
  stats: PlayerBoxScore[];
  teamName: string;
}

const BoxScoreTable: React.FC<BoxScoreTableProps> = ({ stats, teamName }) => {
  return (
    <div className="bg-card rounded-xl overflow-hidden border border-slate-700">
      <div className="bg-slate-800 px-4 py-2 border-b border-slate-700">
        <h4 className="text-sm font-bold text-white uppercase">{teamName}</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[11px]">
          <thead className="bg-slate-900 text-secondary uppercase font-bold">
            <tr>
              <th className="px-3 py-2">Jogador</th>
              <th className="px-2 py-2 text-center">MIN</th>
              <th className="px-2 py-2 text-center">PTS</th>
              <th className="px-2 py-2 text-center">REB</th>
              <th className="px-2 py-2 text-center">AST</th>
              <th className="px-2 py-2 text-center">STL</th>
              <th className="px-2 py-2 text-center">BLK</th>
              <th className="px-2 py-2 text-center">3PM</th>
              <th className="px-2 py-2 text-center">TOV</th>
              <th className="px-2 py-2 text-right">FG%</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {stats.map((p) => (
              <tr key={p.playerId} className="hover:bg-slate-800/50">
                <td className="px-3 py-2 font-bold text-white whitespace-nowrap">{p.playerName}</td>
                <td className="px-2 py-2 text-center text-secondary">{p.min}</td>
                <td className="px-2 py-2 text-center font-bold text-white">{p.pts}</td>
                <td className="px-2 py-2 text-center text-white">{p.reb}</td>
                <td className="px-2 py-2 text-center text-white">{p.ast}</td>
                <td className="px-2 py-2 text-center text-white">{p.stl}</td>
                <td className="px-2 py-2 text-center text-white">{p.blk}</td>
                <td className="px-2 py-2 text-center text-white">{p.threePM}</td>
                <td className="px-2 py-2 text-center text-danger">{p.tov}</td>
                <td className="px-2 py-2 text-right text-secondary">{p.fgPct.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BoxScoreTable;
