//Entry Point of the Application

import startQuiz from "./app.js";
import ui from "./ui.js";

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

startButton.addEventListener("click", () => startQuiz(ui));
restartButton.addEventListener("click", () => startQuiz(ui));
