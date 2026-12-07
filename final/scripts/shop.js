import { merchandise, boosters } from "../data/shop-items.mjs";

const merchandiseArea = document.querySelector("#merchandise");
const boosterArea = document.querySelector("#boosters");
const boosterDialog = document.querySelector("#booster-dialog")
const dialogName = document.querySelector(".dialog-name");
const dialogInfo = document.querySelector("#dialog-info");
const closeDialog = document.querySelector("#close-dialog");

    merchandise.forEach((merchandise, index) => {
        const card = document.createElement("div");
        const name = document.createElement("h3");
        const image = document.createElement("img");
        const price = document.createElement("p");
        name.textContent = merchandise.name;
        price.textContent = `$${merchandise.price}`;
        image.setAttribute("src", merchandise.photoUrl);
        image.setAttribute("alt", `Image of ${merchandise.name}`);
        if (index > 1)
        {
            image.setAttribute("loading", "lazy");
        }
        image.setAttribute("width", 170)
        image.setAttribute("height", 200)

        card.appendChild(name);
        card.appendChild(image);
        card.appendChild(price);
        merchandiseArea.appendChild(card);
    });

    boosters.forEach((boosters, index) => {
        const card = document.createElement("div");
        const name = document.createElement("h3");
        const image = document.createElement("img");
        const price = document.createElement("p");
        const button = document.createElement("button");

        name.textContent = boosters.name;
        price.textContent = `$${boosters.price}`;
        image.setAttribute("src", boosters.photoUrl);
        image.setAttribute("alt", `Image of ${boosters.name}`);
        if (index > 1)
        {
            image.setAttribute("loading", "lazy");
        }
        image.setAttribute("width", 170)
        image.setAttribute("height", 200)
        button.textContent = "See Details"
        button.addEventListener("click", () => {
            showDetails(boosters);
        });

        card.appendChild(name);
        card.appendChild(image);
        card.appendChild(price);
        card.appendChild(button);
        boosterArea.appendChild(card);
    });

function showDetails(boosters) {
    dialogName.textContent = boosters.name;
    dialogInfo.textContent = boosters.info;

    boosterDialog.showModal();
}


closeDialog.addEventListener("click", () => {
    boosterDialog.close();
});