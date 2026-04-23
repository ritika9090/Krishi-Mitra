export interface User {
  id: number;
  email: string;
  name: string;
}

export interface IrrigationLog {
  id: number;
  timestamp: string;
  sector: string;
  duration: number;
  amount_gallons: number;
  status: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  condition: string;
  rainChance: number;
}

export interface NDVIThreshold {
  value: number;
  status: 'healthy' | 'stress' | 'disease';
  color: string;
}
