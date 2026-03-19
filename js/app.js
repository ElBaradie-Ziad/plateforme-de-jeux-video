// ─── NexusPlay — Shared App Logic ────────────────────────────────────────────

/* ── Toast notifications ─────────────────────────────────────────────────── */
function showToast(message, type = 'default', duration = 3000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ── Modal helpers ────────────────────────────────────────────────────────── */
function openModal(html) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `<div class="modal">${html}</div>`;
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.remove();
  });
  document.body.appendChild(overlay);
  return overlay;
}
function closeModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (overlay) overlay.remove();
}

/* ── Stars rendering ──────────────────────────────────────────────────────── */
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

/* ── Badge class mapping ──────────────────────────────────────────────────── */
function badgeClass(badge) {
  if (!badge) return '';
  const map = {
    'Bestseller': '',
    'Hot': 'hot',
    'New': 'new',
    'Top Rated': 'top',
  };
  if (badge.startsWith('Sale')) return 'sale';
  return map[badge] || '';
}

/* ── Game cover HTML ──────────────────────────────────────────────────────── */
function gameCardHTML(game, mode = 'store') {
  const icons = { 'Action':'⚔️','RPG':'🧙','Racing':'🏎️','Strategy':'🏰','Survival':'🔦','Horror':'👻','Shooter':'🔫','Arcade':'🕹️','Simulation':'⚙️','Adventure':'🗺️' };
  const icon = icons[game.genre[0]] || '🎮';
  const priceHTML = mode === 'store'
    ? (game.salePrice
        ? `<span class="old-price">€${game.price.toFixed(2)}</span>€${game.salePrice.toFixed(2)}`
        : `€${game.price.toFixed(2)}`)
    : `${game.playtime}h joué`;

  return `
    <div class="game-card" onclick="openGameDetail(${game.id})" data-id="${game.id}">
      <div class="game-cover" style="background:${game.cover}">
        <div class="game-cover-inner">
          <div class="game-cover-icon">${icon}</div>
          <div class="game-cover-title">${game.title}</div>
        </div>
        ${game.badge ? `<span class="game-badge ${badgeClass(game.badge)}">${game.badge}</span>` : ''}
      </div>
      <div class="game-info">
        <div class="game-title">${game.title}</div>
        <div class="game-meta">
          <span class="${mode === 'store' ? 'game-genre' : 'game-playtime'}">${game.genre.join(' · ')}</span>
          <span class="${mode === 'store' ? 'game-price' : 'game-rating'}">${priceHTML}</span>
        </div>
        ${mode === 'store' ? `<div style="margin-top:4px"><span class="stars">${renderStars(game.rating)}</span> <span class="text-xs text-muted">${game.rating}</span></div>` : ''}
      </div>
    </div>`;
}

/* ── Game detail modal ────────────────────────────────────────────────────── */
function openGameDetail(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;
  const icons = { 'Action':'⚔️','RPG':'🧙','Racing':'🏎️','Strategy':'🏰','Survival':'🔦','Horror':'👻','Shooter':'🔫','Arcade':'🕹️','Simulation':'⚙️','Adventure':'🗺️' };
  const icon = icons[game.genre[0]] || '🎮';
  const html = `
    <div class="modal-header">
      <div style="width:70px;height:90px;border-radius:8px;background:${game.cover};display:flex;align-items:center;justify-content:center;font-size:2rem;flex-shrink:0">${icon}</div>
      <div style="flex:1">
        <h3>${game.title}</h3>
        <div style="margin:6px 0;display:flex;gap:6px;flex-wrap:wrap">
          ${game.genre.map(g => `<span class="tag tag-genre">${g}</span>`).join('')}
        </div>
        <div class="flex gap-8 items-center">
          <span class="stars">${renderStars(game.rating)}</span>
          <span class="text-sm text-muted">${game.rating}/5</span>
        </div>
      </div>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.6;margin-bottom:16px">${game.description}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px;font-size:0.82rem">
      <div><span class="text-muted">Développeur</span><br><span class="font-600">${game.developer}</span></div>
      <div><span class="text-muted">Année</span><br><span class="font-600">${game.releaseYear}</span></div>
      <div><span class="text-muted">Taille</span><br><span class="font-600">${game.size}</span></div>
      <div><span class="text-muted">Genres</span><br><span class="font-600">${game.genre.join(', ')}</span></div>
    </div>
    ${game.owned
      ? `<div style="display:flex;gap:10px">
           <button class="btn btn-primary" onclick="showToast('Lancement de ${game.title}...','default');closeModal()">▶ Jouer</button>
           <button class="btn btn-secondary" onclick="showToast('${game.title} dans les favoris ♥','success');closeModal()">♥ Favoris</button>
         </div>`
      : `<div style="display:flex;gap:10px;align-items:center">
           <span style="font-family:'Rajdhani',sans-serif;font-size:1.6rem;font-weight:700;color:var(--green)">
             ${game.salePrice ? `<s style="color:var(--text-muted);font-size:1rem">€${game.price.toFixed(2)}</s> €${game.salePrice.toFixed(2)}` : `€${game.price.toFixed(2)}`}
           </span>
           <button class="btn btn-primary" onclick="purchaseGame(${game.id})">🛒 Acheter</button>
           <button class="btn btn-secondary" onclick="showToast('Ajouté à la liste de souhaits','success');closeModal()">♡ Souhaits</button>
         </div>`}`;
  openModal(html);
}

function purchaseGame(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;
  closeModal();
  // Simulate purchase modal
  const html = `
    <div class="modal-header">
      <h3>💳 Finaliser l'achat</h3>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <p class="text-secondary mb-16">Vous achetez : <strong>${game.title}</strong></p>
    <div class="form-group">
      <label class="form-label">Numéro de carte</label>
      <input class="form-input" placeholder="**** **** **** ****" maxlength="19">
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="form-group">
        <label class="form-label">Expiration</label>
        <input class="form-input" placeholder="MM/AA">
      </div>
      <div class="form-group">
        <label class="form-label">CVV</label>
        <input class="form-input" placeholder="***" type="password" maxlength="3">
      </div>
    </div>
    <div class="divider"></div>
    <div style="display:flex;justify-content:space-between;margin-bottom:16px;font-size:0.9rem">
      <span class="text-secondary">${game.title}</span>
      <span class="font-600 text-green">€${(game.salePrice || game.price).toFixed(2)}</span>
    </div>
    <button class="btn btn-primary btn-full btn-lg" onclick="completePurchase('${game.title}')">✔ Confirmer le paiement</button>`;
  openModal(html);
}

function completePurchase(title) {
  closeModal();
  showToast(`✅ Achat de "${title}" confirmé !`, 'success', 4000);
}

/* ── Active nav item ──────────────────────────────────────────────────────── */
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'home.html';
  document.querySelectorAll('.nav-item[data-page]').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });
}

document.addEventListener('DOMContentLoaded', setActiveNav);
