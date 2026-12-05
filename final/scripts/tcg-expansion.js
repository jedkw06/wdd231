const tcgExpansions = document.querySelector("#chase-cards");
const filterButtons = document.querySelectorAll(".tcg-filters button");
let allCards = null;

async function getCards() {
    if (allCards === null) {
        const response = await fetch("data/chase-cards.json");
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const cardData = await response.json();
        allCards = cardData["chase-cards"];
    }

    return allCards;
}

filterButtons.forEach((button) => {
    button.addEventListener("click", async () => {
        try {
            const cards = await getCards();
            const selectedSet = button.dataset.set;
            const setCards = cards.filter((card) => card.set === selectedSet);
            displayResults(setCards);
        } catch (error) {
            console.error("Error loading chase cards:", error);
        }
    });
});

function displayResults(data) {
    tcgExpansions.textContent = "";
    data.forEach((cardData) => {
        const card = document.createElement("div");
        card.classList.add("card");

        const image = document.createElement("img");
        image.src = cardData.image;
        image.alt = cardData.name;

        const name = document.createElement("h3");
        name.textContent = cardData.name;

        const rarity = document.createElement("p");
        rarity.textContent = `Rarity: ${cardData.rarity}`;

        const price = document.createElement("p");
        price.textContent = `Price: $${cardData.price.toFixed(2)}`;

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(rarity);
        card.appendChild(price);
        tcgExpansions.appendChild(card);
    });
}


