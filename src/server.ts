// @ts-ignore
import { startRestServer } from './rest_api.ts';
import { MatchData } from './data/match_data.ts';
import { GameConfig } from './data/game_config.ts';
import { startWss } from './webSocketServer/wss.ts';

const restPort = 65535
const wsPort = 65534

const gameConfig = new GameConfig(1,8);

// move to redis
const matchMap = new Map<string, MatchData>();

startRestServer(restPort, matchMap, gameConfig);
startWss(wsPort, matchMap, gameConfig);
