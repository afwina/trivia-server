// Game Client events
const GC_JOIN = "gameClientJoin";
const GC_START_MATCH = "startMatch";
const GC_END_MATCH = "endMatch";
const GC_QUESTION = "startQuestion";
const GC_CLOSE_QUESTION = "closeQuestion";

// Player Client events
const PLAYER_JOIN = "join";
const PLAYER_ANSWER = "answer";

// Server events to GC
const PLAYER_JOINED = "playerJoined";

// Server events to Player
const MATCH_STARTED = "matchStarted";

export {GC_JOIN, GC_START_MATCH, GC_END_MATCH, PLAYER_JOIN, PLAYER_JOINED, MATCH_STARTED, PLAYER_ANSWER,
    GC_QUESTION, GC_CLOSE_QUESTION};