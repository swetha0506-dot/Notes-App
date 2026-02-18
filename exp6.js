let notes = JSON.parse(localStorage.getItem("notes")) || [];
let currentNoteIndex = null;

const notesList = document.getElementById("notesList");
const addNoteSection = document.getElementById("addNoteSection");
const viewNoteSection = document.getElementById("viewNoteSection");

function renderNotes() {
    notesList.innerHTML = "";
    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note-item";
        div.innerText = note.title;
        div.onclick = () => viewNote(index);
        notesList.appendChild(div);
    });
}

function showAddNote() {
    currentNoteIndex = null;
    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";
    addNoteSection.classList.remove("hidden");
    viewNoteSection.classList.add("hidden");
}

function cancelNote() {
    addNoteSection.classList.add("hidden");
}

function saveNote() {
    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    if (currentNoteIndex === null) {
        notes.push({ title, content });
    } else {
        notes[currentNoteIndex] = { title, content };
    }

    localStorage.setItem("notes", JSON.stringify(notes));

    addNoteSection.classList.add("hidden");
    renderNotes();
}

function viewNote(index) {
    currentNoteIndex = index;

    document.getElementById("viewTitle").innerText = notes[index].title;
    document.getElementById("viewContent").innerText = notes[index].content;

    viewNoteSection.classList.remove("hidden");
    addNoteSection.classList.add("hidden");
}

function backToList() {
    viewNoteSection.classList.add("hidden");
}

function deleteNote() {
    if (confirm("Are you sure you want to delete this note?")) {
        notes.splice(currentNoteIndex, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        viewNoteSection.classList.add("hidden");
        renderNotes();
    }
}

function editNote() {
    addNoteSection.classList.remove("hidden");
    viewNoteSection.classList.add("hidden");

    document.getElementById("noteTitle").value = notes[currentNoteIndex].title;
    document.getElementById("noteContent").value = notes[currentNoteIndex].content;
}

renderNotes();
