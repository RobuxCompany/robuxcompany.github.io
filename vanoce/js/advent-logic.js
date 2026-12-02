const calendarContainer = document.getElementById("calendar-container");
const modalsContainer = document.getElementById("modals-container");

for (let i = 1; i <= 24; i++) {

  const dayData = ADVENT_DAYS[i] || { unlocked: false };
  
  let boxClasses = "calendar-box";
  if (dayData.unlocked) boxClasses += " unlocked";
  if (i === 24) boxClasses += " last-box";

  const clickAction = dayData.unlocked ? `onclick="window.location.hash = 'den${i}'"` : "";

  calendarContainer.innerHTML += `
    <div class="${boxClasses}" ${clickAction}>${i}</div>
  `;

  if (ADVENT_DAYS[i]) {
    modalsContainer.innerHTML += `
      <div id="den${i}" class="day-modal">
          <img src="/clenove/img/close-icon.webp" class="close-icon" onclick="window.location.hash = 'home'">
          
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
