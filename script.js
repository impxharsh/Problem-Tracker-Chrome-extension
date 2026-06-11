const PROBLEM_KEY = "PROBLEM_KEY";
const problemSection = document.getElementById("problem-list");

const assetsURLMap = {
  "play": chrome.runtime.getURL("assets/play.png"),
  "delete": chrome.runtime.getURL("assets/delete.png")
};

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.sync.get([PROBLEM_KEY], (data) => {
    const currentProblems = data[PROBLEM_KEY] || [];
    viewProblems(currentProblems);
  });
});

function viewProblems(currentProblems) {
  problemSection.innerHTML = "";
  
  if (!currentProblems || currentProblems.length === 0) {
    problemSection.innerHTML = `<div class="no-problems">No problems added yet!</div>`;
    return;
  }

  currentProblems.forEach((problem) => {
    addNewProblem(problem);
  });
}

function addNewProblem(problem) {
  const newProblem = document.createElement('div');
  newProblem.classList.add('problem-item');

  const leftSection = document.createElement('div');
  leftSection.classList.add('left-section');

  const problemTitle = document.createElement('span');
  problemTitle.textContent = problem.name;
  problemTitle.classList.add("problem-title");
  problemTitle.title = problem.name;
  leftSection.appendChild(problemTitle);

  const rightSection = document.createElement('div');
  rightSection.classList.add('right-section');

  const playBtn = document.createElement('button');
  playBtn.classList.add('btn', 'btn-play');
  playBtn.setAttribute('data-url', problem.url || "");
  playBtn.addEventListener("click", onPlay);

  const playIcon = document.createElement('img');
  playIcon.src = assetsURLMap["play"];
  playIcon.classList.add('btn-icon');
  playBtn.appendChild(playIcon);

  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('btn', 'btn-delete');
  deleteBtn.setAttribute('data-url', problem.url || "");
  deleteBtn.addEventListener("click", onDelete);

  const deleteIcon = document.createElement('img');
  deleteIcon.src = assetsURLMap["delete"];
  deleteIcon.classList.add('btn-icon');
  deleteBtn.appendChild(deleteIcon);

  rightSection.appendChild(playBtn);
  rightSection.appendChild(deleteBtn);
  
  newProblem.appendChild(leftSection);
  newProblem.appendChild(rightSection);

  problemSection.appendChild(newProblem);
}

function onPlay(event) {
  const targetURL = event.currentTarget.getAttribute('data-url');
  if (targetURL) {
    chrome.tabs.create({ url: targetURL });
  }
}

function onDelete(event) {
  const targetURL = event.currentTarget.getAttribute('data-url');
  
  chrome.storage.sync.get([PROBLEM_KEY], (data) => {
    let currentProblems = data[PROBLEM_KEY] || [];

    currentProblems = currentProblems.filter(p => p.url !== targetURL);
    
    chrome.storage.sync.set({ [PROBLEM_KEY]: currentProblems }, () => {
      viewProblems(currentProblems);
    });
  });
}