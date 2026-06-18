const state = {
  selectedCategory: 'Alle',
  searchTerm: '',
  favorites: new Set(
    JSON.parse(localStorage.getItem('tc-favorites') || '[]').map((value) => String(value))
  ),
  readCases: new Set(
    JSON.parse(localStorage.getItem('tc-read-cases') || '[]').map((value) => String(value))
  ),
  currentView: 'home'
};

let editorCaseId = '';
let homeFilterState = {
  category: 'Alle',
  sort: 'newest',
  onlyRead: false
};

const settingsDefaults = {
  appTitle: 'True Crime Archive',
  heroTitle: 'Die vollständige True-Crime-Archive in chronologischer Übersicht.',
  heroButton: 'Zur Timeline',
  searchPlaceholder: 'Fall suchen…',
  aboutText: `True Crime Archive ist ein archiviertes Nachschlagewerk zu bekannten und weniger bekannten Kriminalfällen.
Die Inhalte dienen der Dokumentation und Informationsvermittlung.
Ich Liebe dich meine Emmi Maus und ich habe das nur für dich gemacht und das war nicht einfach hahaha.`
};

const baseCases = expandedCases || cases;
const storedCustomCases = JSON.parse(localStorage.getItem('tc-custom-cases') || '[]');
const allCases = [...baseCases, ...storedCustomCases];

function getStoryPreview(item) {
  const paragraphs = item.story.split('\n\n').filter(Boolean);
  const previewText = paragraphs.slice(0, 2).join(' ').replace(/\s+/g, ' ').trim();
  return previewText || item.summary;
}

function saveFavorites() {
  localStorage.setItem('tc-favorites', JSON.stringify([...state.favorites]));
}

function saveReadCases() {
  localStorage.setItem('tc-read-cases', JSON.stringify([...state.readCases]));
}

function syncFavoriteButtons() {
  document.querySelectorAll('.favorite-btn').forEach((btn) => {
    const id = String(btn.dataset.id);
    const isFavorite = state.favorites.has(id);
    btn.classList.toggle('active', isFavorite);
    btn.setAttribute('aria-pressed', String(isFavorite));
  });
}

function syncReadButtons() {
  document.querySelectorAll('.read-btn').forEach((btn) => {
    const id = String(btn.dataset.id);
    const isRead = state.readCases.has(id);
    btn.classList.toggle('active', isRead);
    btn.setAttribute('aria-pressed', String(isRead));
  });
}

function toggleFavorite(id) {
  const normalizedId = String(id);
  if (state.favorites.has(normalizedId)) {
    state.favorites.delete(normalizedId);
  } else {
    state.favorites.add(normalizedId);
  }
  saveFavorites();
  render();
}

function toggleRead(id) {
  const normalizedId = String(id);
  if (state.readCases.has(normalizedId)) {
    state.readCases.delete(normalizedId);
  } else {
    state.readCases.add(normalizedId);
  }
  saveReadCases();
  render();
}

function getFilteredCases() {
  const query = state.searchTerm.trim().toLowerCase();
  return allCases.filter((item) => {
    const matchesCategory = state.selectedCategory === 'Alle' || item.category === state.selectedCategory;
    const searchableText = `${item.title} ${item.summary} ${item.location} ${item.person} ${item.category}`.toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);
    return matchesCategory && matchesSearch;
  });
}

function getSearchSuggestions() {
  const query = state.searchTerm.trim().toLowerCase();
  const baseItems = allCases.filter((item) => {
    const searchableText = `${item.title} ${item.summary} ${item.location} ${item.person} ${item.category}`.toLowerCase();
    return !query || searchableText.includes(query);
  });

  if (query) {
    return baseItems.slice(0, 8);
  }

  return allCases
    .filter((item) => item.title.toLowerCase().includes('jeffrey') || item.category === 'Serienmörder' || item.category === 'Entführungen')
    .slice(0, 8);
}

function getFavoriteCases() {
  return allCases.filter((item) => state.favorites.has(String(item.id)));
}

function getAppSettings() {
  return JSON.parse(localStorage.getItem('tc-settings') || '{}');
}

