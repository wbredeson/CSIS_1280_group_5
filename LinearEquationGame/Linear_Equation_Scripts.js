//Define variable names for buttons
const nextButton = document.getElementById("nextQuestion");
const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");
const choice3 = document.getElementById("choice3");
const choice4 = document.getElementById("choice4");
const startButton = document.getElementById("startGame");
const reportButton = document.getElementById("reportButton");
const endButton = document.getElementById("end");
const levelSelect = document.getElementById("levelSelect");
const newSessionButton = document.getElementById("newSession");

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
const REQUIRED_STREAK = 5;
const levelNames = ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5"];

var level = 1;
let streak = 0;
let progress = 0;
let correct = 0;
let incorrect = 0;
let correctAnswer;
let questionStartTime = 0;
let responseTimes = [];
let questionAnswered = false;
let gameActive = false;
let autoAdvanceTimer = null;

//event listener to start game
startButton.addEventListener("click", initializeGame);
reportButton.addEventListener("click", showReport);
endButton.addEventListener("click", endGame)
newSessionButton.addEventListener("click", newSession);
//game initialization--should only run once
function initializeGame() {
    setupContainer.hidden = true;
    game.hidden = false;
    gameActive = true;
    level = Number(levelSelect.value);
    createQuestion();
}

//random Integer function, inclusive of maximum and minimum values.
function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

//new implementation of shuffle function
function shuffle(series) { //takes array as argument
    let r = randomInteger(5, 10); //repeat shuffle function between 5 to 10 times
    for (let c = 0; c < r; c++) {
        let i;
        let j;
        i = randomInteger(0, series.length - 1); // randomly select an index from the series
        do {
            j = randomInteger(0, series.length - 1); //select second index
        }
        while (i == j); //ensure i and j are unique
        temp = series[i];
        series[i] = series[j];
        series[j] = temp;
    }
    return series;
}

