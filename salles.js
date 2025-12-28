let rooms = JSON.parse(localStorage.getItem("rooms")) || [];

function displayRooms() {
  const tbody = document.querySelector("#roomsTable tbody");
  tbody.innerHTML = "";

  rooms.forEach((r, index) => {
    const row = tbody.insertRow();
    row.insertCell(0).textContent = r.name;
    row.insertCell(1).textContent = r.capacity;
    row.insertCell(2).innerHTML = `
      <button onclick="editRoom(${index})">Modifier</button>
      <button onclick="deleteRoom(${index})">Supprimer</button>
    `;
  });
}

document.getElementById("roomForm").addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("roomName").value;
  const capacity = document.getElementById("roomCapacity").value;

  if (this.dataset.editIndex !== undefined) {
    rooms[this.dataset.editIndex] = { name, capacity };
    delete this.dataset.editIndex;
  } else {
    rooms.push({ name, capacity });
  }

  localStorage.setItem("rooms", JSON.stringify(rooms));
  this.reset();
  displayRooms();
});

function deleteRoom(index) {
  if (confirm("Supprimer cette salle ?")) {
    rooms.splice(index, 1);
    localStorage.setItem("rooms", JSON.stringify(rooms));
    displayRooms();
  }
}

function editRoom(index) {
  const r = rooms[index];
  document.getElementById("roomName").value = r.name;
  document.getElementById("roomCapacity").value = r.capacity;
  document.getElementById("roomForm").dataset.editIndex = index;
}

displayRooms();