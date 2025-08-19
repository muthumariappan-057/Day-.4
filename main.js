import { createProfileCard } from "./profileCard.js";

const btn = document.getElementById("addProfile");
const container = document.getElementById("profiles");

btn.addEventListener("click", () => {
  const name = prompt("Enter Name:");
  const role = prompt("Enter Role:");

  if (name && role) {
    const card = createProfileCard(name, role);
    container.appendChild(card);
  }
});
