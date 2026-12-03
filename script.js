// William Brandson and Ruriha Togo
// 1. Game settings and variables
// 5 times correctly
"use strict";
const REQUIRED_STREAK = 5;
const levelNames = [
  "Single-digit addition",
  "Two-digit + single-digit",
  "Two-digit without carrying",
  "Two-digit with carrying",
  "Three-digit addition"
];
let level = 0;
let streak = 0;
let question = null;
let previousId = "";
let acceptingAnswers = false;
let finished = false;
let startTime = 0;
let nextTimer = null;
let records = [];

// 2. Random numbers and answer choices
function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(values) {
  for (let i = values.length - 1; i > 0; i--) {
    let j = randomInteger(0, i);
    let temp = values[i];
    values[i] = values[j];
    values[j] = temp;
  }
  return values;
}
//
function generateChoice(answer){
  let choice = [answer];
  while (choice.length < 4){
    let distance = randomInteger(1,8);
    let direction = randomInteger === 0? -1: 1; // conditional operator to assign a value to the variable direction
    let candidate = answer + distance * direction;
    if (!choice.includes(candidate)){
      choice.push(candidate);
    }
  }
  return shuffle(choice);
}
function generateQuestion(difficulty){
  let a, b, c, x, answer;
  let prompt;
  let id;

  // level 1: x + b = c
  if (difficulty === 0){
    x = randomInteger(1,20);
    b = randomInteger(1,15);
    c = x + b;
    prompt = console.log(x + "+" + b + "=" + c)
    answer = x;
  }
  // level 2 x-b=c
  else if(difficulty===1){
    x = randomInteger(1,20);
    b = randomInteger(1,15);
    c = x - b;
    prompt = console.log(x + "-" + b + "=" + c)
    answer = x;
  }
  // level 3 ax=c
  else if(difficulty===2){
    a = randomInteger(1,20);
    x = randomInteger(1,15);
    c = a*x;
    prompt = console.log(a + "* x" + "=" + c)
    answer = x;
  }
  //level 4 ax+b=c
  else if(difficulty===2){
    a = randomInteger(1,20);
    x = randomInteger(1,15);
    b = randomInteger(1,15);
    c = a*x + b;
    prompt = console.log(a + "* x" + b + "=" + c)
    answer = x;
  }
  // level 4 ax-b=c
  else if(difficulty===2){
    a = randomInteger(1,20);
    x = randomInteger(1,15);
    b = randomInteger(1,15);
    c = a*x -b;
    prompt = console.log(a + "* x" + b + "=" + c)
    answer = x;
  }
  id = prompt;
  return{
    id:id,
    prompt:prompt,
    answer:String(answer),
    choice:generateChoice(answer)
  }
}

// 3. Subject-specific question generator
// function generateAddition(difficulty) {
//   let a, b, tens, ones;
//   if (difficulty === 0) {
//     a = randomInteger(0, 9);
//     b = randomInteger(0, 9);
//   } else if (difficulty === 1) {
//     a = randomInteger(10, 99);
//     b = randomInteger(1, 9);
//   } else if (difficulty === 2) {
//     tens = randomInteger(1, 8);
//     ones = randomInteger(0, 9);
//     a = tens * 10 + ones;
//     b = randomInteger(1, 9 - tens) * 10 + randomInteger(0, 9 - ones);
//   } else if (difficulty === 3) {
//     ones = randomInteger(1, 9);
//     a = randomInteger(1, 9) * 10 + ones;
//     b = randomInteger(1, 9) * 10 + randomInteger(10 - ones, 9);
//   } else if (difficulty === 4) {
//     a = randomInteger(100, 999);
//     b = randomInteger(100, 999);}
  // } else if (difficulty === 5) {
  //   a = randomInteger(1, 30);
  //   b = -randomInteger(1, 30);
  // } else if (difficulty === 6) {
  //   a = -randomInteger(1, 99);
  //   b = -randomInteger(1, 99);
  // } else if (difficulty === 7) {
  //   a = -randomInteger(100, 999);
  //   b = randomInteger(100, 999);
  // } else {
  //   a = randomInteger(-9999, 9999);
  //   b = randomInteger(-9999, 9999);
  // }
  // Randomize operand order.
  // if (randomInteger(0, 1) === 1) {
  //   let temp = a;
  //   a = b;
  //   b = temp;
  // }
  // // make questions
  let answer = a * x + b;
  let choices = [answer];
  function makeQestion(){
    if (difficulty === 0) {
      let answer = x + b;
      console.log("x + " + b + " = " + answer);
      } 
  else if (difficulty === 1) {
    let answer = x - b;
      console.log("x - " + b + " = " + answer);
      } 
  else if (difficulty === 2) {
    let answer = a * x;
      console.log(a + "x" + " = " + answer);
     } 
  else if (difficulty === 3) {
    let answer = a * x + b;
      console.log(a + "x + " + b + " = " + answer);
    } 
  else{
    let answer = a * x - b;
      console.log(a + "x - " + b + "x"+ " = " + answer);
    }
  }
  
  while (choices.length < 4) {
    let candidate = answer + randomInteger(-distance, distance);
    if (a >= 0 && b >= 0 && candidate < 0) {
      continue;
    }
    if (choices.indexOf(candidate) === -1) {
      choices.push(candidate);
    }
  }
  shuffle(choices);
  let second = String(b);
  if (b < 0) {
    second = "(" + b + ")";
  }
  //search the meaning
  return {
    // a literal object
    id: Math.min(a, b) + "," + Math.max(a, b),
    prompt: a + " + " + second + " = ?",
    answer: String(answer),
    choices: choices,
  };


