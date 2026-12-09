use strict;
//Define variable names for buttons
const next = document.getElementById("nextQuestion");
const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");
const choice3 = document.getElementById("choice3");
const choice4 = document.getElementById("choice4");

const startButton = document.getElementById("startGame");
const reportButton = document.getElementById("reportButton");
const endButton = document.getElementById("end");

const levelSelect = document.getElementById("levelSelect");
//Define variable names for Text Elements
const setupContainer = document.getElementById("setupContainer");
const game = document.getElementById("game");

const promptPara = document.getElementById("prompt");
const feedback = document.getElementById("feedback");

const streakDisplay = document.getElementById("streak");
const levelDisplay = document.getElementById("level");

const bar = document.getElementById("bar");
const progressText = document.getElementById("progressText");

const correctDisplay = document.getElementById("correct");
const incorrectDisplay = document.getElementById("incorrect");
const accuracyDisplay = document.getElementById("accuracy");
const averageDisplay = document.getElementById("average");

const lastTimeDisplay = document.getElementById("lastTime");
const reportDisplay = document.getElementById("report");

const levelSelect = document.getElementById("levelSelect");

//constructor for equation object.
function equation(term1, coeff, coeff2, addend, sum, eqString, choices) {
    this.term1 = term1; //integer value for x (on left side of equation)
    this.coeff = coeff; //value for coefficient of x (on left side of equation)
    this.coeff2 = coeff2; //value for coefficient of x (on right side of equation)
    this.addend = addend; //value for constant added to (or subtracted from) x
    this.sum = sum; //standalone value on right side of equation
    this.eqString = eqString; //string representation of equation that is displayed to user
    this.choices = choices; //array of all possible answers
}
// Game variables
let level = 1;

let streak = 0;
let progress = 0;

let correct = 0;
let incorrect = 0;

let correctAnswer;

let questionStartTime;
let responseTimes = [];

let questionAnswered = false;
let gameActive = false;

//random Integer function, inclusive of maximum and minimum values.
function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min +1) ) + min;
}

/* //shuffle function copied from Saeed Mirjalili's program.
function shuffle(values) { //takes array as argument
  for (let i = values.length - 1; i > 0; i--) {
    let j = randomInteger(0, i);
    let temp = values[i];
    values[i] = values[j]; //swap position of (fourth, third, second, etc.) term with another random term
    values[j] = temp;
  } //arrays are passed by reference so no need for 'return' keyword
} */
//new implementation of shuffle function
function shuffle(series) { //takes array as argument
    let r = randomInteger(5, 10); //repeat shuffle function between 5 to 10 times
    for (let c = 0; c < r; c++) {
        let i;
        let j;
        i = randomInteger(0,series.length-1); // randomly select an index from the series
        do {
            j = randomInteger(0,series.length-1); //select second index
        }
        while (i == j); //ensure i and j are unique
        temp = series[i];
        series[i] = series[j];
        series[j] = temp;
    }
    return series;
}

//function to create new equation object with random properties. Just level 1 for now.
function generateEquation(level) { //later will accept argument for game level
    let term1 = ""; //value of x term on left side of equation
    let coeff = ""; //coefficient not used in level 1.
    let coeff2 = "";
    let addend = "";
    let addend2 = "";
    let sum = "";
    //generate values for terms
    switch (level) {
        case 1:
            sum = randomInteger(5,25);
            addend = randomInteger(1,24);
            term1 = sum - addend;
            break;
        case 2:
            sum = randomInteger(5,25);
            addend = randomInteger(-10,0);
            term1 = sum - addend;
            break;
        case 3:
            coeff = randomInteger(2,12);
            term1 = randomInteger(1,12);
            sum = coeff * term1;
            break;
        case 4:
            coeff = randomInteger(2,12);
            term1 = randomInteger(1,12);
            addend = randomInteger(1,50);
            sum = coeff * term1 + addend;
            break;
        case 5:
            term1 = randomInteger(1,12);
            do {
                coeff = randomInteger(2,24);
                coeff2 = randomInteger(2,24);
                addend = randomInteger(-100,100);
                sum = (coeff * term1 + addend) / (coeff2 * term1);
            }
            while (coeff == coeff2 || !Number.isInteger(sum));
            break;
    }
    //generate other choices and initialize array
    //need to add outer loop to ensure that there are no duplicates of incorrect choices
    let choices = new Array(4);
    let temp;
    do {
        for (let i = 0; i < choices.length - 1; i++) //leave room to append correct answer at end of array
        {
            do {
                temp = term1 + randomInteger(-5,5); //parameters set spread from correct answer
            }
            while (temp == term1); //prevents duplicates of correct answer
            choices[i] = temp;
        }
    }
    while (choices[0] == choices[1] || choices[0] == choices[2] || choices[1] == choices[2]); //outer loop repeats random incorrect answer generation until all three answers are unique
    choices[3] = term1; //assign correct answer to final index in array
    //shuffle order of terms in array
    shuffle(choices);
    //construct prompt and new equation object
    switch (level) {
        case 1:
            eqString = String("x + " + addend + " = " + sum);
            break;
        case 2:
            eqString = String("x - " + (addend * -1) + " = " + sum);
            break;
        case 3:
            eqString = String(coeff + "x = " + sum);
            break;
        case 4:
            eqString = String(coeff + "x + " + addend + " = " + sum);
            break;
        case 5:
            eqString = String(coeff + "x + (" + addend + ") = " + coeff2 + "x + (" + sum + ")");
            break;
    }
    var newEquation = new equation(term1, coeff, coeff2, addend, sum, eqString, choices);
    return newEquation;
}

