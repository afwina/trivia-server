import {WebSocket, WebSocketServer} from 'ws';
import express from 'express';

const restPort = 66535
const wsPort = 66534

const minPlayers = 1
const maxPlayers = 8

const rest = express();
const wss = new WebSocketServer({port: wsPort});


// move to redis
const matchMap = new Map<string, MatchData>();


rest.post('/start', (req, res)=> {
  // POST StartMatch. Generate match data, generates a match code, sends to game-client. 
  // Also send game-client code so it can be recognized as a game-client when connecting
  let code = getRandomCode(5)
  res.status(201)
  res.send(code)
});

rest.listen(restPort, () =>{
  console.log(`Server is running on http://localhost:${restPort}`);
});

wss.on('connection', ws => {
    console.log("OPEN")
    ws.on("gameClientJoin", (data) =>{})
    ws.on("join", (data) =>{})
    // ONJOIN
    // on game client connect
    // check matchid exists
    // tag client as game

    // on player connect
    // check match id exist

    // game sends question
    // send question to players
    // players returns choice
    // choice sent to game
    // game ends round
    // player choices cleared 

    // ONSTARTMATCH
    ws.on("startMatch", (data) =>{})


    // ONSTARTMATCH
    ws.on("stacloseMatch", (data) =>{})
});


const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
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
  connectedPlayers : PlayerData[];
  state : string;

  constructor(matchCode: string){
    this.matchCode = matchCode;
    this.gameClientId = "";
    this.connectedPlayers = new Array(maxPlayers);
    this.state = "CONNECTING";
  }
}

class PlayerData {
  name: string;

  constructor(name:string){
    this.name = name
  }
}