function generateQuestion(difficulty) {
  if (difficulty === 9) {
    difficulty = randomInteger(0, 8);
  }
  return generateAddition(difficulty);
}

// 4. Start and display questions
function startGame() {
  clearTimeout(nextTimer);
  level = Number(document.getElementById("startLevel").value);
  streak = 0;
  records = [];
  previousId = "";
  finished = false;
  document.getElementById("setup").hidden = true;
  document.getElementById("game").hidden = false;
  document.getElementById("report").hidden = true;
  document.getElementById("reportButton").textContent = "Show statistics";
  document.getElementById("end").textContent = "End practice";
  document.getElementById("lastTime").textContent = "Last response: —";
  showQuestion();
}

function showQuestion() {
  // Avoid immediately repeating the same addition problem.
  do {
    question = generateQuestion(level);
  } while (question.id === previousId);
  previousId = question.id;
  document.getElementById("question").textContent = question.prompt;
  document.getElementById("feedback").textContent = "";
  let container = document.getElementById("choices");
  container.innerHTML = "";
  for (let i = 0; i < question.choices.length; i++) {
    let button = document.createElement("button");
    button.className = "choice";
    button.textContent = question.choices[i];
    button.addEventListener("click", checkAnswer);
    container.appendChild(button);
  }
  updateDisplay();
  acceptingAnswers = true;
  startTime = Date.now();
}

// 5. Check the answer and decide what happens next
function checkAnswer(event) {
  if (!acceptingAnswers) {
    return;
  }
  acceptingAnswers = false;
  let responseTime = (Date.now() - startTime) / 1000;
  let selected = event.currentTarget;
  let correct = selected.textContent === question.answer;
  let buttons = document.getElementById("choices").children;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (buttons[i].textContent === question.answer) {
      buttons[i].className = "choice correct";
    }
  }
  let feedback = document.getElementById("feedback");
  let delay = 1000;
  if (correct) {
    streak++;
    feedback.className = "success";
    feedback.textContent = "You are Amazing! Your answer is Correct! Well done!";
    if (streak === REQUIRED_STREAK) {
      feedback.textContent = "Excellent! Level completed!";
      delay = 1500;
    }
  } else {
    streak = 0;
    selected.className = "choice incorrect";
    feedback.className = "error";
    feedback.textContent =
      "Incorrect. The correct answer is " + question.answer + ". Streak reset.";
    delay = 2500;
  }
  records.push({
    // a literal object
    level: level,
    correct: correct,
    time: responseTime,
    passed: streak === REQUIRED_STREAK,
  });
  document.getElementById("lastTime").textContent =
    "Last response: " + responseTime.toFixed(1) + " s";
  updateDisplay();
  nextTimer = setTimeout(nextQuestion, delay);
}
// move to the next question level
function nextQuestion() {
  if (streak === REQUIRED_STREAK) {
    if (level === levelNames.length - 1) {
      endSession(true);
      return;
    }
    level++;
    streak = 0;
    previousId = "";
  }
  showQuestion();
}

