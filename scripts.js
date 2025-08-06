const result = document.querySelector(".resultado");
const myScore = document.querySelector("#my_score");
const scoreMachine = document.querySelector("#score_machine");

let humanScore = 0;
let machineScore = 0;

const playHuman = (humanChoice) => {
  playGame(humanChoice, playMachine());
};
const playMachine = () => {
  const choices = ["pedra", "papel", "tesoura"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
};
const playGame = (human, machine) => {
  if (human === machine) {
    result.innerHTML = "Empate! Ambos escolheram " + human + ".";
  }else if(human==="papel" && machine === "pedra" ||
           human==="pedra" && machine === "tesoura" ||
           human==="tesoura" && machine === "papel") { 
    humanScore++;
    myScore.innerHTML = humanScore;
    result.innerHTML = "Você ganhou! " + human + " vence " + machine + ".";
  }else {
    machineScore++;
    scoreMachine.innerHTML = machineScore;
    result.innerHTML = "Você perdeu! " + machine + " vence " + human + ".";
  }
};
