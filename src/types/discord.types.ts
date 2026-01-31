export interface Member {
    user: {
        id: string;
        username: string;
        global_name: string;
    }
    voice: {
        channel?: {
            id: string;
            name: string;
        }
    }
}

export interface CommandData {
  name: string;
  [key: string]: any;
}

export interface InteractionRequest {
  id: string;
  type: number;
  data: CommandData;
  member?: Member;
}

export interface CommandChoice {
  name: string;
  value: string;
}

export interface Command {
  name: string;
  description: string;
  options?: any[];
  type: number;
  integration_types?: number[];
  contexts?: number[];
}