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

export interface Cast extends CastMember {
  callTime: string;
}

export interface CallSheet {
  id: string;
  date: string;
  location: string;
  generalCallTime: string;
  scenes: Scene[];
  cast: Cast[];
}