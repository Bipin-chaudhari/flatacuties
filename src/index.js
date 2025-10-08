document.addEventListener("DOMContentLoaded", () => {
  const BASE_URL = "http://localhost:3000/characters";

  const characterBar = document.getElementById("character-bar");
  const nameEl = document.getElementById("name");
  const imageEl = document.getElementById("image");
  const voteCountEl = document.getElementById("vote-count");
  const votesForm = document.getElementById("votes-form");
  const votesInput = document.getElementById("votes");
  const resetBtn = document.getElementById("reset-btn");

  let characters = [];
  let currentCharacter = null;

  // Fetch characters from server
  function fetchCharacters() {
    fetch(BASE_URL)
      .then((res) => res.json())
      .then((data) => {
        characters = data;
        renderCharacterBar();
        if (characters.length > 0) {
          showCharacterDetails(characters[0]); // Show first character by default
        }
      });
  }

  // Render characters in the character bar
  function renderCharacterBar() {
    characterBar.innerHTML = "";
    characters.forEach((char) => {
      const span = document.createElement("span");
      span.textContent = char.name;
      span.style.cursor = "pointer";
      span.addEventListener("click", () => showCharacterDetails(char));
      characterBar.appendChild(span);
    });
  }

  // Show character details
  function showCharacterDetails(char) {
    currentCharacter = char;
    nameEl.textContent = char.name;
    imageEl.src = char.image;
    voteCountEl.textContent = char.votes;
  }

  // Add votes
  votesForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentCharacter) return;

    const votesToAdd = parseInt(votesInput.value, 10);
    if (isNaN(votesToAdd)) return;

    // Update character object
    currentCharacter.votes += votesToAdd;

    // Update DOM
    voteCountEl.textContent = currentCharacter.votes;

    // Clear input
    votesInput.value = "";
  });

  // Reset votes
  resetBtn.addEventListener("click", () => {
    if (!currentCharacter) return;
    currentCharacter.votes = 0;
    voteCountEl.textContent = currentCharacter.votes;
  });

  // Initialize
  fetchCharacters();
});
