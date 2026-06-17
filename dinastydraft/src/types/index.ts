export interface PlayerAttributes {
  scoring: number;
  shooting: number;
  playmaking: number;
  perimeterDefense: number;
  interiorDefense: number;
  rebounding: number;
  athleticism: number;
  iq: number;
  durability: number;
  clutch: number;
  overall: number;
}

export interface PlayerStats {
  ppg: number;
  apg: number;
  rpg: number;
  threePointPercentage: number;
  trueShootingPercentage: number;
}

export interface Player {
  id: string;
  playerName: string;
  season: string;
  teamName: string;
  teamAbbreviation: string;
  positionNumber: 1 | 2 | 3 | 4 | 5;
  positionLabel: string;
  threePointVolume: number;
  attributes: PlayerAttributes;
  rawStats: PlayerStats;
}

export interface TeamAttributes {
  scoring: number;
  shooting: number;
  playmaking: number;
  perimeterDefense: number;
  interiorDefense: number;
  rebounding: number;
  iq: number;
  attack: number;
  defense: number;
  spacing: number;
  finalStrength: number;
}

export interface TeamRecord {
  wins: number;
  losses: number;
  pointsFor: number;
  pointsAgainst: number;
}

export interface Team {
  id: string;
  name: string;
  abbreviation: string;
  type: 'user' | 'ai';
  players: Player[];
  teamAttributes: TeamAttributes;
  record: TeamRecord;
}

export interface PlayerBoxScore {
  playerId: string;
  playerName: string;
  min: number;
  pts: number;
  reb: number;
  ast: number;
  stl: number;
  blk: number;
  tov: number;
  threePM: number;
  fgPct: number;
  threePPct: number;
  ftPct: number;
}

export interface Game {
  id: string;
  gameNumber: number;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  winnerId: string | null;
  boxScore?: {
    home: PlayerBoxScore[];
    away: PlayerBoxScore[];
  };
  played: boolean;
  isPlayoff: boolean;
  seriesId?: string;
}

export interface PlayoffSeries {
  id: string;
  team1Id: string;
  team2Id: string;
  team1Wins: number;
  team2Wins: number;
  games: Game[];
  winnerId: string | null;
  round: number;
  seed1: number;
  seed2: number;
}

export interface SeasonState {
  userTeamId: string;
  teams: Team[];
  schedule: Game[];
  currentWeek: number;
  isPlayoffs: boolean;
  playoffBracket: PlayoffSeries[] | null;
  status: 'drafting' | 'regular_season' | 'playoffs' | 'finished';
}

export interface DraftState {
  currentRound: number;
  availableTeams: Team[]; // Historical teams available for this draft
  selectedPlayers: Player[];
  completed: boolean;
}
