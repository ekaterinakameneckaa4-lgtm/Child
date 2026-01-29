let score = Number(localStorage.getItem("score")) || 0;


function showScore() {
let el = document.getElementById("score");
if (el) el.innerHTML = "Очки: " + score;
}


function addPoint() {
score++;
localStorage.setItem("score", score);
showScore();
}


function success() {
document.getElementById("result").innerHTML = "Молодец!";
addPoint();
}

function fail() {
document.getElementById("result").innerHTML = "Попробуй ещё!";
}

