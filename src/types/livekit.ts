export interface LiveKitSettings {
  wsUrl: string;
  token: string;
  meetingId?: string;
  shouldConnect: boolean;
}

export type LiveKitContextShape = LiveKitSettings & {
  setConnection: (settings: Partial<LiveKitSettings>) => void;
  reset: () => void;
};

