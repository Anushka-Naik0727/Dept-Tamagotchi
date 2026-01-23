let Hunger = 100;
let Sauberkeit = 100;
let Spaß = 100;

let currentStates = new Set();
let currentVideo = "vid-happy";
let currentTimeoutId = undefined;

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
    currentVideo = 'vid-hungry-to-happy'
    if (currentTimeoutId) {
        clearTimeout(currentTimeoutId);
    }
    currentTimeoutId = setTimeout(updateVideo, 4000)
}

function clean() {
    Sauberkeit = Sauberkeit + 5
    currentVideo = 'vid-dirty-to-happy'
    if (currentTimeoutId) {
        clearTimeout(currentTimeoutId);
    }
    currentTimeoutId = setTimeout(updateVideo, 4000)
}

function play() {
    Spaß = Spaß + 5
    currentVideo = 'vid-sad-to-happy'
    if (currentTimeoutId) {
        clearTimeout(currentTimeoutId);
    }
    currentTimeoutId = setTimeout(updateVideo, 4000)
}

function updateVideo() {
    const latestState = Array.from(currentStates).pop();

    switch (latestState) {
        case 'hungry':
            currentVideo = 'vid-hungry';
            return;
        case 'dirty':
            currentVideo = 'vid-dirty';
            return;
        case 'sad':
            currentVideo = 'vid-sad';
            return;
        default:
            currentVideo = 'vid-happy';
    }
}

function spielLogik() {
    if (Hunger <= 9) {
        currentStates.add('hungry');
        hungerBar.classList.add("empty");
    } else {
        currentStates.delete('hungry');
        Hunger -= 0.25;
    }

    if (Sauberkeit <= 9) {
        currentStates.add('dirty');
        sauberkeitBar.classList.add("empty");
    } else {
        currentStates.delete('dirty');
        Sauberkeit -= 0.5;
    }

    if (Spaß <= 9) {
        currentStates.add('sad');
        spassBar.classList.add("empty");
    } else {
        currentStates.delete('sad');
        Spaß -= 0.7;
    }

    if (currentVideo !== 'vid-hungry-to-happy' && currentVideo !== 'vid-dirty-to-happy' && currentVideo !== 'vid-sad-to-happy') {
        updateVideo();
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