function saveAppSettings(settings) {
  localStorage.setItem('tc-settings', JSON.stringify(settings));
}

function applyAppSettings() {
  const settings = { ...settingsDefaults, ...getAppSettings() };
  document.title = settings.appTitle || settingsDefaults.appTitle;
  document.getElementById('archiveCount').textContent = `Archiv · ${allCases.length} Fälle`;
  document.querySelector('.brand h1').textContent = settings.appTitle || settingsDefaults.appTitle;
  document.querySelector('#homeView h2').textContent = settings.heroTitle || settingsDefaults.heroTitle;
  document.querySelector('#homeView .ghost-btn').textContent = settings.heroButton || settingsDefaults.heroButton;
  document.getElementById('searchInput').placeholder = settings.searchPlaceholder || settingsDefaults.searchPlaceholder;
  const aboutCard = document.getElementById('aboutCard');
  if (aboutCard) {
    aboutCard.innerHTML = `
      <h3>Impressum</h3>
      ${settings.aboutText.split('\n').map((line) => `<p>${line}</p>`).join('')}
    `;
  }
}

function openCase(id) {
  const item = allCases.find((entry) => entry.id === id);
  if (!item) return;

  const paragraphs = item.story.split('\n\n').filter(Boolean);

  document.getElementById('modalBody').innerHTML = `
    <div class="modal__inner">
      <span class="modal__eyebrow">${item.category}</span>
      <h3>${item.title}</h3>
      <p class="modal__meta"><strong>Jahr:</strong> ${item.year} · <strong>Ort:</strong> ${item.location} · <strong>Person:</strong> ${item.person}</p>
      <p class="modal__summary">${item.summary}</p>
      ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}
    </div>
  `;
  document.getElementById('caseModal').classList.add('open');
}

function closeModal() {
  document.getElementById('caseModal').classList.remove('open');
}

function renderCategoryTiles() {
  const container = document.getElementById('categoryTiles');
  const categoryTitle = document.getElementById('categoryTitle');
  const uniqueCategories = [...new Set(allCases.map((item) => item.category))];
  const tiles = ['Alle', ...uniqueCategories];
  container.innerHTML = '';
  tiles.forEach((category) => {
    const btn = document.createElement('button');
    btn.className = `category-tile ${state.selectedCategory === category ? 'active' : ''}`;
    const count = category === 'Alle' ? allCases.length : allCases.filter((item) => item.category === category).length;
    btn.innerHTML = `
      <span class="category-tile__title">${category}</span>
      <span class="category-tile__count">${count} Fälle</span>
    `;
    btn.addEventListener('click', () => {
      state.selectedCategory = category;
      state.currentView = 'categories';
      categoryTitle.textContent = category === 'Alle' ? 'Alle Fälle' : category;
      render();
      document.getElementById('categoriesView').scrollIntoView({ behavior: 'smooth' });
    });
    container.appendChild(btn);
  });
  if (categoryTitle) {
    categoryTitle.textContent = state.selectedCategory === 'Alle' ? 'Alle Fälle' : state.selectedCategory;
  }
}

