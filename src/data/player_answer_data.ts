class PlayerAnswerData {
    Answer: number;
    Received: number;

    constructor(answer:number){
        this.Received = Date.now();
        this.Answer = answer;
    }
}

export {PlayerAnswerData};