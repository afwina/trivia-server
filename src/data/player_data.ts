import {WebSocket} from 'ws';

class PlayerData {
  name: string;
  ws: WebSocket;

  constructor(name:string, ws: WebSocket){
    this.name = name;
    this.ws = ws;
  }
}

export {PlayerData};