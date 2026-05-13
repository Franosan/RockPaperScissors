"use strict";

const landingPage = document.querySelector(".landing");
const resultPage = document.querySelector(".picked");
const scoreEl = document.querySelector(".score");
const scissorsEl = document.querySelector(".icon-scissors");
const paperEl = document.querySelector(".icon-paper");
const rockEl = document.querySelector(".icon-rock");
const iconUserParent = document.querySelector(".icon-user");
const iconHouseParent = document.querySelector(".icon-house");
const iconUser = document.querySelector(".icon-user-picked");
const iconHouse = document.querySelector(".icon-house-picked");
const resultEl = document.querySelector(".result");
const retryEl = document.querySelector(".retry");
const choices = ["scissors", "paper", "rock"];

const state = {
  userChoice: "",
  houseChoice: "",
  score: "",
  result: "",

  setUserChoice(choice) {
    this.userChoice = choice;
  },

  getUserChoice() {
    return this.userChoice;
  },

  setHouseChoice(choices) {
    this.houseChoice = choices[Math.trunc(Math.random() * 3)];
  },

  getHouseChoice() {
    return this.houseChoice;
  },

  getScore() {
    return this.score;
  },

  getResult() {
    return this.result;
  },

  increaseScore() {
    this.score += 1;
    this.result = "You win!";
  },

  decreaseScore() {
    this.score -= 1;
    this.result = "You lose!";
  },

  checkWinner() {
    if (
      (this.userChoice === "scissors" && this.houseChoice === "paper") ||
      (this.userChoice === "paper" && this.houseChoice === "rock") ||
      (this.userChoice === "rock" && this.houseChoice === "scissors")
    ) {
      this.increaseScore();
    } else if (this.userChoice === this.houseChoice) {
      this.result = "It's a tie";
    } else {
      this.decreaseScore();
    }
  },
};

scissorsEl.addEventListener("click", (e) => {
  state.setUserChoice(e.target.dataset.name);
  state.setHouseChoice(choices);
  state.checkWinner();
  updateScreen();
  pageSwitch();
});

paperEl.addEventListener("click", (e) => {
  state.setUserChoice(e.target.dataset.name);
  state.setHouseChoice(choices);
  state.checkWinner();
  pageSwitch();
  updateScreen();
});

rockEl.addEventListener("click", (e) => {
  state.setUserChoice(e.target.dataset.name);
  state.setHouseChoice(choices);
  state.checkWinner();
  pageSwitch();
  updateScreen();
});

retryEl.addEventListener("click", function () {
  playAgain();
});

function pageSwitch() {
  landingPage.classList.add("hidden");
  resultPage.classList.remove("hidden");

  // USER ICON SWITCH
  if (state.userChoice === "scissors") {
    iconUser.classList.remove("fa-hand-paper", "fa-hand-back-fist");
    iconUser.classList.add("fa-hand-scissors");
    iconUserParent.classList.remove("icon-user-paper", "icon-user-rock");
    iconUserParent.classList.add("icon-user-scissors");
  } else if (state.userChoice === "paper") {
    iconUser.classList.remove("fa-hand-scissors", "fa-hand-back-fist");
    iconUser.classList.add("fa-hand");
    iconUserParent.classList.remove("icon-user-scissors", "icon-user-rock");
    iconUserParent.classList.add("icon-user-paper");
  } else if (state.userChoice === "rock") {
    iconUser.classList.remove("fa-hand-scissors", "fa-hand");
    iconUser.classList.add("fa-hand-back-fist");
    iconUserParent.classList.remove("icon-user-paper", "icon-user-scissors");
    iconUserParent.classList.add("icon-user-rock");
  }

  // HOUSE ICON SWITCH
  if (state.houseChoice === "scissors") {
    iconHouse.classList.remove("fa-hand-paper", "fa-hand-back-fist");
    iconHouse.classList.add("fa-hand-scissors");
    iconHouseParent.classList.remove("icon-user-paper", "icon-user-rock");
    iconHouseParent.classList.add("icon-user-scissors");
  } else if (state.houseChoice === "paper") {
    iconHouse.classList.remove("fa-hand-scissors", "fa-hand-back-fist");
    iconHouse.classList.add("fa-hand");
    iconHouseParent.classList.remove("icon-user-scissors", "icon-user-rock");
    iconHouseParent.classList.add("icon-user-paper");
  } else if (state.houseChoice === "rock") {
    iconHouse.classList.remove("fa-hand-scissors", "fa-hand");
    iconHouse.classList.add("fa-hand-back-fist");
    iconHouseParent.classList.remove("icon-user-paper", "icon-user-scissors");
    iconHouseParent.classList.add("icon-user-rock");
  }
}

function playAgain() {
  landingPage.classList.remove("hidden");
  resultPage.classList.add("hidden");
}

function updateScreen() {
  scoreEl.textContent = state.getScore();
  resultEl.textContent = state.getResult();
}
