const usersContainer = document.getElementById("users-container");
const modalsContainer = document.getElementById("modals-container");

// 1. Vytvoříme JEDEN univerzální modal pro uživatele a JEDEN pro odznaky
modalsContainer.innerHTML = `
  <div class="badge-modal user-detail-modal" id="user-modal">
      <img src="img/close-icon.webp" class="close-icon" onclick="closeModals()">
      <div class="badge-icon-box" style="border-radius: 30px;">
          <img id="m-user-avatar" src="" style="width: 100%; height: 100%; object-fit: cover;">
      </div>
      <span class="badge-name" id="m-user-name"></span>
      <div id="m-user-role-box" class="user-role">
          <span id="m-user-role" class="role"></span>
      </div>
      <div class="level-ring-wrapper">
          <div class="level-ring" id="m-user-level-ring" title="">
              <div class="level-ring-inner" id="m-user-level-num">1</div>
          </div>
          <span class="level-label" id="m-user-level-pct">Level • 0%</span>
      </div>
      <div class="socials" id="m-user-socials"></div>
      <span class="badge-desc" id="m-user-bio" style="padding: 0 20px;"></span>
      <div class="divider"></div>
      <div class="user-badges" id="m-user-badges" style="justify-content: center;"></div>
      <div class="user-modal-meta" id="m-user-meta" style="margin-top: 20px;"></div>
  </div>

  <div class="badge-modal" id="badge-modal" style="z-index: 1002;">
      <img src="img/close-icon.webp" class="close-icon" onclick="closeBadgeModal()">
      <div class="badge-icon-box">
          <img id="m-badge-icon" src="">
      </div>
      <span class="badge-name" id="m-badge-name"></span>
      <span class="badge-desc" id="m-badge-desc"></span>
      <div class="badge-rarity-box" id="m-badge-rarity-box">
          <div class="badge-rarity-dot" id="m-badge-dot"></div>
          <span class="badge-rarity-text" id="m-badge-rarity"></span>
      </div>
  </div>
`;

// Pomocná funkce pro načtení údajů o roli z roles.js
function getRoleData(roleKey) {
  return ROLES[roleKey] || {
    name: roleKey || "Member",
    priority: 0,
    textGradient: "linear-gradient(#c2c2c2, #9e9e9e)",
    borderGradient: "linear-gradient(180deg, #c2c2c2, #9e9e9e)",
    glow: "none"
  };
}

// Načtení barev úrovně z levels.js
function getLevelConfig(lvl) {
  const match = LEVELS.find(item => lvl >= item.minLevel);
  return match || { color: "#9f9f9f", trackColor: "#2a2a2a" };
}

// Pomocná funkce pro výpočet dat z desetinného čísla levelu
function getLevelData(rawLevel = 1) {
  const whole = Math.floor(rawLevel);
  const fraction = rawLevel - whole;
  const config = getLevelConfig(whole);

  return {
    whole,
    percent: Math.round(fraction * 100),
    degrees: Math.round(fraction * 360),
    color: config.color,
    trackColor: config.trackColor
  };
}

// 2. Funkce pro otevření modalu ODZNAKU
function openBadgeModal(badgeKey, event) {
  if (event) event.stopPropagation(); // Zabrání prokliknutí na kartu pod odznakem
  const badge = BADGES[badgeKey];
  if (!badge) return;

  document.getElementById("m-badge-icon").src = badge.bigIcon;
  document.getElementById("m-badge-name").textContent = badge.name;
  document.getElementById("m-badge-desc").innerHTML = badge.desc;
  
  const rarityBox = document.getElementById("m-badge-rarity-box");
  const rarityDot = document.getElementById("m-badge-dot");
  const rarityText = document.getElementById("m-badge-rarity");

  rarityBox.className = `badge-rarity-box ${badge.rarityClass}-box`;
  rarityDot.className = `badge-rarity-dot ${badge.rarityClass}`;
  rarityText.className = `badge-rarity-text ${badge.rarityClass}`;
  rarityText.textContent = badge.rarity;

  document.getElementById("badge-modal").classList.add("opened");
}

// 3. Funkce pro otevření modalu UŽIVATELE (po kliknutí na avatar)
function openUserModal(memberId) {
  const member = MEMBERS.find(m => m.id === memberId);
  if (!member) return;

  document.getElementById("m-user-avatar").src = member.avatar;
  document.getElementById("m-user-name").textContent = member.name;
  
  // Nastavení role z roles.js
  const roleData = getRoleData(member.role);
  const roleBox = document.getElementById("m-user-role-box");
  const roleText = document.getElementById("m-user-role");
  
  roleBox.style.setProperty("--role-border", roleData.borderGradient);
  roleBox.style.setProperty("--role-glow", roleData.glow);
  roleText.style.setProperty("--role-text", roleData.textGradient);
  roleText.textContent = roleData.name;

  document.getElementById("m-user-bio").textContent = member.bio || "Tento člen zatím nemá vyplněné bio.";
  document.getElementById("m-user-meta").innerHTML = member.joined ? `Členem od: ${member.joined}` : "";

  // Nastavení level ringu v modalu
  const lvl = getLevelData(member.level);
  const ringEl = document.getElementById("m-user-level-ring");
  ringEl.style.setProperty("--progress", `${lvl.degrees}deg`);
  ringEl.style.setProperty("--ring-color", lvl.color);
  ringEl.style.setProperty("--track-color", lvl.trackColor);
  ringEl.title = `Postup do levelu ${lvl.whole + 1}: ${lvl.percent}%`;

  document.getElementById("m-user-level-num").textContent = lvl.whole;
  document.getElementById("m-user-level-pct").textContent = `Level • ${lvl.percent}%`;

  // Vykreslení sociálních sítí v modalu
  const socialsContainer = document.getElementById("m-user-socials");
  if (member.socials && Object.keys(member.socials).length > 0) {
    socialsContainer.style.display = "flex";
    socialsContainer.innerHTML = Object.entries(member.socials).map(([key, data]) => {
      const config = SOCIALS[key];
      if (!config || !data.username) return "";

      const hasLink = Boolean(data.link);
      const clickAttr = hasLink ? `onclick="window.open('${data.link}')"` : "";
      const extraClass = hasLink ? "" : "no-link";

      return `
        <div class="social-bttn ${extraClass}" 
             style="background-image: ${config.background}; border: ${config.border};"
             ${clickAttr}>
            <img src="${config.icon}" alt="${key}">
            <span>${data.username}</span>
        </div>
      `;
    }).join("");
  } else {
    socialsContainer.style.display = "none";
    socialsContainer.innerHTML = "";
  }

  // Odznaky uvnitř modalu uživatele (jdou také rozkliknout!)
  const modalBadges = document.getElementById("m-user-badges");
  modalBadges.innerHTML = member.badges.map(key => {
    const b = BADGES[key];
    return b ? `<div class="user-badge" onclick="openBadgeModal('${key}', event)"><img src="${b.smallIcon}"></div>` : "";
  }).join("");

  document.getElementById("user-modal").classList.add("opened");
}

