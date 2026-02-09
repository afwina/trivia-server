class ServerEvent{
  Event : string;
  Data : string;
  Success : boolean;

  constructor(event: string, data :any, success : boolean){
    this.Event = event;
    this.Data = JSON.stringify(data);
    this.Success = success;
  }

  public JSON() {
    return JSON.stringify(this);
  } 
}

export {ServerEvent}