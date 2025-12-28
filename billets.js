let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

function displayTickets() {
  const tbody = document.querySelector("#ticketsTable tbody");
  tbody.innerHTML = "";

  tickets.forEach((t, index) => {
    const row = tbody.insertRow();
    row.insertCell(0).textContent = t.participant;
    row.insertCell(1).textContent = t.event;
    row.insertCell(2).textContent = t.type;
    row.insertCell(3).innerHTML = `
      <button onclick="deleteTicket(${index})">Supprimer</button>
    `;
  });
}

document.getElementById("ticketForm").addEventListener("submit", function(e){
  e.preventDefault();

  const participant = document.getElementById("participant").value;
  const event = document.getElementById("event").value;
  const type = document.getElementById("type").value;

  tickets.push({ participant, event, type });
  localStorage.setItem("tickets", JSON.stringify(tickets));
  this.reset();
  displayTickets();
});

function deleteTicket(index) {
  if (confirm("Supprimer ce billet ?")) {
    tickets.splice(index, 1);
    localStorage.setItem("tickets", JSON.stringify(tickets));
    displayTickets();
  }
}

displayTickets();