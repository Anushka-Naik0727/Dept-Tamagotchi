let Hunger = 100;
let Sauberkeit = 100;
let Spaß = 100;

const hungerBar = document.getElementById('hungerBar');
const sauberkeitBar = document.getElementById('sauberkeitBar');
const spassBar = document.getElementById('spassBar');

function clamp(value) {
    return Math.max(0, Math.min(100, value));
}

function updateBars() {
    hungerBar.classList.toggle("empty", Hunger <= 9);
sauberkeitBar.classList.toggle("empty", Sauberkeit <= 9);
spassBar.classList.toggle("empty", Spaß <= 9);

    Hunger = clamp(Hunger)
    Sauberkeit = clamp(Sauberkeit)
    Spaß = clamp(Spaß)
    hungerBar.style.width = Hunger + '%';
    sauberkeitBar.style.width = Sauberkeit + '%';
    spassBar.style.width = Spaß + '%';
}

function feed() {
    console.log(Hunger)
    Hunger = Hunger + 5
    console.log(Hunger)

}
function clean() {
    Sauberkeit = Sauberkeit + 5

}

function play() {
    Spaß = Spaß + 5
    
}

function showVideo(video) {
    document.querySelectorAll(".vid").forEach(v => v.classList.add('hidden-vids'));
    document.getElementById(video).classList.remove('hidden-vids');
}

setInterval(() => {
    if (Hunger > 9) Hunger -= 0.25;
    if (Sauberkeit > 9) Sauberkeit -= 0.5;
    if (Spaß > 9) Spaß -= 0.7;

    if (Hunger <= 9) {
        hungerBar.classList.add("empty");
        showVideo("vid-hungry");
    } else if (Sauberkeit <= 9) {
        sauberkeitBar.classList.add("empty");
        showVideo("vid-dirty");
    } else if (Spaß <= 9) {
        spassBar.classList.add("empty");
        showVideo("vid-sad");
    } else {
        showVideo("vid-happy")
    }
 
    updateBars();
}, 100);

updateBars();
document.querySelectorAll('.icons').forEach(icon => {
    button.style.position = 'relative'; // Ausgangsposition relativ
    button.style.zIndex = 1;

    icon.addEventListener('mousedown', (e) => {
        button.style.cursor = 'grabbing';
        icon.style.position = 'absolute'; // jetzt frei bewegbar
        icon.style.zIndex = 1000;

        // Icon direkt unter Maus platzieren
        function moveAt(pageX, pageY) {
            icon.style.left = pageX - icon.offsetWidth / 2 + 'px';
            icon.style.top = pageY - icon.offsetHeight / 2 + 'px';
        }

        moveAt(e.pageX, e.pageY);

        // Mausbewegung tracken
        function onMouseMove(event) {
            moveAt(event.pageX, event.pageY);
        }

        document.addEventListener('mousemove', onMouseMove);

        // Loslassen → Drag beenden
        icon.addEventListener('mouseup', () => {
            document.removeEventListener('mousemove', onMouseMove);
            icon.style.cursor = 'grab';
        }, { once: true });
    });

    // Standard Drag verhindern (verhindert blauen Ghost-Cursor)
    icon.ondragstart = () => false;
});
