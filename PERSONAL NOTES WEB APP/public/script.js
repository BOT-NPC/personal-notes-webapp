const input = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesDiv = document.getElementById("notes");
const search = document.getElementById("search");
const themeToggle = document.getElementById("themeToggle");

let selectedColor = "yellow";

document.querySelectorAll(".colors button").forEach(btn => {
  btn.onclick = () => selectedColor = btn.dataset.color;
});

let notes = JSON.parse(localStorage.getItem("notes")) || [];
notes = notes.map(n => typeof n === "string" ? { text:n, pinned:false, color:"yellow" } : n);

function save() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function render() {
  notesDiv.innerHTML = "";
  const q = search.value.toLowerCase();

  notes
    .filter(n => n.text.toLowerCase().includes(q))
    .sort((a,b)=>b.pinned-a.pinned)
    .forEach((note,i)=>{
      const div = document.createElement("div");
      div.className = `note ${note.color} ${note.pinned?"pinned":""}`;

      div.innerHTML = `
        <div class="note-title">${note.text.split("\n")[0]}</div>
        <div class="note-actions">
          <button>📌</button>
          <button>❌</button>
        </div>
        <div class="note-content">${note.text}</div>
      `;

      div.onclick = () => div.classList.toggle("open");

      div.querySelector("button:nth-child(1)").onclick = e => {
        e.stopPropagation();
        notes[i].pinned = !notes[i].pinned;
        save(); render();
      };

      div.querySelector("button:nth-child(2)").onclick = e => {
        e.stopPropagation();
        notes.splice(i,1);
        save(); render();
      };

      notesDiv.appendChild(div);
    });
}

addBtn.onclick = () => {
  if (!input.value.trim()) return;
  notes.push({ text: input.value, pinned:false, color:selectedColor });
  input.value = "";
  save(); render();
};

search.oninput = render;

/* 🌙 theme */
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") document.body.classList.add("dark");

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

render();
