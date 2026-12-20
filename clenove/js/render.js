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
      <span class="badge-desc" id="m-user-bio" style="padding: 0 20px; margin-top: 10px;"></span>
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
  
  const roleBox = document.getElementById("m-user-role-box");
  const roleText = document.getElementById("m-user-role");
  roleBox.className = `user-role ${member.roleClass}-box`;
  roleText.className = `role ${member.roleClass}`;
  roleText.textContent = member.role;

  document.getElementById("m-user-bio").textContent = member.bio || "Tento člen zatím nemá vyplněné bio.";
  document.getElementById("m-user-meta").innerHTML = member.joined ? `Členem od: ${member.joined}` : "";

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

// 4. Vykreslení karet členů (bez += uvnitř cyklu, což je mnohem rychlejší)
usersContainer.innerHTML = MEMBERS.map(member => {
  const badgesHtml = member.badges.map(badgeKey => {
    const badge = BADGES[badgeKey];
    if (!badge) return "";
    return `
      <div class="user-badge" onclick="openBadgeModal('${badgeKey}', event)">
          <img src="${badge.smallIcon}">
      </div>
    `;
  }).join("");

  return `
    <div class="user-box" id="${member.id}">
        <div class="user">
            <img src="${member.avatar}" class="icon" style="cursor: pointer;" onclick="openUserModal('${member.id}')">
            <div class="user-text">
                <span class="user-name">${member.name}</span>
                <div class="user-role ${member.roleClass}-box"><span class="role ${member.roleClass}">${member.role}</span></div>
            </div>
        </div>
        <div class="divider"></div>
        <div class="user-badges">
            ${badgesHtml}
        </div>
    </div>
  `;
}).join("");
