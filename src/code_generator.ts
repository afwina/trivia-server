const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function getRandomCode(length: number){
  const charactersLength = characters.length;
  let result = ""
  for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }

  return result
}

export {getRandomCode}