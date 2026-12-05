const welcome = document.querySelector("#welcome");
const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {welcome.textContent = "Welcome! Browse the Top Chase Cards From Pokémon's Latest TCG'S";}
    else {
        const timeSinceLastVisit = currentVisit - Number(lastVisit);
        const days = Math.floor(timeSinceLastVisit / (1000 * 60 * 60 * 24));

        if (days === 0) {
            welcome.textContent = "Back so soon! Awesome!";
        }
        else if (days === 1) {
            welcome.textContent = "You last visited 1 day ago"
        }
        else {
            welcome.textContent = `You last visited ${days} days ago, Look how the prices have changed.`;
        }
    }

    localStorage.setItem("lastVisit", currentVisit);