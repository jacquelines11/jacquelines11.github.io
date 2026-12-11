/* Homework Log — original project logic, cleaned up in 2026:
   - builds tasks with textContent instead of innerHTML, so typed text is
     never interpreted as HTML
   - "Move High Priority Tasks" now works (it used to check the Subject
     label instead of the priority, so it never matched)
   - due dates are read in local time, so "days left" isn't off by one */
(function () {
  "use strict";

  var form = document.getElementById("taskForm");
  var taskList = document.getElementById("taskList");
  var emptyState = document.getElementById("emptyState");
  var message = document.getElementById("formMessage");

  function daysUntil(dateString) {
    var parts = dateString.split("-").map(Number); // YYYY-MM-DD
    var due = new Date(parts[0], parts[1] - 1, parts[2]);
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((due - today) / (1000 * 60 * 60 * 24));
  }

  function refreshEmptyState() {
    emptyState.hidden = taskList.children.length > 0;
  }

  function addTask(event) {
    event.preventDefault();
    var subject = form.subject.value.trim();
    var dueDate = form.dueDate.value;
    var name = form.name.value.trim();
    var priority = form.priority.value;

    if (!subject || !dueDate || !name) {
      message.textContent = "Please fill in the subject, due date, and name.";
      return;
    }
    message.textContent = "";

    var daysLeft = daysUntil(dueDate);
    var item = document.createElement("li");
    item.className = "task" + (priority === "high" ? " priority-high" : "");
    item.dataset.priority = priority;

    var title = document.createElement("span");
    title.className = "task-title";
    title.textContent = subject + ": " + name;

    var meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = "Due " + dueDate + " · " + daysLeft + " day(s) left · " +
      priority.charAt(0).toUpperCase() + priority.slice(1) + " priority";

    var deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "button button-ghost";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete " + subject + ": " + name);
    deleteButton.addEventListener("click", function () {
      item.remove();
      refreshEmptyState();
    });

    item.append(title, deleteButton, meta);
    taskList.appendChild(item);
    form.reset();
    form.subject.focus();
    refreshEmptyState();
  }

  function clearTasks() {
    taskList.innerHTML = "";
    refreshEmptyState();
  }

  function moveHighPriorityTasks() {
    var high = taskList.querySelectorAll('.task[data-priority="high"]');
    // Prepend in reverse so high-priority tasks keep their original order.
    Array.prototype.slice.call(high).reverse().forEach(function (task) {
      taskList.prepend(task);
    });
  }

  form.addEventListener("submit", addTask);
  document.getElementById("clearBtn").addEventListener("click", clearTasks);
  document.getElementById("moveHighBtn").addEventListener("click", moveHighPriorityTasks);
  refreshEmptyState();
})();