function renderCaseCard(item) {
  const preview = getStoryPreview(item);
  const itemId = String(item.id);
  const isFavorite = state.favorites.has(itemId);
  const isRead = state.readCases.has(itemId);
  const card = document.createElement('article');
  card.className = 'case-card';
  card.innerHTML = `
    <div class="case-card__image">
      <span>${item.category}</span>
    </div>
    <div class="case-card__body">
      <h4>${item.title}</h4>
      <p class="case-card__preview" data-preview="${item.id}">${preview}</p>
      <button class="case-card__toggle" data-toggle="${item.id}">Mehr lesen</button>
      <div class="case-card__meta">
        <span>${item.year}</span>
        <div class="case-card__actions">
          <button class="read-btn ${isRead ? 'active' : ''}" data-id="${itemId}" aria-label="Als gelesen markieren" aria-pressed="${isRead}">Gelesen</button>
          <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${itemId}" aria-label="Favorit setzen" aria-pressed="${isFavorite}">♥</button>
        </div>
      </div>
    </div>
  `;

  const previewEl = card.querySelector('.case-card__preview');
  const toggleBtn = card.querySelector('.case-card__toggle');
  const favoriteBtn = card.querySelector('.favorite-btn');
  const readBtn = card.querySelector('.read-btn');

  const updateToggle = () => {
    const isExpanded = previewEl.dataset.expanded === 'true';
    previewEl.classList.toggle('expanded', isExpanded);
    previewEl.textContent = isExpanded ? item.story.replace(/\n\n/g, ' ') : preview;
    toggleBtn.textContent = isExpanded ? 'Weniger' : 'Mehr lesen';
  };

  toggleBtn.addEventListener('click', () => {
    previewEl.dataset.expanded = previewEl.dataset.expanded === 'true' ? 'false' : 'true';
    updateToggle();
  });

  favoriteBtn.addEventListener('click', () => {
    toggleFavorite(itemId);
  });

  readBtn.addEventListener('click', () => {
    toggleRead(itemId);
  });

  card.querySelector('.case-card__image').addEventListener('click', () => openCase(item.id));
  card.querySelector('h4').addEventListener('click', () => openCase(item.id));
  return card;
}

function renderHome() {
  const homeCategoryFilter = document.getElementById('homeCategoryFilter');
  const homeSortFilter = document.getElementById('homeSortFilter');
  const homeReadToggle = document.getElementById('homeReadToggle');

  const filtered = [...allCases]
    .filter((item) => {
      const matchesCategory = homeFilterState.category === 'Alle' || item.category === homeFilterState.category;
      const matchesRead = !homeFilterState.onlyRead || state.readCases.has(String(item.id));
      return matchesCategory && matchesRead;
    })
    .sort((a, b) => {
      if (homeFilterState.sort === 'oldest') {
        return Number(a.year) - Number(b.year) || Number(a.id) - Number(b.id);
      }
      return Number(b.year) - Number(a.year) || Number(b.id) - Number(a.id);
    })
    .slice(0, 6);

  const container = document.getElementById('latestCases');
  container.innerHTML = '';
  filtered.forEach((item) => container.appendChild(renderCaseCard(item)));

  if (homeCategoryFilter) {
    const uniqueCategories = ['Alle', ...new Set(allCases.map((item) => item.category))];
    const current = homeFilterState.category;
    homeCategoryFilter.innerHTML = uniqueCategories.map((category) => `<option value="${category}" ${current === category ? 'selected' : ''}>${category}</option>`).join('');
  }

  if (homeSortFilter) {
    homeSortFilter.value = homeFilterState.sort;
  }
  if (homeReadToggle) {
    homeReadToggle.classList.toggle('active', homeFilterState.onlyRead);
    homeReadToggle.textContent = homeFilterState.onlyRead ? 'Nur Gelesene (aktiv)' : 'Nur Gelesene';
  }
}

function renderCategories() {
  const filtered = getFilteredCases();
  const container = document.getElementById('categoryCases');
  container.innerHTML = '';
  filtered.forEach((item) => container.appendChild(renderCaseCard(item)));
}

function renderFavorites() {
  const favorites = getFavoriteCases();
  const container = document.getElementById('favoritesCases');
  container.innerHTML = '';
  if (!favorites.length) {
    container.innerHTML = '<p>Keine Favoriten gespeichert.</p>';
    return;
  }
  favorites.forEach((item) => container.appendChild(renderCaseCard(item)));
}

function renderSearch() {
  const query = state.searchTerm.trim();
  const filtered = getFilteredCases();
  const count = document.getElementById('searchCount');
  const container = document.getElementById('searchResults');
  const suggestionContainer = document.getElementById('searchSuggestions');

  count.textContent = `${filtered.length} Treffer`;
  container.innerHTML = '';
  filtered.forEach((item) => container.appendChild(renderCaseCard(item)));

  const suggestions = getSearchSuggestions();
  suggestionContainer.innerHTML = '';
  suggestions.forEach((item) => {
    const button = document.createElement('button');
    button.className = 'search-suggestion';
    button.textContent = item.title;
    button.addEventListener('click', () => {
      state.searchTerm = item.title;
      state.currentView = 'search';
      render();
    });
    suggestionContainer.appendChild(button);
  });
}