//function to create new equation object, dispay prompt to user, and assign choices to buttons
function createQuestion(){
    level = Number(levelSelect.value);
    var qObj = generateEquation(level);
    promptPara.innerText = qObj.eqString;
    choice1.innerHTML = qObj.choices[0];
    choice2.innerHTML = qObj.choices[1];
    choice3.innerHTML = qObj.choices[2];
    choice4.innerHTML = qObj.choices[3];
    displayOutput(qObj); //delete after testing

    });
    // Reset feedback
    feedback.innerText = "";
    feedback.className = "";
    questionAnswered = false;
    next.disabled = true;

    // Start timer
    questionStartTime = Date.now();
}
function checkAnswer (choice) { // prevent  multiplw answers
  if (!gameActive || questionAnswered) return;
  questionAnswered = true;

  // Calculate response time
  let responseTime = (Date.now() - questionStartTime) / 1000;
  responseTime.push(responseTime);
  lastTimeDisplay.innerText = "Last responce: " + responseTime.toFixed(2) + " secounds";

  // Display answer buttons
  choices.forEach(function(button){
    button.disabled = true;
  });
}
if (Number(choice) === correctAnswer) {
   // correct answer
        correct++;
        streak++;
    //increase progress by 20%
        progress += 20;
        feedback.innerText = "Correct! Well done!";
        feedback.className = "correct";

        // Upgrade progress bar
        bar.style.width = progress + "%";
        progressText.innerText = progress + "%";
        }
        else {
        incorrect++;
        streak = 0;
        progress = 0;
        // Display red feedback and correct answer
        feedback.innerText = "Incorrect! The correct answer is " + correctAnswer;
        feedback.className = "incorrect";

        // Reset progress bar
        bar.style.width = progress + "%";
        progressText.innerText = progress + "%";
      }
      // Upgrade streak dispaly
      streakDisplay.innerText = streak + "/5";

      // Upgrade stattistics
      updateStattistics();
      // Enable manual next question button
      nextButton.disabled = false;

      // Check level completion
      if (streak === 5){
        compleateLevel();
      }
      else {
        next.disabled = false;
      }
      function updateStattistics(){
        correctDisplay.innerText = correct;
        incorrectDisplay.innerText = incorrect;
        let total = correct + incorrect;
        let accuracy = (correct / total) * 100;
        accuracyDisplay.innerText = accuracy.toFixed(1) + "%";
        let totalTime = 0;

        for (let i = 0; i < responseTimes.length; i++) {
        totalTime += responseTimes[i];
}

let averageTime = totalTime / responseTimes.length;
averageDisplay.innerText = averageTime.toFixed(2) + " sec";
}
//execute above function upon button press. Will eventually be triggered by a timer instead.
next.addEventListener("click", function(){createQuestion()});

// increase bar proportion
function increaseBar(){
    document.getElementById("bar").width += 20;
}
// Show statistics and end practice - Add EventLisner later for "Show Report" by Ruriha
// reportButton.addEventListener("click", showReport);
// endButton.addEventListener("click", showReport);

//code for testing purposes
function displayOutput(testEquation){
    let equationDetails = String(
        `x = ${testEquation.term1}
        coeff = ${testEquation.coeff}
        addend = ${testEquation.addend}
        sum = ${testEquation.sum}
        prompt = ${testEquation.eqString}
        choices = ${testEquation.choices}`
    )
    document.getElementById("feedback").innerText = equationDetails;
}
