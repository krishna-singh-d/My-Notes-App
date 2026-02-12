

const btn = document.getElementById("addnote");
const main = document.getElementById("main");
const main1 = document.getElementById("main1");
const info = document.getElementById("info");
const textarea = document.getElementById("textar");
const closebox = document.querySelector('#close');
const savebtn = document.querySelector('#save');
const dialog = document.querySelector('dialog');
const deletebtn = document.getElementById("delete");

let currentnote = null;

btn.addEventListener("click", () => {

    const div = document.createElement("button");
    div.className = "mainnote";
    div.textContent="What to Note today!!!!"

    info.appendChild(div);
    updateStorage();

});


info.addEventListener('click', function (event) {
    if (event.target.classList.contains('mainnote')) {

        currentnote = event.target;
        textarea.value = currentnote.innerText;
        dialog.showModal();

    }
});

savebtn.addEventListener("click", () => {
    if (currentnote) {

        currentnote.innerText = textarea.value;
        updateStorage();
        dialog.close();
        currentnote = null;
        textarea.value = "";

    }


});

deletebtn.addEventListener("click", () => {
    if (currentnote) {
        currentnote.remove();
        updateStorage();
        dialog.close();
        currentnote = null;
        textarea.value = "";
    }
});



closebox.addEventListener("click", () => {
    dialog.close();
    textarea.value = "";
    currentnote = null;
});




function updateStorage() {
    const notes = [];
    const noteElements = document.querySelectorAll(".mainnote");

    noteElements.forEach(note => {
        notes.push(note.innerText);
    });

    localStorage.setItem("myNotesApp", JSON.stringify(notes));
}

function loadFromStorage() {
    const data = localStorage.getItem("myNotesApp");
    if (!data) return;

    const savedNotes = JSON.parse(data);

    savedNotes.forEach(text => {
        const div = document.createElement("button");
        div.className = "mainnote";
        div.innerText = text;
        info.appendChild(div);
    });
}


function clearAllNotes() {
    if (confirm("Are you sure you want to delete ALL notes? This cannot be undone.")) {
        
        info.innerHTML = ""; 
        localStorage.clear("myNotesApp");
        
    }
}

const clearbtn = document.getElementById("clearall");

clearbtn.addEventListener("click", () => {
    clearAllNotes();
});

loadFromStorage();