function renderTimeline() {
  const container = document.getElementById('timelineContent');
  const grouped = allCases.reduce((acc, item) => {
    if (!acc[item.year]) acc[item.year] = [];
    acc[item.year].push(item);
    return acc;
  }, {});

  const years = Object.keys(grouped).sort((a, b) => Number(a) - Number(b));
  container.innerHTML = '';

  years.forEach((year) => {
    const section = document.createElement('div');
    section.className = 'timeline-year';
    section.innerHTML = `
      <div class="timeline-year__label">${year}</div>
      <div class="timeline-year__cards"></div>
    `;
    const cards = section.querySelector('.timeline-year__cards');
    grouped[year].forEach((item) => {
      cards.appendChild(renderCaseCard(item));
    });
    container.appendChild(section);
  });
}

function setView(view) {
  state.currentView = view;
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
  document.querySelectorAll('.view-section').forEach((section) => {
    section.classList.toggle('active', section.id === `${view}View`);
  });
}

function render() {
  renderCategoryTiles();
  renderHome();
  renderCategories();
  renderFavorites();
  renderSearch();
  renderTimeline();
  syncFavoriteButtons();
  syncReadButtons();
  updateEditorSelect();
  applyAppSettings();
  setView(state.currentView);
}

function updateEditorSelect() {
  const select = document.getElementById('editorCaseSelect');
  if (!select) return;
  const customCases = JSON.parse(localStorage.getItem('tc-custom-cases') || '[]');
  const allEditable = customCases.filter((item) => item && item.id);
  const currentValue = editorCaseId || '';
  select.innerHTML = '<option value="">Eigene Fälle auswählen…</option>' +
    allEditable.map((item) => `<option value="${item.id}" ${currentValue === item.id ? 'selected' : ''}>${item.title}</option>`).join('');
}

function resetEditorForm() {
  document.getElementById('editorForm').reset();
  editorCaseId = '';
}

function getEditableCases() {
  return JSON.parse(localStorage.getItem('tc-custom-cases') || '[]');
}

function persistEditableCases(cases) {
  localStorage.setItem('tc-custom-cases', JSON.stringify(cases));
}

function loadCaseIntoEditor(caseId) {
  const customCases = getEditableCases();
  const found = customCases.find((item) => String(item.id) === String(caseId));
  if (!found) return;
  editorCaseId = String(found.id);
  const form = document.getElementById('editorForm');
  form.title.value = found.title || '';
  form.category.value = found.category || '';
  form.year.value = found.year || '';
  form.location.value = found.location || '';
  form.person.value = found.person || '';
  form.summary.value = found.summary || '';
  form.story.value = found.story || '';
  updateEditorSelect();
}

