const themes = ['light', 'dark'];
const PAGE_SIZE = 9; // How many articles per batch
const CATEGORIES = ["All","Geopolitics","Technology","Sports","Entertainment","Business","Health","Environment"];

let articles = [];
let filtered = [];
let page = 1; // Tracks batches shown for current filter/search
let activeCategory = "All";
let searchTerm = "";
let bookmarks = {};
let NEWS_MAP = {};

function el(id){ return document.getElementById(id); }
function fmtDate(iso) { if (!iso) return "N/A"; try { return new Date(iso).toLocaleString(); } catch { return iso; } }
function escapeHtml(s){ if(!s) return ""; return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c])); }
function toggleLoadMore(show) { el('loadMoreBtn').hidden = !show; }
function showNoResults(show) { el('noResults').hidden = !show; }
function showLoader(show) {
  const loader = el('loader');
  const cards = el('cardsContainer');
  if (show) {
    loader.hidden = false;
    loader.style.opacity = '1';
    cards.hidden = true;
  } else {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.hidden = true;
      cards.hidden = false;
    }, 400);
  }
}

// THEME
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('ns_theme', theme);
  updateToggleIcon(theme);
}
function updateToggleIcon(theme) {
  const btn = el('themeToggleBtn');
  if (!btn) return;
  btn.querySelector('.icon-sun').style.display = theme === 'light' ? 'block' : 'none';
  btn.querySelector('.icon-moon').style.display = theme === 'dark' ? 'block' : 'none';
}

// FETCH with smooth ~8 seconds progress
async function fetchArticles() {
  showLoader(true);
  el('progressText').textContent = '0%';
  let progress = 0;
  const totalDuration = 8000; // 8 seconds minimum
  const startTime = Date.now();

  const updateProgress = () => {
    const elapsed = Date.now() - startTime;
    progress = Math.min(100, Math.floor((elapsed / totalDuration) * 100));
    el('progressText').textContent = progress + '%';
    if(progress < 100) {
      requestAnimationFrame(updateProgress);
    }
  };
  updateProgress();

  try {
    const apiUrl = "https://6dm7aalyml.execute-api.eu-north-1.amazonaws.com/prod/articles";
    const res = await fetch(apiUrl);
    if(!res.ok) throw new Error('HTTP '+res.status);
    const json = await res.json();
    const raw = json.articles || json || [];
    articles = raw.map((a,i) => {
      const id = a.id || a.article_id || `a-${i}`;
      const normalized = {
        article_id: id,
        title: a.title || '(no title)',
        description: a.description || '',
        content: a.content || '',
        source: a.source || `Source ${i%5+1}`,
        category: a.category || 'General',
        url: a.url || '',
        image: a.imageUrl || `https://placehold.co/1200x600/4f46e5/ffffff?text=${encodeURIComponent(a.category||'FEATURED')}`,
        publishedAt: a.publishedAt || ''
      };
      NEWS_MAP[id] = normalized;
      return normalized;
    });
    applyFilters();

    const elapsed = Date.now() - startTime;
    const delay = elapsed < totalDuration ? totalDuration - elapsed : 0;

    setTimeout(() => {
      showLoader(false);
      renderCards(true);
    }, delay);
  } catch(err) {
    showLoader(false);
    el('cardsContainer').innerHTML = `<div style="padding:20px; color:#B91C1C;">Error loading news. Try refreshing.</div>`;
  }
}

// Filter by category/search and reset paging whenever filter/search changes
function applyFilters() {
  filtered = articles.filter(a => {
    if(activeCategory !== "All" && a.category.toLowerCase() !== activeCategory.toLowerCase()) return false;
    if(searchTerm) {
      const q = searchTerm.toLowerCase();
      return (a.title && a.title.toLowerCase().includes(q)) ||
             (a.description && a.description.toLowerCase().includes(q)) ||
             (a.source && a.source.toLowerCase().includes(q));
    }
    return true;
  });
  page = 1; // Always reset batch/page when filter/search changes
}

// Category buttons and selection
function renderCategories() {
  const container = document.querySelector('.categories');
  container.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.textContent = cat;
    btn.className = cat === activeCategory ? 'active' : '';
    btn.addEventListener('click', () => {
      if(activeCategory !== cat) {
        activeCategory = cat;
        applyFilters();
        renderCards(true);
        renderCategories();
      }
    });
    container.appendChild(btn);
  });
}