// 6. Calculate and display statistics
// A level of -1 means all levels.
function calculateStats(selectedLevel) {
  let attempts = 0;
  let correct = 0;
  let totalTime = 0;
  let passed = false;
  for (let i = 0; i < records.length; i++) {
    if (selectedLevel === -1 || records[i].level === selectedLevel) {
      attempts++;
      totalTime += records[i].time;
      if (records[i].correct) {
        correct++;
      }
      if (records[i].passed) {
        passed = true;
      }
    }
  }
  let accuracy = "—";
  let average = "—";
  if (attempts > 0) {
    accuracy = Math.round((correct / attempts) * 100) + "%";
    average = (totalTime / attempts).toFixed(1) + " s";
  }
  return {
    attempts: attempts,
    correct: correct,
    incorrect: attempts - correct,
    accuracy: accuracy,
    average: average,
    passed: passed,
  };
}

function updateDisplay() {
  document.getElementById("level").textContent =
    "Level " + (level + 1) + " / " + levelNames.length;
  document.getElementById("topic").textContent = levelNames[level];
  document.getElementById("streak").textContent =
    streak + " / " + REQUIRED_STREAK;
  let progress = document.getElementById("progress");
  progress.innerHTML = "";
  for (let i = 0; i < REQUIRED_STREAK; i++) {
    let segment = document.createElement("div");
    segment.className = "segment";
    if (i < streak) {
      segment.className = "segment completed";
    }
    progress.appendChild(segment);
  }
  let stats = calculateStats(-1);
  document.getElementById("correct").textContent = stats.correct;
  document.getElementById("incorrect").textContent = stats.incorrect;
  document.getElementById("accuracy").textContent = stats.accuracy;
  document.getElementById("average").textContent = stats.average;
  if (!document.getElementById("report").hidden) {
    showReport();
  }
}
//display performance report
function showReport() {
  let body = document.getElementById("reportBody");
  body.innerHTML = "";
  for (let i = 0; i < levelNames.length; i++) {
    let stats = calculateStats(i);
    if (stats.attempts > 0) {
      // what does it mean?
      let passed = "No";
      if (stats.passed) {
        passed = "Yes";
      }
      let values = [
        i + 1,
        stats.attempts,
        stats.accuracy,
        stats.average,
        passed,
      ];
      let row = document.createElement("tr");
      for (let j = 0; j < values.length; j++) {
        let cell = document.createElement("td");
        cell.textContent = values[j];
        row.appendChild(cell);
      }
      body.appendChild(row);
    }
  }
}
// show or hide statics
function toggleReport() {
  let report = document.getElementById("report");
  report.hidden = !report.hidden;
  if (report.hidden) {
    document.getElementById("reportButton").textContent = "Show statistics";
  } else {
    document.getElementById("reportButton").textContent = "Hide statistics";
    showReport();
  }
}

// 7. End or restart a session
function endSession(completed) {
  clearTimeout(nextTimer);
  acceptingAnswers = false;
  finished = true;
  document.getElementById("choices").innerHTML = "";
  document.getElementById("feedback").textContent = "";
  if (completed) {
    document.getElementById("question").textContent =
      "Congratulations! You completed all levels!!!";
  } else {
    document.getElementById("question").textContent = "Session ended";
  }
  document.getElementById("end").textContent = "New session";
  document.getElementById("report").hidden = false;
  document.getElementById("reportButton").textContent = "Hide statistics";
  showReport();
}
// end button function
function handleEnd() {
  if (finished) {
    document.getElementById("game").hidden = true;
    document.getElementById("setup").hidden = false;
  } else {
    endSession(false);
  }
}

// 8. Initialize the game
let select = document.getElementById("startLevel");
for (let i = 0; i < levelNames.length; i++) {
  let option = document.createElement("option");
  option.value = i;
  option.textContent = "Level " + (i + 1) + " — " + levelNames[i];
  select.appendChild(option);
}
document.getElementById("start").addEventListener("click", startGame);
document.getElementById("end").addEventListener("click", handleEnd);
document.getElementById("reportButton").addEventListener("click", toggleReport);
// END