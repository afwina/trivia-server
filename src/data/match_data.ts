import { PlayerData } from "./player_data.ts";
import {WebSocket} from 'ws';

class MatchData {
  matchCode : string;
  gameClient : WebSocket | undefined;
  players : PlayerData[];
  state : string;
  playerCount : number;

  constructor(matchCode: string, maxPlayers: number){
    this.matchCode = matchCode;
    this.gameClient = undefined;
    this.players = new Array(maxPlayers);
    this.state = "CONNECTING";
    this.playerCount = 0;
  }
}

export {MatchData};