import React from 'react';
import { Player } from '../types';

interface PlayerCardProps {
  player: Player;
  onClick?: () => void;
  disabled?: boolean;
  selected?: boolean;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, onClick, disabled, selected }) => {
  const getRatingColor = (val: number) => {
    if (val >= 90) return 'text-accent';
    if (val >= 80) return 'text-success';
    if (val >= 70) return 'text-primary';
    return 'text-secondary';
  };

  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`relative bg-card border-2 rounded-xl p-4 transition-all duration-300 ${
        selected ? 'border-accent scale-105 z-10' : 'border-slate-700 hover:border-primary'
      } ${disabled ? 'opacity-50 grayscale cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className="text-xs font-bold text-secondary uppercase">{player.positionLabel}</span>
          <h3 className="text-lg font-bold text-white leading-tight">{player.playerName}</h3>
          <p className="text-xs text-secondary">{player.teamName} {player.season}</p>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-black text-accent">{player.attributes.overall}</span>
          <span className="text-[10px] text-secondary uppercase font-bold">OVR</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-4">
        <AttributeRow label="SCR" value={player.attributes.scoring} color={getRatingColor(player.attributes.scoring)} />
        <AttributeRow label="SHT" value={player.attributes.shooting} color={getRatingColor(player.attributes.shooting)} />
        <AttributeRow label="PLM" value={player.attributes.playmaking} color={getRatingColor(player.attributes.playmaking)} />
        <AttributeRow label="DEF" value={Math.round((player.attributes.perimeterDefense + player.attributes.interiorDefense)/2)} color={getRatingColor((player.attributes.perimeterDefense + player.attributes.interiorDefense)/2)} />
        <AttributeRow label="REB" value={player.attributes.rebounding} color={getRatingColor(player.attributes.rebounding)} />
        <AttributeRow label="IQ" value={player.attributes.iq} color={getRatingColor(player.attributes.iq)} />
      </div>
    </div>
  );
};

const AttributeRow = ({ label, value, color }: { label: string, value: number, color: string }) => (
  <div className="flex justify-between items-center text-xs">
    <span className="text-secondary font-medium">{label}</span>
    <span className={`font-bold ${color}`}>{value}</span>
  </div>
);

export default PlayerCard;
