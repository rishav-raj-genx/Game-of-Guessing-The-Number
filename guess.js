let num = Math.floor(Math.random() * 100) + 1;
let input = document.querySelector("input");
let button = document.querySelector("button");
let span = document.querySelector("span");
let pre = document.querySelector("pre");
let low = document.querySelector("h2");
let main = document.querySelector("main")
let body = document.querySelector("body")

let prev = [];
let numg = 1;
let playgame = true;

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && playgame) {
        handleGuess();
    }
});

button.addEventListener("click", () => {
    if (playgame) handleGuess();
});

function handleGuess() {
    let guess = parseInt(input.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        alert("Enter a number between 1 and 100");
        input.value ='';
        return;
    }

    prev.push(guess);
    span.innerText = prev.join(", ");
    pre.innerText = 10 - numg;

    if (guess === num) {
        display("🎉 You guessed it right!");
        endGame();
    } else if (numg === 10) {
        display(`❌ Game Over! Number was ${num}`);
        endGame();
    } else if (guess < num) {
        display("📉 Too Low");
    } else {
        display("📈 Too High");
    }

    numg++;
    input.value = "";
}

function display(msg) {
    low.innerText = msg;
}

function endGame() {
    playgame = false;
    input.setAttribute("readonly", "true");
    button.innerText = "Play Again";
    button.onclick = resetGame;
}

function resetGame() {
    num = Math.floor(Math.random() * 100) + 1;
    prev = [];
    numg = 1;
    playgame = true;

    span.innerText = "";
    pre.innerText = "10";
    low.innerText = "";

    input.removeAttribute("readonly");
    input.value = "";

    button.innerText = "Submit Guess";
    button.onclick = null;
}

low.style.fontSize = "3rem"
body.style.backgroundColor = "black"
body.style.color = "white"
main.style.height = "100vh"
body.style.lineHeight = "50px"
body.style.letterSpacing = "1.5px"
body.style.textAlign = "center"
body.style.fontSize = "20px"

main.style.display  = "flex";
main.style.justifyContent = "center"
main.style.alignItems = "center"

let flex = document.querySelector(".flex")

flex.style.display  = "flex";
flex.style.justifyContent = "center"
flex.style.alignItems = "center"
flex.style.flexDirection = "column"
flex.style.gap = "1rem"

input.style.height = "40px"
input.style.fontSize = "1rem"
input.style.borderRadius = "10px"
input.style.border = "2px solid green"
input.style.margin = "10px 0"

document.querySelector("h1").style.fontSize = "4rem"
document.querySelector("h1").style.margin = "2rem"

button.style.height = "50px"
button.style.width = "300px"

button.style.borderRadius = "40px"
button.style.border = "2px solid green"
button.style.margin = "10px 0"
button.style.backgroundColor = "black"
button.style.color ="lightgreen"
button.style.fontSize = "2rem"