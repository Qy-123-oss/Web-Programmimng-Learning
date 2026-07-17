document.addEventListener('DOMContentLoaded', () => {
    loadNotes();
});

function addNote() {
    const noteText = document.getElementById('newNote').value.trim();
    if (noteText === '') return;

    const note = {
        text: noteText,
        timestamp: new Date().toLocaleString()
    };

    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.push(note);
    localStorage.setItem('notes', JSON.stringify(notes));

    renderNotes(notes);
    document.getElementById('newNote').value = '';
}

function loadNotes() {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    renderNotes(notes);
}

function renderNotes(notes) {
    const noteList = document.getElementById('noteList');
    noteList.innerHTML = '';

    notes.forEach((note, index) => {
        const noteItem = document.createElement('div');
        noteItem.className = 'note-item';
        noteItem.innerHTML = `
            <p>${note.text}</p>
            <small>${note.timestamp}</small>
        `;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'X';
        deleteButton.onclick = () => removeNote(index);

        noteItem.appendChild(deleteButton);
        noteList.appendChild(noteItem);
    });
}

function removeNote(index) {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes.splice(index, 1);
    localStorage.setItem('notes', JSON.stringify(notes));
    renderNotes(notes);
}
