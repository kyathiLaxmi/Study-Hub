// function goHome() {
//   window.location.href = "home.html";
// }

// const dateInput = document.getElementById("taskDate");
// const taskInput = document.getElementById("taskText");
// const noteInput = document.getElementById("noteText");
// const savedTask = document.getElementById("savedTask");
// const savedNote = document.getElementById("savedNote");

// /* LOAD DATA WHEN DATE CHANGES */
// dateInput.addEventListener("change", () => {
//   loadData(dateInput.value);
// });

// /* SAVE TASK */
// taskInput.addEventListener("change", () => {
//   saveTask();
// });

// /* SAVE NOTE */
// noteInput.addEventListener("change", () => {
//   saveNote();
// });

// function saveTask() {
//   const date = dateInput.value;
//   if (!date || !taskInput.value) return;

//   let tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
//   tasks.push(taskInput.value);

//   localStorage.setItem(`tasks_${date}`, JSON.stringify(tasks));
//   taskInput.value = "";
//   showData(date);
// }

// function saveNote() {
//   const date = dateInput.value;
//   if (!date || !noteInput.value) return;

//   let notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];
//   notes.push(noteInput.value);

//   localStorage.setItem(`notes_${date}`, JSON.stringify(notes));
//   noteInput.value = "";
//   showData(date);
// }

// function loadData(date) {
//   showData(date);
// }

// /* DELETE TASK */
// function deleteTask(date, index) {
//   let tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
//   tasks.splice(index, 1);
//   localStorage.setItem(`tasks_${date}`, JSON.stringify(tasks));
//   showData(date);
// }

// /* DELETE NOTE */
// function deleteNote(date, index) {
//   let notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];
//   notes.splice(index, 1);
//   localStorage.setItem(`notes_${date}`, JSON.stringify(notes));
//   showData(date);
// }

// /* EDIT TASK */
// function editTask(date, index) {
//   let tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
//   taskInput.value = tasks[index];
//   tasks.splice(index, 1);
//   localStorage.setItem(`tasks_${date}`, JSON.stringify(tasks));
//   showData(date);
// }

// /* EDIT NOTE */
// function editNote(date, index) {
//   let notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];
//   noteInput.value = notes[index];
//   notes.splice(index, 1);
//   localStorage.setItem(`notes_${date}`, JSON.stringify(notes));
//   showData(date);
// }

// /* DISPLAY DATA */
// function showData(date) {
//   const tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
//   const notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];

//   savedTask.innerHTML = tasks.length
//     ? tasks
//         .map(
//           (t, i) =>
//             `${i + 1}. ${t}
//             <button onclick="editTask('${date}', ${i})">✏️</button>
//             <button onclick="deleteTask('${date}', ${i})">❌</button><br>`
//         )
//         .join("")
//     : "No tasks saved";

//   savedNote.innerHTML = notes.length
//     ? notes
//         .map(
//           (n, i) =>
//             `${i + 1}. ${n}
//             <button onclick="editNote('${date}', ${i})">✏️</button>
//             <button onclick="deleteNote('${date}', ${i})">❌</button><br>`
//         )
//         .join("")
//     : "No notes saved";
// }


function goHome() {
  window.location.href = "home.html";
}

const dateInput = document.getElementById("taskDate");
const taskInput = document.getElementById("taskText");
const noteInput = document.getElementById("noteText");
const savedTask = document.getElementById("savedTask");
const savedNote = document.getElementById("savedNote");

/* LOAD DATA WHEN DATE CHANGES */
dateInput.addEventListener("change", () => {
  loadData(dateInput.value);
});

/* SAVE TASK (on blur instead of change) */
taskInput.addEventListener("blur", () => {
  saveTask();
});

/* SAVE NOTE (on blur instead of change) */
noteInput.addEventListener("blur", () => {
  saveNote();
});

/* SAVE TASK */
function saveTask() {
  const date = dateInput.value;
  if (!date || !taskInput.value.trim()) return;

  let tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
  tasks.push(taskInput.value.trim());

  localStorage.setItem(`tasks_${date}`, JSON.stringify(tasks));
  taskInput.value = "";
  showData(date);
}

/* SAVE NOTE */
function saveNote() {
  const date = dateInput.value;
  if (!date || !noteInput.value.trim()) return;

  let notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];
  notes.push(noteInput.value.trim());

  localStorage.setItem(`notes_${date}`, JSON.stringify(notes));
  noteInput.value = "";
  showData(date);
}

/* LOAD DATA */
function loadData(date) {
  showData(date);
}

/* DELETE TASK */
function deleteTask(date, index) {
  let tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
  tasks.splice(index, 1);
  localStorage.setItem(`tasks_${date}`, JSON.stringify(tasks));
  showData(date);
}

/* DELETE NOTE */
function deleteNote(date, index) {
  let notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];
  notes.splice(index, 1);
  localStorage.setItem(`notes_${date}`, JSON.stringify(notes));
  showData(date);
}

/* EDIT TASK */
function editTask(date, index) {
  let tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
  taskInput.value = tasks[index];
  tasks.splice(index, 1);
  localStorage.setItem(`tasks_${date}`, JSON.stringify(tasks));
  showData(date);
}

/* EDIT NOTE */
function editNote(date, index) {
  let notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];
  noteInput.value = notes[index];
  notes.splice(index, 1);
  localStorage.setItem(`notes_${date}`, JSON.stringify(notes));
  showData(date);
}

/* DISPLAY DATA */
function showData(date) {
  const tasks = JSON.parse(localStorage.getItem(`tasks_${date}`)) || [];
  const notes = JSON.parse(localStorage.getItem(`notes_${date}`)) || [];

  savedTask.innerHTML = tasks.length
    ? tasks
        .map(
          (t, i) =>
            `${i + 1}. ${t}
            <button onclick="editTask('${date}', ${i})">✏️</button>
            <button onclick="deleteTask('${date}', ${i})">❌</button><br>`
        )
        .join("")
    : "No tasks saved";

  savedNote.innerHTML = notes.length
    ? notes
        .map(
          (n, i) =>
            `${i + 1}. ${n}
            <button onclick="editNote('${date}', ${i})">✏️</button>
            <button onclick="deleteNote('${date}', ${i})">❌</button><br>`
        )
        .join("")
    : "No notes saved";
}

/* LOAD TODAY'S DATA ON PAGE OPEN */
window.addEventListener("DOMContentLoaded", () => {
  if (dateInput.value) {
    loadData(dateInput.value);
  }
});