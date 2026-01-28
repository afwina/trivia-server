import {WebSocket, WebSocketServer, type RawData} from 'ws';
import express from 'express';

const restPort = 65535
const wsPort = 65534

const minPlayers = 1
const maxPlayers = 8

const rest = express();
const wss = new WebSocketServer({port: wsPort});


// move to redis
const matchMap = new Map<string, MatchData>();


rest.post('/request', (req, res)=> {
  // POST StartMatch. Generate match data, generates a match code, sends to game-client. 
  // Also send game-client code so it can be recognized as a game-client when connecting
  let code = getRandomCode(5);
  let data = {
  "success": true,
  "status": 201,
  "message": "Success",
  "body": { 
    "JoinCode": code
   }
  }

  matchMap.set(code, new MatchData(code));

  res.status(201).json(data);
});

rest.listen(restPort, () =>{
  console.log(`Server is running on http://localhost:${restPort}`);
});

wss.on('connection', ws => {
    ws.on("message", (data)=> {
      let wsEvent : ClientEvent;
      wsEvent = JSON.parse(data.toString())
      console.log(wsEvent)

      if (wsEvent.Event == "gameClientJoin"){
        let md : MatchData | undefined
        md = matchMap.get(wsEvent.Data);
        if(md != undefined && md.state == "CONNECTING"){
          md.gameClientId = wsEvent.ClientId;
          let e = new ServerEvent();
          e.Event = "gameClientJoinSuccess"
          ws.send(JSON.stringify(e));
        }
        
      } else if (wsEvent.Event == "join"){
        let md : MatchData | undefined
        md = matchMap.get(wsEvent.Data);
        if(md != undefined && md.state == "CONNECTING"){
          if (md.playerCount >= maxPlayers){
            let e = new ServerEvent();
            e.Event = "joinFailed"
            ws.send(JSON.stringify(e));
          }
          else {
            md.players[md.playerCount] = new PlayerData(wsEvent.ClientId);
            md.playerCount++;
            let e = new ServerEvent();
            e.Event = "joinSuccess"
            ws.send(JSON.stringify(e));
          }
        }
      } else if (wsEvent.Event == "startMatch"){

      }
    })
  });


const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function getRandomCode(length: number){
  const charactersLength = characters.length;
  let result = ""
  for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }

  return result
}

class MatchData {
  matchCode : string;
  gameClientId : string;
  players : PlayerData[];
  state : string;
  playerCount : number;

  constructor(matchCode: string){
    this.matchCode = matchCode;
    this.gameClientId = "";
    this.players = new Array(maxPlayers);
    this.state = "CONNECTING";
    this.playerCount = 0;
  }
}

class PlayerData {
  name: string;

  constructor(name:string){
    this.name = name
  }
}

class ClientEvent{
  Event : string;
  ClientId: string;
  Data : string;

  constructor(){
    this.Event = "";
    this.ClientId = "";
    this.Data = "";
  }
}

class ServerEvent{
  Event : string;
  Data : string;

  constructor(){
    this.Event = "";
    this.Data = "";
  }
}