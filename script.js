"use strict";

// Menu: remember the links, then remove them or put them back
const menuLinks = document.getElementById("menu").innerHTML;
let menuOpen = true;

function toggleMenu() {
  if (menuOpen === true) {
    document.getElementById("menu").innerHTML = "";
    menuOpen = false;
  } else {
    document.getElementById("menu").innerHTML = menuLinks;
    menuOpen = true;
  }
}

// Mark the section chosen from the menu
const sections = ["home", "about", "career", "skills", "education", "projects",
  "cases", "roadmap", "resume", "journal", "contact"];

function showSection(name) {
  for (let i = 0; i < 11; i++) {
    document.getElementById(`${sections[i]}-here`).innerHTML = "";
  }
  document.getElementById(`${name}-here`).innerHTML = "(you are here)";
}

// Project filter: keep each card in an object, then show only the matching ones
const projects = [
  { id: "card-ttt", tags: "ai game", card: document.getElementById("card-ttt").innerHTML },
  { id: "card-contextli", tags: "ai web devops", card: document.getElementById("card-contextli").innerHTML },
  { id: "card-ligo", tags: "ai web devops", card: document.getElementById("card-ligo").innerHTML }
];

function filterProjects(category) {
  let count = 0;

  for (let i = 0; i < 3; i++) {
    if (category === "all" || projects[i].tags.includes(category)) {
      document.getElementById(projects[i].id).innerHTML = projects[i].card;
      count++;
    } else {
      document.getElementById(projects[i].id).innerHTML = "";
    }
  }

  if (count === 0) {
    document.getElementById("no-result").innerHTML = "No projects in this category yet. Press All to see every project.";
  } else {
    document.getElementById("no-result").innerHTML = "";
  }
}
