// Charger depuis localStorage
let participants = JSON.parse(localStorage.getItem("participants")) || [];

// Afficher
function displayParticipants() {
  const tbody = document.querySelector("#participantsTable tbody");
  tbody.innerHTML = "";

  participants.forEach((p, index) => {
    const row = tbody.insertRow();
    row.insertCell(0).textContent = p.name;
    row.insertCell(1).textContent = p.email;
    row.insertCell(2).innerHTML = `
      <button onclick="editParticipant(${index})">Modifier</button>
      <button onclick="deleteParticipant(${index})">Supprimer</button>
    `;
  });
}

// Ajouter / Modifier
document.getElementById("participantForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("participantName").value;
  const email = document.getElementById("participantEmail").value;

  if (this.dataset.editIndex !== undefined) {
    participants[this.dataset.editIndex] = { name, email };
    delete this.dataset.editIndex;
  } else {
    participants.push({ name, email });
  }

  localStorage.setItem("participants", JSON.stringify(participants));
  this.reset();
  displayParticipants();
});

// Supprimer
function deleteParticipant(index) {
  if (confirm("Supprimer ce participant ?")) {
    participants.splice(index, 1);
    localStorage.setItem("participants", JSON.stringify(participants));
    displayParticipants();
  }
}

// Modifier
function editParticipant(index) {
  const p = participants[index];
  document.getElementById("participantName").value = p.name;
  document.getElementById("participantEmail").value = p.email;
  document.getElementById("participantForm").dataset.editIndex = index;
}

displayParticipants();