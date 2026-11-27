const gen = document.getElementById("generate");
const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");
const choice3 = document.getElementById("choice3");
const choice4 = document.getElementById("choice4");

gen.addEventListener("click", function(){getRndInteger(1,10)});

function getRndInteger(min, max) {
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
}

