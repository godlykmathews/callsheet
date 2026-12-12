export interface Scene {
  id: string;
  sceneNumber: string; //1,1A,2,2B
  description: string;
  time: string;
}

export interface Cast {
  id: string;
  name: string;
  character: string;
  callTime: string;
}

export interface CallSheet {
  date: string;
  location: string;
  generalCallTime: string;
  scenes: Scene[];
  cast: Cast[];
}