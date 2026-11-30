"use strict";
msg = "internal";
console.log(msg);
//field guide 1C,3E
const EXAM_DATE = new Date(2026, 10, 25); // November 25, 2026

// Field Guide 1B
function checkScreen() {
let screenMsg = document.getElementById("screenMsg");
if (window.innerWidth < 600) {
screenMsg.textContent = "Small screen: turn your device sideways for a bigger card.";
} else {
screenMsg.textContent = "Window width: " + window.innerWidth + "px";
}
}

// Field Guide 4D
function startApp() {
checkScreen();
}

// Field Guide 1E, 2B
function getDomain(objective) {
    switch (objective.charAt(0)) {
      case "1":
        return "Operators, Methods, and Keywords";
      case "2":
        return "Variables, Data Types, and Functions";
      case "3":
        return "Decisions and Loops";
      case "4":
        return "Document Object Model";
      case "5":
        return "HTML Forms";
      default:
        return "Unknown domain";
    }
  }
  
// Card constructor
function Card(question, answer, objective) {
    this.question = question;
    this.answer = answer;
    this.objective = objective;
    this.getLabel = function() {
      return "Obj " + this.objective + " | " + getDomain(this.objective);
    };
  }


  let deck = [
  new Card('What is the result of "5" + 3?', "'53' -- string concatenation", "1.1"),
  new Card("What does the expression a++ do?", "Increments a after returning its value -- postfix", "1.1"),
  new Card("What is the result of typeof null?", "'object' -- a bug in JavaScript", "2.1"),
  new Card("What is the result of typeof NaN?", "'number' -- Not a Number is a number type", "2.1"),
  new Card('What is the result of "5" == 5?', "true -- == converts types before comparing", "3.1"),
  new Card('What is the result of "5" === 5?', "false -- === checks type and value", "3.1"),
  new Card("What is the result of NaN === NaN?", "false -- NaN is not equal to anything, including itself", "3.1"),
  new Card("What is the result of parseInt('3.9')?", "3 -- parseInt truncates decimals", "2.1"),
  new Card("What is the type returned by toFixed?", "'string' -- converts number to string with fixed decimals", "2.1"),
  new Card("What is the result of Math.round(-2.5)?", "-2 -- rounds to nearest integer", "2.4")
];

deck.length
//checkpoint 3

//1C, 4B, 4C
let current = 0;
function showCard(index) {
    document.getElementById("cardLabel").textContent = deck[index].getLabel();
    document.getElementById("cardQuestion").textContent = deck[index].question;
    document.getElementById("cardAnswer").textContent = deck[index].answer;

    document.getElementById("cardAnswer").style.display = "none";

    document.getElementById("cardNumber").textContent =  "Card " + (index + 1) + " of " + deck.length;
}

//4C
function flipCard() {
    let answer = document.getElementById("cardAnswer");

    if (answer.style.display === "none") {
        answer.style.display = "block";
    } else {
        answer.style.display = "none";
    }
}
// 1D
function nextCard() {
    current = (current + 1) % deck.length;
    showCard(current);
}
//4C
function highlightCard() {
    document.getElementById("card").className = "card highlight";
}
function unhighlightCard() {
    document.getElementById("card").className = "card";
}

//4E
function checkKey(event) {
    if (event.key === "ArrowRight") {
        nextCard();
    }
}
function startApp() {
    showCard(current);

    document.getElementById("nextBtn").addEventListener("click", nextCard);

    document.getElementById("card").onmouseover = highlightCard;
    document.getElementById("card").onmouseout = unhighlightCard;

    document.addEventListener("keydown", checkKey);
}



  
