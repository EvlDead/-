export enum RegionType {
  NORTH = 'NORTH',
  SOUTH = 'SOUTH',
  EQUATOR = 'EQUATOR',
}

export interface FloraFauna {
  id: string;
  name: string;
  description: string;
  type: 'flora' | 'fauna';
}

export interface CityInfo {
  name: string;
  description: string;
}

export interface RegionData {
  id: RegionType;
  name: string;
  title: string;
  description: string;
  climate: string;
  landscape: string;
  entities: FloraFauna[];
  cities: CityInfo[];
  themeColor: string; // Tailwind color class prefix (e.g., 'cyan', 'red')
  image: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type LocationType = 'CITY' | 'CAVE' | 'TOWER';

export enum DangerLevel {
  SAFE = 'SAFE',     // Green
  LOW = 'LOW',       // Yellow
  MEDIUM = 'MEDIUM', // Orange
  HIGH = 'HIGH',     // Red
  EXTREME = 'EXTREME' // Purple/Black
}

export interface MapLocation {
  id: string;
  name: string;
  description: string;
  type: LocationType;
  dangerLevel: DangerLevel;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  region: RegionType;
}