function init() {
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      if (view === 'about') {
        setView('about');
      } else {
        setView(view);
      }
    });
  });

  const editorForm = document.getElementById('editorForm');
  const editorCaseSelect = document.getElementById('editorCaseSelect');
  const editorAppTitle = document.getElementById('editorAppTitle');
  const editorHeroTitle = document.getElementById('editorHeroTitle');
  const editorHeroButton = document.getElementById('editorHeroButton');
  const editorSearchPlaceholder = document.getElementById('editorSearchPlaceholder');
  const editorAboutText = document.getElementById('editorAboutText');

  const settings = { ...settingsDefaults, ...getAppSettings() };
  editorAppTitle.value = settings.appTitle || '';
  editorHeroTitle.value = settings.heroTitle || '';
  editorHeroButton.value = settings.heroButton || '';
  editorSearchPlaceholder.value = settings.searchPlaceholder || '';
  editorAboutText.value = settings.aboutText || '';

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.searchTerm = e.target.value;
    state.currentView = 'search';
    render();
  });

  document.getElementById('moreBtn').addEventListener('click', () => {
    document.getElementById('menuPanel').classList.toggle('open');
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
  });

  document.getElementById('homeCategoryFilter').addEventListener('change', (e) => {
    homeFilterState.category = e.target.value;
    render();
  });

  document.getElementById('homeSortFilter').addEventListener('change', (e) => {
    homeFilterState.sort = e.target.value;
    render();
  });

  document.getElementById('homeReadToggle').addEventListener('click', () => {
    homeFilterState.onlyRead = !homeFilterState.onlyRead;
    render();
  });

  document.getElementById('homeResetFilters').addEventListener('click', () => {
    homeFilterState = { category: 'Alle', sort: 'newest', onlyRead: false };
    render();
  });

  document.getElementById('editorBtn').addEventListener('click', () => {
    document.getElementById('codeModal').classList.add('open');
  });

  const unlockEditor = () => {
    const enteredCode = document.getElementById('editorCodeInput').value.trim();
    if (enteredCode === '22022026') {
      document.getElementById('codeModal').classList.remove('open');
      document.getElementById('editorModal').classList.add('open');
      document.getElementById('editorCodeInput').value = '';
    } else {
      alert('Falscher Code');
    }
  };

  document.getElementById('unlockEditorBtn').addEventListener('click', unlockEditor);
  document.getElementById('editorCodeInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      unlockEditor();
    }
  });
  document.querySelectorAll('[data-editor-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.editorTab;
      document.querySelectorAll('[data-editor-tab]').forEach((item) => item.classList.toggle('active', item === tab));
      document.querySelectorAll('[data-editor-panel]').forEach((panel) => {
        panel.hidden = panel.dataset.editorPanel !== target;
      });
    });
  });

  document.getElementById('editorAddCategoryBtnInline').addEventListener('click', () => {
    document.querySelector('[data-editor-tab="settings"]').click();
    document.querySelector('[data-editor-panel="category"]').hidden = false;
  });
  editorCaseSelect.addEventListener('change', (e) => {
    const value = e.target.value;
    if (value) {
      loadCaseIntoEditor(value);
    }
  });

  document.getElementById('editorLoadBtn').addEventListener('click', () => {
    const selectedId = editorCaseSelect.value;
    if (selectedId) {
      loadCaseIntoEditor(selectedId);
    }
  });

  document.getElementById('editorSaveSettingsBtn').addEventListener('click', () => {
    const nextSettings = {
      appTitle: editorAppTitle.value.trim() || settingsDefaults.appTitle,
      heroTitle: editorHeroTitle.value.trim() || settingsDefaults.heroTitle,
      heroButton: editorHeroButton.value.trim() || settingsDefaults.heroButton,
      searchPlaceholder: editorSearchPlaceholder.value.trim() || settingsDefaults.searchPlaceholder,
      aboutText: editorAboutText.value.trim() || settingsDefaults.aboutText
    };
    saveAppSettings(nextSettings);
    applyAppSettings();
    alert('Einstellungen gespeichert.');
  });

  document.getElementById('editorResetSettingsBtn').addEventListener('click', () => {
    if (!confirm('Einstellungen wirklich zurücksetzen?')) return;
    localStorage.removeItem('tc-settings');
    const reset = { ...settingsDefaults };
    editorAppTitle.value = reset.appTitle;
    editorHeroTitle.value = reset.heroTitle;
    editorHeroButton.value = reset.heroButton;
    editorSearchPlaceholder.value = reset.searchPlaceholder;
    editorAboutText.value = reset.aboutText;
    applyAppSettings();
  });

  document.getElementById('editorAddCategoryBtn').addEventListener('click', () => {
    const category = document.getElementById('editorCategoryInput').value.trim();
    if (!category) return;
    if (!categories.includes(category)) {
      categories.push(category);
      localStorage.setItem('tc-categories', JSON.stringify(categories));
      document.getElementById('editorCategoryInput').value = '';
      render();
    }
  });

  document.getElementById('editorDeleteBtn').addEventListener('click', () => {
    const selectedId = editorCaseSelect.value;
    if (!selectedId) {
      alert('Bitte wähle zuerst einen Fall aus.');
      return;
    }
    if (!confirm('Diesen Fall wirklich löschen?')) return;
    const customCases = getEditableCases().filter((item) => String(item.id) !== String(selectedId));
    persistEditableCases(customCases);
    const idToDelete = String(selectedId);
    const index = allCases.findIndex((item) => String(item.id) === idToDelete);
    if (index !== -1) {
      allCases.splice(index, 1);
    }
    resetEditorForm();
    render();
  });

  document.getElementById('editorExportBtn').addEventListener('click', () => {
    const data = JSON.stringify(getEditableCases(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'true-crime-custom-cases.json';
    anchor.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('editorImportBtn').addEventListener('click', () => {
    document.getElementById('editorImportInput').click();
  });

  document.getElementById('editorImportInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!Array.isArray(imported)) {
          throw new Error('Ungültiges Format');
        }
        const merged = [...getEditableCases(), ...imported.filter((item) => item && item.title && item.story)];
        persistEditableCases(merged);
        imported.forEach((item) => {
          if (item && item.title && item.story) {
            allCases.unshift({
              ...item,
              id: item.id || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
            });
          }
        });
        e.target.value = '';
        render();
      } catch (error) {
        alert('Import fehlgeschlagen: ' + error.message);
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('editorResetBtn').addEventListener('click', () => {
    if (!confirm('Alle eigenen Fälle wirklich löschen?')) return;
    localStorage.removeItem('tc-custom-cases');
    const customIds = new Set(getEditableCases().map((item) => String(item.id)));
    for (let i = allCases.length - 1; i >= 0; i -= 1) {
      if (customIds.has(String(allCases[i].id))) {
        allCases.splice(i, 1);
      }
    }
    resetEditorForm();
    render();
  });

  editorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const title = formData.get('title')?.trim();
    const category = formData.get('category')?.trim();
    const year = Number(formData.get('year'));
    const location = formData.get('location')?.trim();
    const person = formData.get('person')?.trim();
    const summary = formData.get('summary')?.trim();
    const story = formData.get('story')?.trim();

    if (!title || !category || !year || !location || !person || !summary || !story) {
      alert('Bitte alle Felder ausfüllen.');
      return;
    }

    const updatedCase = {
      id: editorCaseId || `custom-${Date.now()}`,
      title,
      category,
      year,
      location,
      person,
      summary,
      story
    };

    const customCases = getEditableCases();
    const existingIndex = customCases.findIndex((item) => String(item.id) === String(updatedCase.id));
    if (existingIndex !== -1) {
      customCases[existingIndex] = updatedCase;
    } else {
      customCases.unshift(updatedCase);
    }
    persistEditableCases(customCases);

    const allIndex = allCases.findIndex((item) => String(item.id) === String(updatedCase.id));
    if (allIndex !== -1) {
      allCases[allIndex] = updatedCase;
    } else {
      allCases.unshift(updatedCase);
    }

    editorCaseId = String(updatedCase.id);
    e.target.reset();
    updateEditorSelect();
    state.selectedCategory = 'Alle';
    state.currentView = 'home';
    document.getElementById('editorModal').classList.remove('open');
    render();
  });

  document.getElementById('closeCodeModal').addEventListener('click', () => {
    document.getElementById('codeModal').classList.remove('open');
  });

  document.getElementById('closeEditorModal').addEventListener('click', () => {
    document.getElementById('editorModal').classList.remove('open');
  });

  document.getElementById('closeModal').addEventListener('click', closeModal);
  document.getElementById('caseModal').addEventListener('click', (e) => {
    if (e.target.id === 'caseModal') closeModal();
  });

  document.getElementById('codeModal').addEventListener('click', (e) => {
    if (e.target.id === 'codeModal') {
      document.getElementById('codeModal').classList.remove('open');
    }
  });

  document.getElementById('editorModal').addEventListener('click', (e) => {
    if (e.target.id === 'editorModal') {
      document.getElementById('editorModal').classList.remove('open');
    }
  });

  render();
}

init();
