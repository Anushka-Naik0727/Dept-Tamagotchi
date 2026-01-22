let Hunger = 100;
let Sauberkeit = 100;
let Spaß = 100;

let currentVideo = "vid-happy"

const hungerBar = document.getElementById('hungerBar');
const sauberkeitBar = document.getElementById('sauberkeitBar');
const spassBar = document.getElementById('spassBar');

function clamp(value) {
    return Math.max(0, Math.min(100, value));
}

function render() {
    hungerBar.classList.toggle("empty", Hunger <= 9);
    sauberkeitBar.classList.toggle("empty", Sauberkeit <= 9);
    spassBar.classList.toggle("empty", Spaß <= 9);

    hungerBar.style.width = Hunger + '%';
    sauberkeitBar.style.width = Sauberkeit + '%';
    spassBar.style.width = Spaß + '%';

    const videoToShow = document.getElementById(currentVideo);
    const istVideoSichtbar = !videoToShow.classList.contains("hidden-vids"); 
    if (!istVideoSichtbar) {
        document.querySelectorAll(".vid").forEach(v => v.classList.add('hidden-vids'));
        videoToShow.classList.remove('hidden-vids');
    }
}

function feed() {
    Hunger = Hunger + 5
}

function clean() {
    Sauberkeit = Sauberkeit + 5
}

function play() {
    Spaß = Spaß + 5
}

function spielLogik() {
    if (Hunger > 9) Hunger -= 0.25;
    if (Sauberkeit > 9) Sauberkeit -= 0.5;
    if (Spaß > 9) Spaß -= 0.7;

    if (Hunger <= 9) {
        hungerBar.classList.add("empty");
        currentVideo = "vid-hungry"
    } else if (Sauberkeit <= 9) {
        sauberkeitBar.classList.add("empty");
        currentVideo = "vid-dirty"
    } else if (Spaß <= 9) {
        spassBar.classList.add("empty");
        currentVideo = "vid-sad"
    } else {
        currentVideo = "vid-happy"
    }

    Hunger = clamp(Hunger)
    Sauberkeit = clamp(Sauberkeit)
    Spaß = clamp(Spaß)
}


setInterval(() => {
    spielLogik();
    render();
}, 100);

render();