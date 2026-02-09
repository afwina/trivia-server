import {WebSocketServer, WebSocket} from 'ws';
import type { GameConfig } from '../data/game_config.ts';
import type { MatchData } from '../data/match_data.ts';
import {
  GC_CLOSE_QUESTION,
  GC_JOIN, GC_QUESTION, GC_START_MATCH, MATCH_STARTED, PLAYER_ANSWER, PLAYER_JOIN, PLAYER_JOINED
} from './ws_event.ts';
import type { ClientEvent } from '../data/client_event.ts';
import { ServerEvent } from '../data/server_event.ts';
import { PlayerData } from '../data/player_data.ts';
import {PlayerAnswerData} from "../data/player_answer_data.ts";

function startWss(port: number,  matchMap: Map<string, MatchData>, gameConfig: GameConfig){

  const wss = new WebSocketServer({port: port});

  wss.on('connection', ws => {
    let clientId = "";
    ws.on("message", (data)=> {
      let wsEvent : ClientEvent;
      wsEvent = JSON.parse(data.toString())

      let md = matchMap.get(wsEvent.MatchId);
      if(md == undefined){
        console.log(`Match ${wsEvent.MatchId} does not exist.`)
        return ws.close();
      }


      switch (wsEvent.Event){

        case GC_JOIN:
          if (md.state != "CONNECTING"){
            console.log(`Match ${wsEvent.MatchId} not in 'CONNECTING' state.`)
            return;
          }
          clientId = "GC";
          md.gameClient = ws;
          let confirm = new ServerEvent(GC_JOIN,{}, true);
          ws.send(confirm.JSON());
          break;

        case PLAYER_JOIN:
          if (md.state != "CONNECTING"){
            console.log(`Match ${wsEvent.MatchId} not in 'CONNECTING' state.`)
            return;
          }
          if (md.playerCount >= gameConfig.maxPlayers){
            let e = new ServerEvent(PLAYER_JOIN, "MatchFull", false);
            ws.send(e.JSON());
          }
          else {
            clientId = wsEvent.ClientId;
            md.players[md.playerCount] = new PlayerData(wsEvent.ClientId, ws);
            md.playerCount++;
            let e = new ServerEvent(PLAYER_JOIN,{}, true);
            ws.send(e.JSON());

            let ec = new ServerEvent(PLAYER_JOINED, {"Name":wsEvent.ClientId, "PlayerCount": md.playerCount}, true);
            md.gameClient?.send(ec.JSON());
            console.log(`Player '${wsEvent.ClientId}' joined match '${md.matchCode}'`);
          }
          break;

        case GC_START_MATCH:
          if (md.state != "CONNECTING"){
            console.log(`Match ${wsEvent.MatchId} not in 'CONNECTING' state.`)
            return;
          }

          if (md.playerCount >= gameConfig.minPlayers && md.playerCount <= gameConfig.maxPlayers){
            md.state = "IN_MATCH";

            let confirm = new ServerEvent(MATCH_STARTED, {}, true);
            md.gameClient?.send(confirm.JSON());
            broadcastToPlayers(md, confirm);

            console.log(`Match ${wsEvent.MatchId} started.`)
          }
          break;

        case GC_QUESTION:
          if (md.state != "IN_MATCH"){
            console.log(`Match ${wsEvent.MatchId} not in 'IN_MATCH' state.`);
            return;
          }

          let e = new ServerEvent(GC_QUESTION, {}, true);
          broadcastToPlayers(md, e);

          md.gameClient?.send(e.JSON());
          break;

        case PLAYER_ANSWER:
          if (md.state != "IN_MATCH"){
            console.log(`Match ${wsEvent.MatchId} not in 'IN_MATCH' state.`);
            return;
          }

          let pa : PlayerAnswerData = JSON.parse(wsEvent.Data);
          let broadcast = new ServerEvent(PLAYER_ANSWER,{"PlayerId":clientId, "Answer":pa.Answer}, true);
          md.gameClient?.send(broadcast.JSON());

          console.log(`Received answer '${pa.Answer}' from player '${clientId}'`);
          break;

        case GC_CLOSE_QUESTION:
          if (md.state != "IN_MATCH"){
            console.log(`Match ${wsEvent.MatchId} not in 'IN_MATCH' state.`);
            return;
          }

          let cq = new ServerEvent(GC_CLOSE_QUESTION, {}, true);
          broadcastToPlayers(md, cq);
          md.gameClient?.send(cq.JSON());
          break;

        default:
          console.log(`No handling for event '${wsEvent.Event}'`)
          break
      }
    })
  });
}

function broadcastToPlayers(md: MatchData, e : ServerEvent){
  console.log(`Broadcast '${e.Event}' to ${md.playerCount} players`);
  for (let i = 0; i < md.playerCount; i++){
    md.players[i]?.ws?.send(e.JSON());
  }
}

export {startWss}