//function to create new equation object with random properties.
function generateEquation(level) { //takes integer value between 1 and 5 as argument
    let term1 = "";
    let coeff = "";
    let coeff2 = "";
    let addend = "";
    let sum = "";
    //generate values for terms
    switch (level) {
        case 1:
            sum = randomInteger(5, 25);
            addend = randomInteger(1, 24);
            term1 = sum - addend;
            break;
        case 2:
            sum = randomInteger(5, 25);
            addend = randomInteger(-10, 0);
            term1 = sum - addend;
            break;
        case 3:
            coeff = randomInteger(2, 12);
            term1 = randomInteger(1, 12);
            sum = coeff * term1;
            break;
        case 4:
            coeff = randomInteger(2, 12);
            term1 = randomInteger(1, 12);
            addend = randomInteger(1, 50);
            sum = coeff * term1 + addend;
            break;
        case 5:
            term1 = randomInteger(1, 12);
            do {
                coeff = randomInteger(2, 24);
                coeff2 = randomInteger(2, 24);
                addend = randomInteger(-100, 100);
                sum = (coeff * term1 + addend) / (coeff2 * term1);
            }
            while (coeff == coeff2 || !Number.isInteger(sum));
            break;
    }
    //generate other choices and initialize array
    let choices = new Array(4);
    let temp;
    do {
        for (let i = 0; i < choices.length - 1; i++) //leave room to append correct answer at end of array
        {
            do {
                temp = term1 + randomInteger(-5, 5); //parameters set spread from correct answer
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
function createQuestion() {
    //create equation object
    var qObj = generateEquation(level);
    correctAnswer = qObj.term1;
    //display question to user
    promptPara.innerText = qObj.eqString;
    choice1.innerHTML = qObj.choices[0];
    choice2.innerHTML = qObj.choices[1];
    choice3.innerHTML = qObj.choices[2];
    choice4.innerHTML = qObj.choices[3];
    // Reset feedback
    feedback.innerText = "";
    feedback.className = "";
    questionAnswered = false;
    nextButton.disabled = true;
    //enable buttons
    choice1.disabled = false;
    choice2.disabled = false;
    choice3.disabled = false;
    choice4.disabled = false;
    // Start timer
    questionStartTime = Date.now();
}

//event listeners for answer buttons
choice1.addEventListener("click", function(){checkAnswer(choice1.innerHTML);});
choice2.addEventListener("click", function(){checkAnswer(choice2.innerHTML);});
choice3.addEventListener("click", function(){checkAnswer(choice3.innerHTML);});
choice4.addEventListener("click", function(){checkAnswer(choice4.innerHTML);});

function checkAnswer(choice) { // prevent  multiple answers
    if (!gameActive || questionAnswered) return;
    questionAnswered = true;

    // Calculate response time
    let responseTime = (Date.now() - questionStartTime) / 1000;
    // push ->add an item to the end
    responseTimes.push(responseTime); //append current response time to array
    lastTimeDisplay.innerText = "Last response: " + responseTime.toFixed(2) + " seconds"; // responceTime.ToFixed(2) = display the number with 2 decimal places

    // Disable answer buttons
    choice1.disabled = true;
    choice2.disabled = true;
    choice3.disabled = true;
    choice4.disabled = true;
    //   choices.forEach(function(button){
    //     button.disabled = true;
    //   });

    if (Number(choice) === correctAnswer) {
        // correct answer
        correct++;
        streak++;
        //increase progress by 20%
        // progress += 20;
        feedback.innerText = "Correct! Well done!";
        feedback.className = "correct";
    }
    else {
        incorrect++;
        streak = 0;
        // progress = 0;
        // Display red feedback and correct answer
        feedback.innerText = "Incorrect! The correct answer is " + correctAnswer;
        feedback.className = "incorrect";
    }
    // update progress
    progress = (streak / REQUIRED_STREAK) * 100;

    // Upgrade progress bar (same code regardless of outcome)
    // bar.style.width = progress + "%";
    // progressText.innerText = progress + "%";
    // Upgrade streak display
    // streakDisplay.innerText = streak + "/5";
    updateDisplay();
    updateStatistics();
    // Enable manual next question button
    nextButton.disabled = false;
    // Check level completion
    if (streak === 5) {
        //completeLevel(); //this function isn't defined. be sure to automatically end game upon completing level 5!
    }
    //add delay of two seconds, then invoke function createQuestion()
    autoAdvanceTimer = setTimeout(function(){
        nextQuestion();
    }, 2000);
}

function nextQuestion(){
    if(!gameActive || !questionAnswered) return;
    // check whether the required is completed
    if(streak === REQUIRED_STREAK){
        if (level ===levelNames.length){
            feedback.innerText = "Congratulation! You completed all levels!!!";
            endGame();
            return;
        }
        // advance to next level
        level++;
        // reset streak and progress
        streak=0;
        progress=0;
        // display level completion message
        feedback.innerText = "Excellent! Level up!! Welcome to Level" + level + "!";
        // update level display
        updateDisplay();
    }
    // generate the next question
    createQuestion();
}

function updateStatistics() {
    // display correct and incorrect answers
    correctDisplay.innerText = correct;
    incorrectDisplay.innerText = incorrect;
    // calculate total number of questions
    let total = correct + incorrect;
    if (total > 0){
    let accuracy = (correct / total) * 100;
    accuracyDisplay.innerText = accuracy.toFixed(1) + "%";
    }
    else{
        accuracyDisplay.innerText = "-"
    }

    // calculate average response time
    if (responseTimes.length > 0){
    let totalTime = 0;
    for (let i = 0; i < responseTimes.length; i++) {
        totalTime += responseTimes[i];
    }
    let averageTime = totalTime / responseTimes.length;
    averageDisplay.innerText = averageTime.toFixed(2) + " sec";
    }
    else{
        averageDisplay.innerText = "-";
    }
}
// nextButton.addEventListener("click", createQuestion)

function updateDisplay(){
    // update level
    levelDisplay.innerText = "Level" + level + "/" + levelNames.length;
    // update consecutive correct answer
    streakDisplay.innerText = streak + "/" + REQUIRED_STREAK;
    // calculate progress bar
    progress = (streak / REQUIRED_STREAK) * 100;
    // prevent that progress bar goes over 100%
    progress = Math.min(progress, 100);
    // update progress bar
    bar.style.width = progress + "%";
    progressText.innerText = progress + "%"; 
    // Update statistics.
    updateStatistics();
}
function showReport(){
    updateStatistics();
    let total = correct + incorrect;
    let accuracy = total > 0 ? ((correct / total ) * 100).toFixed(1): "0.0";
    let avg = averageDisplay.innerText;

    reportDisplay.hidden = false;
    reportDisplay.innerHTML = 
        "<strong>Session Summary</strong>" +
        "<div>Reached: Level " + level + " of " + levelNames.length + "</div>" +
        "<div>Correct Answers: " + correct + " | Incorrect Answers: " + incorrect + "</div>" +
        "<div>Accuracy: " + accuracy + "% | Average Response Time: " + avg + "</div>";

}
function endGame(){  
    // stop game
    gameActive = false;
    // cancel automatic question timer
    clearTimeout(autoAdvanceTimer);

    // cannot access all buttons
    choice1.disabled = true;
    choice2.disabled = true;
    choice3.disabled = true;
    choice4.disabled = true;
    // disable next question and end buttons
    nextButton.disabled = true;
    endButton.disabled = true;

    // display final statistics
    showReport();
     // Display end message if not already displayed
    if (level !== levelNames.length ||
        streak !== REQUIRED_STREAK) {
        feedback.innerText = "Final Practice Session Ended.";
    }
    // Show Start New Session button
    newSessionButton.hidden = false;
}
function newSession(){
    // cancel automatic question timer
    clearTimeout(autoAdvanceTimer);
    // reset game status
    gameActive = false;
    questionAnswered = false;

    // reset game variables
    level = 1;
    streak = 0;
    progress = 0;
    correct = 0;
    incorrect = 0;

    // reset responce times
    responseTimes = [];
    // return to setup screen
    game.hidden = true;
    setupContainer.hidden = false;
    // reset buttons
    newSessionButton.hidden = true;
    endButton.disabled = false;
    // reset feedback and report
    feedback.innerText = "";
    feedback.className = "";
    reportDisplay.innerText = "";
    // reset progress bar
    bar.style.width = "0%";
    progressText.innerText = "0%";
    // reset statistics
    updateStatistics();
    // reset last responce time
    lastTimeDisplay.innerText = "Last responce: - "
}
// Show statistics and end practice - Add EventLisner later for "Show Report" by Ruriha
// reportButton.addEventListener("click", showReport);
// endButton.addEventListener("click", showReport);