function closeBadgeModal() {
  document.getElementById("badge-modal").classList.remove("opened");
}

function closeModals() {
  document.getElementById("user-modal").classList.remove("opened");
  document.getElementById("badge-modal").classList.remove("opened");
}

// Zavření klávesou ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModals();
});

// 4. Seřazení členů podle priority role a následně podle levelu
const sortedMembers = [...MEMBERS].sort((a, b) => {
  const prioA = getRoleData(a.role).priority;
  const prioB = getRoleData(b.role).priority;

  if (prioB !== prioA) {
    return prioB - prioA;
  }

  const levelA = a.level ?? 1;
  const levelB = b.level ?? 1;
  return levelB - levelA;
});

// 5. Vykreslení karet členů
const MAX_CARD_BADGES = 9; // Maximální počet slotů v jednom řádku na kartě

usersContainer.innerHTML = sortedMembers.map(member => {
  const lvl = getLevelData(member.level);
  const roleData = getRoleData(member.role);

  // Nejprve vyfiltrujeme jen platné odznaky, které existují v badges.js
  const validBadges = member.badges.filter(key => BADGES[key]);
  let badgesHtml = "";

  if (validBadges.length > MAX_CARD_BADGES) {
    // Vezmeme o 1 odznak méně, aby zbylo místo pro tlačítko "+X"
    const visibleCount = MAX_CARD_BADGES - 1;
    const hiddenCount = validBadges.length - visibleCount;

    const visibleHtml = validBadges.slice(0, visibleCount).map(badgeKey => `
      <div class="user-badge" onclick="openBadgeModal('${badgeKey}', event)">
          <img src="${BADGES[badgeKey].smallIcon}">
      </div>
    `).join("");

    const moreHtml = `
      <div class="user-badge user-badge-more" 
           onclick="openUserModal('${member.id}')" 
           title="Zobrazit všechny odznaky (${validBadges.length})">
          +${hiddenCount}
      </div>
    `;

    badgesHtml = visibleHtml + moreHtml;
  } else {
    // Pokud se vejdou všechny, vykreslíme je normálně
    badgesHtml = validBadges.map(badgeKey => `
      <div class="user-badge" onclick="openBadgeModal('${badgeKey}', event)">
          <img src="${BADGES[badgeKey].smallIcon}">
      </div>
    `).join("");
  }

  return `
    <div class="user-box" id="${member.id}">
        <div class="user">
            <img src="${member.avatar}" class="icon" style="cursor: pointer;" onclick="openUserModal('${member.id}')">
            <div class="user-text">
                <span class="user-name">${member.name}</span>
                <div class="user-role" style="--role-border: ${roleData.borderGradient}; --role-glow: ${roleData.glow};">
                    <span class="role" style="--role-text: ${roleData.textGradient};">${roleData.name}</span>
                </div>
            </div>

            <!-- LEVEL RING VPRAVO NA KARTĚ -->
            <div class="level-ring level-ring-card" 
                 style="--progress: ${lvl.degrees}deg; --ring-color: ${lvl.color}; --track-color: ${lvl.trackColor};"
                 title="Level ${lvl.whole} (${lvl.percent}%)">
                <div class="level-ring-inner">${lvl.whole}</div>
            </div>
        </div>
        <div class="divider"></div>
        <div class="user-badges">
            ${badgesHtml}
        </div>
    </div>
  `;
}).join("");

// Zavírání modalů kliknutím mimo okno
document.addEventListener("click", (e) => {
  const badgeModal = document.getElementById("badge-modal");
  const userModal = document.getElementById("user-modal");

  // Pokud kliknutí mířilo na avatar nebo odznak, modal nezavíráme (otevírá se)
  if (e.target.closest(".icon") || e.target.closest(".user-badge")) {
    return;
  }

  // 1. Pokud je otevřený modal odznaku a kliklo se mimo něj, zavře se jen ten
  if (badgeModal.classList.contains("opened")) {
    if (!badgeModal.contains(e.target)) {
      closeBadgeModal();
    }
    return;
  }

  // 2. Pokud je otevřený jen modal uživatele a kliklo se mimo něj, zavře se
  if (userModal.classList.contains("opened")) {
    if (!userModal.contains(e.target)) {
      closeModals();
    }
  }
});