/* Focus Timer — original project logic, cleaned up in 2026:
   - event listeners instead of inline onclick (needed for the site's CSP)
   - Start always starts a fresh countdown; Resume continues a paused one
   - inline message instead of alert(), and no "NaN minute(s)" log entries */
(function () {
  "use strict";

  var timer = null;
  var totalSeconds = 0;
  var timerLog = [];
  var isPaused = false;

  var input = document.getElementById("minutesInput");
  var display = document.getElementById("timerDisplay");
  var message = document.getElementById("timerMessage");
  var logList = document.getElementById("logList");

  function readMinutes() {
    var minutes = parseInt(input.value, 10);
    if (isNaN(minutes) || minutes <= 0) {
      message.textContent = "Please enter a valid number of minutes.";
      input.focus();
      return null;
    }
    message.textContent = "";
    return minutes;
  }

  function formatTime(time) {
    return time < 10 ? "0" + time : String(time);
  }

  function render() {
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    display.textContent = formatTime(minutes) + ":" + formatTime(seconds);
  }

  function updateTimer() {
    totalSeconds--;
    if (totalSeconds < 0) {
      clearInterval(timer);
      timer = null;
      display.textContent = "Time's up!";
      return;
    }
    render();
  }

  function startTimer() {
    var minutes = readMinutes();
    if (minutes === null) return;
    clearInterval(timer);
    isPaused = false;
    totalSeconds = minutes * 60;
    render();
    timer = setInterval(updateTimer, 1000);
  }

  function stopTimer() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
    isPaused = true;
  }

  function resumeTimer() {
    if (!isPaused) return;
    isPaused = false;
    timer = setInterval(updateTimer, 1000);
  }

  function updateLog() {
    logList.innerHTML = "";
    timerLog.forEach(function (item, index) {
      var li = document.createElement("li");
      var text = document.createElement("span");
      text.textContent = item;
      var deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "button button-ghost";
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", function () {
        timerLog.splice(index, 1);
        updateLog();
      });
      li.append(text, deleteButton);
      logList.appendChild(li);
    });
  }

  function logTimer() {
    var minutes = readMinutes();
    if (minutes === null) return;
    timerLog.push(minutes + " minute(s)");
    updateLog();
  }

  function clearLog() {
    timerLog = [];
    updateLog();
  }

  document.getElementById("startBtn").addEventListener("click", startTimer);
  document.getElementById("stopBtn").addEventListener("click", stopTimer);
  document.getElementById("resumeBtn").addEventListener("click", resumeTimer);
  document.getElementById("logBtn").addEventListener("click", logTimer);
  document.getElementById("clearLogBtn").addEventListener("click", clearLog);
})();
