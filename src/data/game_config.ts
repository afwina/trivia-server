class GameConfig{
  minPlayers: number;
  maxPlayers: number;

  constructor(min: number, max: number){
    this.minPlayers = min;
    this.maxPlayers = max;
  }
}

export {GameConfig}