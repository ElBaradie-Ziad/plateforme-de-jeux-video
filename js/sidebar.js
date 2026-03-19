// ─── Shared Sidebar Builder ────────────────────────────────────────────────

(function buildSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  const page = window.location.pathname.split('/').pop() || 'home.html';

  sidebar.innerHTML = `
    <div class="sidebar-logo">
      <div class="logo-icon">🎮</div>
      <div class="logo-text">NexusPlay</div>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-label">Navigation</div>
      <a class="nav-item" data-page="home.html" href="home.html">
        <span class="nav-icon">🏠</span> Accueil
      </a>
      <a class="nav-item" data-page="library.html" href="library.html">
        <span class="nav-icon">📚</span> Bibliothèque
      </a>
      <a class="nav-item" data-page="store.html" href="store.html">
        <span class="nav-icon">🛒</span> Store
        <span class="nav-badge">Soldes</span>
      </a>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-label">Communauté</div>
      <a class="nav-item" data-page="social.html" href="social.html">
        <span class="nav-icon">👥</span> Social
      </a>
      <a class="nav-item" data-page="achievements.html" href="achievements.html">
        <span class="nav-icon">🏆</span> Succès
      </a>
    </div>

    <div class="sidebar-section">
      <div class="sidebar-section-label">Amis en ligne</div>
      ${FRIENDS.filter(f => f.status !== 'offline').slice(0, 4).map(f => `
        <div class="nav-item" onclick="showToast('Profil de ${f.username}','default')" style="cursor:pointer">
          <div class="avatar avatar-sm" style="background:${f.avatar}22;color:${f.avatar};font-size:0.7rem;border:1.5px solid ${f.avatar}44">${f.username.slice(0,2).toUpperCase()}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:0.82rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.username}</div>
            <div style="font-size:0.68rem;color:var(--text-muted)">${f.currentGame || 'En ligne'}</div>
          </div>
          <span class="status-dot ${f.status}"></span>
        </div>`).join('')}
    </div>

    <div class="sidebar-user" onclick="showToast('Profil ouvert','default')">
      <div class="avatar-sm avatar" style="background:var(--accent)22;color:var(--accent-light);font-weight:700;font-size:0.75rem">NP</div>
      <div class="user-info">
        <div class="user-name">NexusPlayer</div>
        <div class="user-rank">⭐ Silver III</div>
      </div>
      <span style="color:var(--text-muted);font-size:0.9rem">⋯</span>
    </div>
  `;

  // Highlight current page
  sidebar.querySelectorAll('.nav-item[data-page]').forEach(item => {
    if (item.dataset.page === page) item.classList.add('active');
  });
})();
