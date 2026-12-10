// То до
const taskInput = document.getElementById("task-input");
const taskAdd = document.getElementById("task-add");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

function updateTaskCount() {
    const total = taskList.children.length;
    const done = taskList.querySelectorAll("li.done").length;
    const left = total - done;
    if (total === 0) {
        taskCount.textContent = "No tasks yet. Add your first one above.";
    } else if (left === 0) {
        taskCount.textContent = "All done. Nice work!";
    } else if (left === 1) {
        taskCount.textContent = "1 task left";
    } else {
    taskCount.textContent = left + " tasks left";
  }
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        return;
    }
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = text;


    const doneButton = document.createElement("button");
    doneButton.type ="button";
    doneButton.textContent = "Done";

    const removeButtton = document.createElement("button");
    removeButtton.type = "button";
    removeButtton.textContent = "Remove";

    doneButton.addEventListener("click", function () {
        item.classList.toggle("done");
        if (item.classList.contains("done")) {
            doneButton.textContent = "Undo";
        } else {
            doneButton.textContent = "Done";
        }
        updateTaskCount();
});

removeButtton.addEventListener("click", function () {
    item.remove();
    updateTaskCount();
});

item.appendChild(label);
item.appendChild(doneButton);
item.appendChild(removeButtton);
taskList.appendChild(item);

taskInput.value= "";
taskInput.focus();
updateTaskCount();
}

taskAdd.addEventListener("click", addTask);

const timerLength = document.getElementById("timer-length");
const timerDisplay = document.getElementById("timer-display");
const timerStatus = document.getElementById("timer-status");

let secondsLeft = Number(timerLength.value) * 60;

let intervalId = null;

function formatTime(totalSeconds) {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    if (minutes < 10) { minutes = "0" + minutes;}
    if (seconds < 10) { seconds = "0" + seconds;}

    return minutes + ":" + seconds;
}

function showTime() {
        timerDisplay.textContent = formatTime(secondsLeft);
}

function stopTimer() {
    clearInterval(intervalId);
    intervalId = null;
}

function tick() {
    secondsLeft = secondsLeft - 1;

    if (secondsLeft <= 0) {
        secondsLeft = 0;
        stopTimer();
        timerStatus.textContent = "Time’s up! Take a short break.";
    }
    showTime();
}

document.getElementById("timer-start").addEventListener("click", function () {

    if (intervalId !== null || secondsLeft === 0) {
        return;
    }
    timerStatus.textContent = "";
    intervalId = setInterval(tick, 1000);
});

document.getElementById("timer-pause").addEventListener("click", stopTimer);


document.getElementById("timer-reset").addEventListener("click", resetTimer);

function resetTimer() {
    stopTimer();
    secondsLeft = Number(timerLength.value) * 60;
    timerStatus.textContent = "";
    showTime();
}

timerLength.addEventListener("change", resetTimer);

const quotes = [
    { text: "I have no special talent. I am only passionately curious.", author: "Albert Einstein" },
    { text: "Genius is one percent inspiration and ninety-nine percent perspiration.", author: "Thomas Edison" },
    { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
    { text: "Well begun is half done.", author: "Aristotle" }
];

let lastQuoteIndex = -1;

function showRandomQuote() {
    let index = Math.floor(Math.random() * quotes.length);

    while (index === lastQuoteIndex) {
        index = Math.floor(Math.random() * quotes.length);
    }

    lastQuoteIndex = index;

    document.getElementById("quote-text").textContent = quotes[index].text;
    document.getElementById("quote-author").textContent = quotes[index].author;
}
document.getElementById("quote-btn").addEventListener("click", showRandomQuote);


// const form = document.getElementById("feedback-form");
// const thanks = document.getElementById("thanks");

// form.addEventListener("submit", function(event) {
//     event.preventDefault();

//     const name = document.getElementById("f-name").value.trim();

//     thanks.textContent = "Thanks, " + name + ", your feedback has been noted!";
//     form.hidden = true;
//     thanks.hidden = false;
// });

const form = document.getElementById("feedback-form");
const thanks = document.getElementById("thanks");
const feedbackList = document.getElementById("feedback-list");
const feedbackEmpty = document.getElementById("feedback-empty");


form.addEventListener("submit", function (event) {
    event.preventDefault();   

    const name = document.getElementById("f-name").value.trim();
    const rating = document.getElementById("f-rating").value;
    const type = document.getElementById("f-type").value;
    const message = document.getElementById("f-message").value.trim();

    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.textContent = name + " (" + type + ", " + rating + "/5)";

    const text = document.createElement("p");
    text.textContent = message;

    item.appendChild(title);
    item.appendChild(text);

    feedbackList.prepend(item); //последний добавленный отзыв будет вверху списка
    feedbackEmpty.hidden = true;

    thanks.textContent = "Thanks, " + name + ", your feedback has been noted!";
    thanks.hidden = false;
    form.reset();                 
});