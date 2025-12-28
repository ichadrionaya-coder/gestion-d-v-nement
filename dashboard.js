// Protection : si non connecté → redirection login
if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "index.html";
}
// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
});