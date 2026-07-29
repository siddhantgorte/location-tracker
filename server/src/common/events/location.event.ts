export interface LocationEvent {
  userId: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
}