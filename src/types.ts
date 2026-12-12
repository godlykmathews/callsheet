export interface Scene {
  id: string;
  sceneNumber: string;
  description: string;
  time: string;
}

export interface CastMember {
  id: string;
  name: string;
  character: string;
}

export interface CastCall {
  castId: string;
  callTime: string;
}

export interface CallSheet {
  id: string;
  date: string;
  location: string;
  generalCallTime: string;
  scenes: Scene[];
  cast: CastCall[];
}