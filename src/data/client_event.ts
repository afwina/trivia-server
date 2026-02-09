class ClientEvent{
  Event : string;
  ClientId: string;
  MatchId: string;
  Data : string;

  constructor(){
    this.Event = "";
    this.ClientId = "";
    this.MatchId = "";
    this.Data = "";
  }
}

export {ClientEvent}