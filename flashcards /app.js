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
    
    showCountdown();
    updateScore();

    document.getElementById("shuffleBtn").addEventListener("click", shuffleCard);

    document.getElementById("gotBtn").addEventListener("click", markGot);

    document.getElementById("missBtn").addEventListener("click", markMissed);

    document.getElementById("resetBtn").addEventListener("click", resetScore);

    renderList();

document.getElementById("searchBox").addEventListener("keyup", searchDeck);

document.getElementById("questionInput").addEventListener("focus", showHint);

document.getElementById("questionInput").addEventListener("blur", hideHint);

document.getElementById("objectiveSelect").addEventListener("change", showDomain);    

}

//checkpoint 4
//1C
let gotIt = 0;
let missed = 0;
//2C
function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
//2C, 3C
  function shuffleCard() {
    current = getRandom(0, deck.length - 1);
    showCard(current);
}
//1G, 2B
let percentage = (gotIt / total) * 100;

 let message = gotIt + " of " + total + " correct (" + percentage.toFixed(1) + "%). ";

        if (percentage >= 90) {
            message = message + "Exam ready!";
        } 
        else if (percentage >= 70) {
            message = message + "Almost there. Keep flipping.";
        } 
        else {
            message = message + "Flip your missed cards again.";
        }

        document.getElementById("scoreMsg").textContent = message;
    
//1D
function markGot() {
    gotIt += 1;
    updateScore();
    nextCard();
}
function markMissed() {
    missed += 1;
    updateScore();
    nextCard();
}
//1B
function resetScore() {
    let answer = confirm("Reset your score to 0?");

    if (answer === true) {
        gotIt = 0;
        missed = 0;
        updateScore();
    }
}
//3E
function showCountdown() {
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let examDay = new Date(EXAM_DATE);
    examDay.setHours(0, 0, 0, 0);

    let examDateText = examDay.toLocaleDateString("en-US");

    let days = Math.ceil((examDay - today) / (1000 * 60 * 60 * 24));

    if (days <= 0) {
        document.getElementById("countdown").textContent =
            "Exam day is here (" + examDateText + "). You've got this!";
    } 
    else {
        document.getElementById("countdown").textContent =
            days + " days until exam day (" + examDateText + ")";
    }
}
//checkpoint 5
//2D, 4C
function renderList() {
    let list = document.getElementById("cardList");

    list.innerHTML = "";

    for (let i = 0; i < deck.length; i++) {
        let item = document.createElement("li");

        item.textContent = deck[i].question + " [" + deck[i].objective + "]";

        list.appendChild(item);
    }
    document.getElementById("cardCount").textContent = deck.length;
}
//4B, 5B
function searchDeck() {
    let search = document.getElementById("searchBox").value.trim().toLowerCase();

    let list = document.getElementById("cardList");
    let items = list.getElementsByTagName("li");

    let count = 0;

    for (let i = 0; i < items.length; i++) {
        let question = deck[i].question.toLowerCase();

        if (search !== "" && question.includes(search)) {
            items[i].className = "match";
            count++;
        } 
        else {
            items[i].className = "";
        }
    }
    if (search === "") {
        document.getElementById("searchMsg").textContent = "";
    } 
    else {
        document.getElementById("searchMsg").textContent =
            count + ' card(s) match "' + search + '"';
    }
}

//checkpoint 6
//4D
function showHint() {
    document.getElementById("hintMsg").textContent = "Tip: copy the code exactly, quotes and all.";
}
function hideHint() {
    document.getElementById("hintMsg").textContent = "";
}
//5A
function showDomain() {
    const objective = document.getElementById("objectiveSelect").value;

    if (objective === "") {
        document.getElementById("domainMsg").textContent = "";
    } else {
        document.getElementById("domainMsg").textContent = "Domain: " + getDomain(objective);
    }
}
//5A,5B,5C
function addCard() {
    const question = document.forms["addForm"].elements["question"].value.trim();
    const answer = document.getElementById("answerInput").value.trim();
    const objective = document.getElementById("objectiveSelect").value;

    try {
        if (question === "") {
            throw new Error("Type a question first.");
        }

        if (answer === "") {
            throw new Error("Type an answer first.");
        }

        if (objective === "") {
            throw new Error("Pick an exam objective.");
        }

        for (let i = 0; i < deck.length; i++) {
            if (deck[i].question.toLowerCase() === question.toLowerCase()) {
                throw new Error("That card is already in your deck.");
                break;
            }
        }

        deck.push(new Card(question, answer, objective));

        document.getElementById("formError").textContent = "";

        document.forms["addForm"].elements["question"].value = "";
        document.getElementById("answerInput").value = "";

        renderList();

    } catch (err) {
        document.getElementById("formError").textContent = err.message;
    } finally {
        document.getElementById("cardCount").textContent = deck.length;
    }

    return false;
}
