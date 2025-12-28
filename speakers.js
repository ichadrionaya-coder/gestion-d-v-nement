let speakers = JSON.parse(localStorage.getItem("speakers")) || [];

function displaySpeakers() {
  const tbody = document.querySelector("#speakersTable tbody");
  tbody.innerHTML = "";

  speakers.forEach((s, index) => {
    const row = tbody.insertRow();
    row.insertCell(0).textContent = s.name;
    row.insertCell(1).textContent = s.topic;
    row.insertCell(2).innerHTML = `
      <button onclick="editSpeaker(${index})">Modifier</button>
      <button onclick="deleteSpeaker(${index})">Supprimer</button>
    `;
  });
}

document.getElementById("speakerForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("speakerName").value;
  const topic = document.getElementById("speakerTopic").value;

  if (this.dataset.editIndex !== undefined) {
    speakers[this.dataset.editIndex] = { name, topic };
    delete this.dataset.editIndex;
  } else {
    speakers.push({ name, topic });
  }

  localStorage.setItem("speakers", JSON.stringify(speakers));
  this.reset();
  displaySpeakers();
});

function deleteSpeaker(index) {
  if (confirm("Supprimer ce conférencier ?")) {
    speakers.splice(index, 1);
    localStorage.setItem("speakers", JSON.stringify(speakers));
    displaySpeakers();
  }
}

function editSpeaker(index) {
  const s = speakers[index];
  document.getElementById("speakerName").value = s.name;
  document.getElementById("speakerTopic").value = s.topic;
  document.getElementById("speakerForm").dataset.editIndex = index;
}

displaySpeakers();