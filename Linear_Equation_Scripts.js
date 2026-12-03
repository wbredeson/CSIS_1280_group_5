//Define variable names for buttons
const next = document.getElementById("nextQuestion");
const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");
const choice3 = document.getElementById("choice3");
const choice4 = document.getElementById("choice4");

//constructor for equation object.
function equation(term1, coeff, addend, sum, prompt, choices) {
    this.term1 = term1; //integer value for x (on left side of equation)
    this.coeff = coeff; //value for coefficient of x (on left side of equation)
    this.addend = addend; //value for constant added to (or subtracted from) x
    this.sum = sum; //standalone value on right side of equation
    this.prompt = prompt; //string representation of equation that is displayed to user
    this.choices = choices; //array of all possible answers
}

//random Integer function, inclusive of maximum and minimum values.
function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min +1) ) + min;
}

//shuffle function copied from Saeed Mirjalili's program.
function shuffle(values) { //takes array as argument
  for (let i = values.length - 1; i > 0; i--) {
    let j = randomInteger(0, i);
    let temp = values[i];
    values[i] = values[j]; //swap position of (fourth, third, second, etc.) term with another random term
    values[j] = temp;
  } //arrays are passed by reference so no need for 'return' keyword
}

//function to create new equation object with random properties. Just level 1 for now.
function generateEquation() { //later will accept argument for game level
    let term1; let coeff= ""; let addend; let sum; //coeff not used in level 1. Term1 is x term on left side.
    //generate values for terms
    sum = randomInteger(5, 25);
    do {
        addend = randomInteger(0,25);
    }
    while (addend > sum); //ensures addend (number added to x) is less than the sum of itself and x
    term1 = sum - addend;
    //generate other choices and initialize array
    //need to add outer loop to ensure that there are no duplicates of incorrect choices
    let choices = new Array(4);
    let temp;
    for (let i = 0; i < choices.length - 1; i++) //leave room to append correct answer at end of array
    {
        do {
            temp = term1 + randomInteger(-10,10); //parameters set spread from correct answer
        }
        while (temp == term1); //prevents duplicates of correct answer
        choices[i] = temp;
    }
    choices[3] = term1; //assign correct answer to final index in array
    //shuffle order of terms in array
    shuffle(choices);
    //construct prompt and new equation object
    let prompt = String(coeff + "x + " + addend + " = " + sum); //haven't accounted for formatting of negative addends yet
    var Equation = new equation(term1, coeff, addend, sum, prompt, choices);
    return Equation;
}
// increase bar proportion
function increaseBar(){
    document.getElementById("bar").width += 20;
}
// Copied from Dr.Saeed still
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
  // level up
  let feedback = document.getElementById("feedback");
  let delay = 1000;
  if (correct) {
    streak++;
    feedback.className = "success";
    feedback.textContent = "Correct! Well done!";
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

//code for testing purposes
function displayOutput(){
    var newEquation = generateEquation(); //update syntax below to 'Equation.term1' , etc.
    let equationDetails = String(
        `x = ${newEquation.term1}
        coeff = ${newEquation.coeff}
        addend = ${newEquation.addend}
        sum = ${newEquation.sum}
        prompt = ${newEquation.prompt}
        choices = ${newEquation.choices[0]}, ${newEquation.choices[1]}, ${newEquation.choices[2]}, ${newEquation.choices[3]}`
    )
    document.getElementById("feedback").innerText = equationDetails;
}
next.addEventListener("click", function(){displayOutput()});


//next.addEventListener("click", function(){getRndInteger(1,10)});
choice1.addEventListener("click", function(){increaseBar()});
/* function getRndInteger(min, max) {
  let ranInt;
  ranInt = Math.floor(Math.random() * (max - min + 1) ) + min;
  document.getElementById("prompt").innerText = ranInt;
  choice1.value = ranInt;
  choice2.value = Math.floor(Math.random() * (max - min + 1) ) + min;
  choice3.value = Math.floor(Math.random() * (max - min + 1) ) + min;
  choice4.value = Math.floor(Math.random() * (max - min + 1) ) + min;
}

function checkAnswer2() {
    if (document.getElementById("prompt").innerText == document.getElementById("choice2").value){
        document.getElementById("feedback").innerText = "";
    }
    else{

    }
} */