import express from 'express';
import { MatchData } from './data/match_data.ts';
import { getRandomCode } from './code_generator.ts';
import type {GameConfig} from "./data/game_config";

const codeLength = 4;

function startRestServer(port:number, matchMap: Map<string, MatchData>, gameConfig : GameConfig){
    const rest = express();


    rest.post('/request', (req, res)=> {
        // POST StartMatch. Generate match data, generates a match code, sends to game-client.
        // Also send game-client code so it can be recognized as a game-client when connecting
        let code = getRandomCode(codeLength);
        let data = {
            "success": true,
            "status": 201,
            "message": "Success",
            "body": {
                "JoinCode": code
            }
        }
        console.log("Match created " + code);

        matchMap.set(code, new MatchData(code, gameConfig.maxPlayers));

        res.status(201).json(data);
    });

    rest.listen(port, () =>{
    console.log(`Server is running on http://localhost:${port}`);
    });
}

export {startRestServer};

