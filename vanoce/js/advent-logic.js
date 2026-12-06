const calendarContainer = document.getElementById("calendar-container");
const modalsContainer = document.getElementById("modals-container");

// Proměnná pro aktuálně hrající zvuk (aby se dalo audio zastavit při zavření)
let aktualniAudio = null;

// Funkce pro otevření modalu a spuštění zvuku
function otevritDen(den) {
  window.location.hash = `den${den}`;
  
  const dayData = ADVENT_DAYS[den];
  
  // Pokud už hraje jiný zvuk, zastavíme ho
  if (aktualniAudio) {
    aktualniAudio.pause();
    aktualniAudio.currentTime = 0;
  }

  // Pokud má den nastavené audio, spustíme ho na 20 % hlasitosti
  if (dayData && dayData.audio) {
    aktualniAudio = new Audio(dayData.audio);
    aktualniAudio.volume = 0.1; // 0.2 = 20% hlasitost (rozsah je 0.0 až 1.0)
    aktualniAudio.play().catch(err => console.log("Prohlížeč zablokoval zvuk:", err));
  }
}

// Funkce pro zavření modalu a zastavení zvuku
function zavritDen() {
  window.location.hash = 'home';
  if (aktualniAudio) {
    aktualniAudio.pause();
    aktualniAudio.currentTime = 0;
  }
}

for (let i = 1; i <= 24; i++) {
  const dayData = ADVENT_DAYS[i] || { unlocked: false };
  
  let boxClasses = "calendar-box";
  if (dayData.unlocked) boxClasses += " unlocked";
  if (i === 24) boxClasses += " last-box";

  // Místo přímé změny hashe teď voláme naši funkci otevritDen(i)
  const clickAction = dayData.unlocked ? `onclick="otevritDen(${i})"` : "";

  calendarContainer.innerHTML += `
    <div class="${boxClasses}" ${clickAction}>${i}</div>
  `;

  if (ADVENT_DAYS[i]) {
    modalsContainer.innerHTML += `
      <div id="den${i}" class="day-modal">
          <img src="/clenove/img/close-icon.webp" class="close-icon" onclick="zavritDen()">
          
          <div class="day-icon-box">
              <img src="${dayData.icon}">
          </div>

          <span class="day-modal-text">${dayData.title}</span>
          <span class="day-modal-desc">${dayData.desc}</span>
      </div>
    `;
  }
}

const vsechnyOdemcene = document.querySelectorAll('.calendar-box.unlocked');

if (vsechnyOdemcene.length > 0) {
    const posledniOdemcena = vsechnyOdemcene[vsechnyOdemcene.length - 1];
    posledniOdemcena.classList.add('last-unlocked');
}
