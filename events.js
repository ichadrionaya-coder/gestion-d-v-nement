// Charger les événements depuis localStorage
let events = JSON.parse(localStorage.getItem("events")) || [];

// Afficher les événements
function displayEvents() {
  const tbody = document.querySelector("#eventsTable tbody");
  tbody.innerHTML = "";

  events.forEach((event, index) => {
    const row = tbody.insertRow();
    row.insertCell(0).textContent = event.name;
    row.insertCell(1).textContent = event.date;
    row.insertCell(2).innerHTML = `
      <button onclick="editEvent(${index})">Modifier</button>
      <button onclick="deleteEvent(${index})">Supprimer</button>
    `;
  });
}

// Ajouter / Modifier un événement
document.getElementById("eventForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("eventName").value;
  const date = document.getElementById("eventDate").value;

  if (this.dataset.editIndex !== undefined) {
    // UPDATE
    events[this.dataset.editIndex] = { name, date };
    delete this.dataset.editIndex;
  } else {
    // CREATE
    events.push({ name, date });
  }

  localStorage.setItem("events", JSON.stringify(events));
  this.reset();
  displayEvents();
});

// Supprimer un événement
function deleteEvent(index) {
  if (confirm("Supprimer cet événement ?")) {
    events.splice(index, 1);
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
  }
}

// Modifier un événement
function editEvent(index) {
  const event = events[index];
  document.getElementById("eventName").value = event.name;
  document.getElementById("eventDate").value = event.date;
  document.getElementById("eventForm").dataset.editIndex = index;
}

// Affichage initial
displayEvents();