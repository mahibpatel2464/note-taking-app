let notes = JSON.parse(localStorage.getItem("notes")) || [];
let theme = localStorage.getItem("theme") || "dark";

document.body.className = theme;

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function displayNotes() {
  const box = document.getElementById("notes");
  box.innerHTML = "";

  notes
    .sort((a, b) => b.pinned - a.pinned)
    .forEach((note, index) => {
      box.innerHTML += `
        <div class="note ${note.pinned ? "pinned" : ""}">
          <p>${note.text}</p>
          <button onclick="pinNote(${index})">📌</button>
          <button onclick="editNote(${index})">✏️</button>
          <button onclick="deleteNote(${index})">🗑</button>
        </div>
      `;
    });
}

function addNote() {
  const input = document.getElementById("noteInput");
  if (!input.value) return;

  notes.push({ text: input.value, pinned: false });
  input.value = "";
  saveNotes();
  displayNotes();
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  displayNotes();
}

function editNote(index) {
  const newText = prompt("Edit note:", notes[index].text);
  notes[index].text = newText;
  saveNotes();
  displayNotes();
}

function pinNote(index) {
  notes[index].pinned = !notes[index].pinned;
  saveNotes();
  displayNotes();
}

function toggleTheme() {
  document.body.classList.toggle("light");
  theme = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("theme", theme);
}

displayNotes();

function displayNotes() {
  const box = document.getElementById("notes");
  const searchText = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  box.innerHTML = "";

  notes
    .filter(note => note.text.toLowerCase().includes(searchText))
    .sort((a, b) => b.pinned - a.pinned)
    .forEach((note, index) => {
      box.innerHTML += `
        <div class="note ${note.pinned ? "pinned" : ""}">
          <p>${note.text}</p>
          <button onclick="pinNote(${index})">📌</button>
          <button onclick="editNote(${index})">✏️</button>
          <button onclick="deleteNote(${index})">🗑</button>
        </div>
      `;
    });
}