// Show articles by accumulated batch (scrollable)
function renderCards(scrollTop = false) {
  // No filter or paging change here!
  const container = el('cardsContainer');
  container.innerHTML = '';
  if(filtered.length === 0) {
    showNoResults(true);
    toggleLoadMore(false);
    return;
  }
  showNoResults(false);

  // Accumulate all batches so far (e.g. 18 items if page=2)
  const endIndex = page * PAGE_SIZE;
  const showItems = filtered.slice(0, endIndex);

  showItems.forEach(a => {
    const card = document.createElement('article');
    card.className = 'card';
    card.tabIndex = 0;
    card.innerHTML = `
      <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/400x200/4f46e5/ffffff?text=IMAGE+MISSING'">
      <div class="card-body">
        <div style="display:flex; justify-content:space-between; align-items:center">
          <div class="cat">${escapeHtml(a.category)}</div>
          <div style="font-size:12px; color:var(--muted-light)">${escapeHtml(a.source)}</div>
        </div>
        <div class="title">${escapeHtml(a.title)}</div>
        <div class="desc">${escapeHtml(a.description)}</div>
        <div class="meta">
          <div>${fmtDate(a.publishedAt)}</div>
          <div class="actions">
            <button class="bookmark-btn">${bookmarks[a.article_id] ? 'Saved' : 'Bookmark'}</button>
          </div>
        </div>
      </div>
    `;
    card.querySelector('.title').addEventListener('click', () => openModal(a.article_id));
    card.querySelector('.bookmark-btn').addEventListener('click', e => {
      e.stopPropagation();
      toggleBookmark(a.article_id);
    });
    container.appendChild(card);
  });

  // If more articles remain, show load more
  toggleLoadMore(filtered.length > endIndex);
  if(scrollTop) window.scrollTo({top:0, behavior:'smooth'});
}

// Bookmarks logic
function loadBookmarks() {
  try {
    bookmarks = JSON.parse(localStorage.getItem('ns_bookmarks')) || {};
  } catch(e) {
    bookmarks = {};
  }
}
function saveBookmarks() {
  localStorage.setItem('ns_bookmarks', JSON.stringify(bookmarks));
  renderCards();
}
function toggleBookmark(id) {
  if(bookmarks[id]) {
    delete bookmarks[id];
  } else {
    bookmarks[id] = NEWS_MAP[id];
  }
  saveBookmarks();
}

// Search logic
function onSearchInput() {
  searchTerm = el('searchInput').value.trim();
  applyFilters();
  renderCards(true);
}

// Modal dialog logic (no modal shown unless open)
function openModal(id) {
  const a = NEWS_MAP[id];
  if(!a) return;
  el('modalTitle').textContent = a.title;
  el('modalContent').innerHTML = `
    <div style="color: var(--muted-light); margin-bottom:12px;">${escapeHtml(a.category)} • ${fmtDate(a.publishedAt)} • ${escapeHtml(a.source)}</div>
    <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" style="width:100%;max-height:300px;object-fit:cover;border-radius:12px; margin-bottom:15px;" onerror="this.onerror=null;this.src='https://placehold.co/800x400/4f46e5/ffffff?text=IMAGE+MISSING'"/>
    <p>${escapeHtml(a.description)}</p>
    <p>${escapeHtml(a.content)}</p>
    ${a.url ? `<p><a href="${a.url}" target="_blank" rel="noopener" style="color: var(--accent-light); font-weight: 600;">Read full article →</a></p>` : ''}
  `;
  el('modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  el('modal').hidden = true;
  document.body.style.overflow = '';
}

// Init all
document.addEventListener('DOMContentLoaded', () => {
  loadBookmarks();

  // Theme Logic
  let savedTheme = localStorage.getItem('ns_theme') || 'light';
  if(!themes.includes(savedTheme)) savedTheme = 'light';
  applyTheme(savedTheme);

  el('themeToggleBtn').addEventListener('click', () => {
    const currentIndex = themes.indexOf(localStorage.getItem('ns_theme') || 'light');
    const nextIndex = (currentIndex + 1) % themes.length;
    applyTheme(themes[nextIndex]);
  });

  // Load initial news
  fetchArticles();
  renderCategories();

  el('searchInput').addEventListener('input', onSearchInput);

  // Loads more news from current filter/search
  el('loadMoreBtn').addEventListener('click', () => {
    page++;
    renderCards();
  });

  el('refreshBtn').addEventListener('click', () => {
    fetchArticles();
  });

  el('modalCloseBtn').addEventListener('click', closeModal);
  el('modal').addEventListener('click', e => {
    if (e.target === el('modal')) closeModal();
  });
});
