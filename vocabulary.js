(() => {
  const lessonWords = {
    8: [
      { word: 'überfliegen', type: 'Verb', explanation: 'einen Text schnell lesen', chinese: '快速浏览' },
      { word: 'rechtzeitig', type: 'Adjektiv / Adverb', explanation: 'nicht zu spät', chinese: '及时地' },
      { word: 'Grenzen setzen', type: 'Redewendung', explanation: 'sagen: „Das ist zu viel für mich“', chinese: '设定界限' },
      { word: 'eine Aufgabe ablehnen', type: 'Redewendung', explanation: 'Nein zu einer Aufgabe sagen', chinese: '拒绝任务' },
      { word: 'hilfsbereit', type: 'Adjektiv', explanation: 'gern helfen', chinese: '乐于助人的' },
      { word: 'jemanden enttäuschen', type: 'Redewendung', explanation: 'jemanden traurig oder unzufrieden machen', chinese: '让某人失望' },
      { word: 'die Konsequenz', type: 'Nomen', explanation: 'die Folge', chinese: '后果' },
      { word: 'schwerfallen', type: 'Verb', explanation: 'schwierig sein', chinese: '感到困难' },
      { word: 'unzuverlässig wirken', type: 'Redewendung', explanation: 'andere denken: Man kann sich nicht auf diese Person verlassen', chinese: '显得不可靠' },
      { word: 'bestimmt', type: 'Adjektiv', explanation: 'klar und fest, aber nicht unfreundlich', chinese: '坚定的' },
      { word: 'beachten', type: 'Verb', explanation: 'darauf achten', chinese: '注意' },
      { word: 'zusagen', type: 'Verb', explanation: 'Ja sagen', chinese: '答应' },
      { word: 'Verständnis zeigen', type: 'Redewendung', explanation: 'zeigen: „Ich verstehe deine Situation“', chinese: '表示理解' },
      { word: 'der Kompromiss', type: 'Nomen', explanation: 'eine Lösung für beide Seiten', chinese: '折中方案' },
      { word: 'tauschen', type: 'Verb', explanation: 'A bekommt B, B bekommt A', chinese: '交换' },
      { word: 'verschieben', type: 'Verb', explanation: 'später machen', chinese: '推迟' },
      { word: 'der Auftrag', type: 'Nomen', explanation: 'eine Aufgabe von einer anderen Person', chinese: '任务' },
      { word: 'zusätzlich', type: 'Adjektiv / Adverb', explanation: 'extra, noch dazu', chinese: '额外的' },
      { word: 'bearbeiten', type: 'Verb', explanation: 'eine Aufgabe machen', chinese: '处理' },
      { word: 'erledigen', type: 'Verb', explanation: 'eine Aufgabe fertig machen', chinese: '完成' },
      { word: 'der Vorschlag', type: 'Nomen', explanation: 'eine Idee für eine Lösung', chinese: '建议' },
      { word: 'reagieren auf', type: 'Redewendung', explanation: 'auf etwas antworten', chinese: '回应' },
      { word: 'zuordnen', type: 'Verb', explanation: 'in die richtige Gruppe legen', chinese: '归类' },
      { word: 'Bescheid sagen', type: 'Redewendung', explanation: 'jemanden informieren', chinese: '通知某人' },
    ],
  };

  const state = {
    lesson: 8,
    filter: 'all',
    query: '',
    saved: new Set(),
  };
  const storageKey = 'mein-lernraum-vocabulary';
  const lessonsContainer = document.querySelector('#vocabulary-lessons');
  const searchInput = document.querySelector('#vocabulary-search');
  const filterSelect = document.querySelector('#vocabulary-filter');
  const title = document.querySelector('#vocabulary-title');
  const count = document.querySelector('#vocabulary-count');
  const grid = document.querySelector('#vocabulary-grid');

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    state.saved = new Set(Array.isArray(stored) ? stored : []);
  } catch {
    state.saved = new Set();
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  function wordId(word) {
    return `${state.lesson}:${word.word}`;
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...state.saved]));
    } catch {}
  }

  function renderLessons() {
    lessonsContainer.innerHTML = Array.from({ length: 7 }, (_, index) => index + 8).map((lesson) =>
      `<button class="vocabulary-chip${state.lesson === lesson ? ' is-active' : ''}" type="button" data-lesson="${lesson}" aria-pressed="${state.lesson === lesson}">Lektion ${lesson}</button>`
    ).join('');
  }

  function renderWords() {
    const words = lessonWords[state.lesson] || [];
    const query = state.query.trim().toLowerCase();
    const filtered = words.filter((word) => {
      if (state.filter === 'saved' && !state.saved.has(wordId(word))) return false;
      return !query || `${word.word} ${word.type} ${word.explanation} ${word.chinese}`.toLowerCase().includes(query);
    });
    title.textContent = `Lektion ${state.lesson}`;
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'Wort' : 'Wörter'}`;

    if (!filtered.length) {
      grid.innerHTML = words.length
        ? `<div class="vocabulary-empty"><strong>Keine Wörter gefunden</strong><p>Versuche einen anderen Suchbegriff oder ändere den Filter.</p></div>`
        : `<div class="vocabulary-empty"><strong>Noch keine Wörter in Lektion ${state.lesson}</strong><p>Diese Lektion wird bereitgestellt, sobald ihre Wortliste hinzugefügt wird.</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map((word) => {
      const id = wordId(word);
      const saved = state.saved.has(id);
      return `<article class="word-card">
        <div>
          <span class="word-type">${safeText(word.type)}</span>
          <h3 class="word-german">${safeText(word.word)}</h3>
          <p class="word-explanation">${safeText(word.explanation)}</p>
          <p class="word-chinese">${safeText(word.chinese)}</p>
        </div>
        <div class="word-actions">
          <button class="word-speak" type="button" data-speak="${safeText(word.word)}" aria-label="${safeText(word.word)} vorlesen" title="Vorlesen">▶</button>
          <button class="word-save${saved ? ' is-saved' : ''}" type="button" data-save="${safeText(id)}" aria-label="${saved ? 'Aus Merkliste entfernen' : 'Auf Merkliste setzen'}" aria-pressed="${saved}" title="${saved ? 'Gespeichert' : 'Merken'}">${saved ? '★' : '☆'}</button>
        </div>
      </article>`;
    }).join('');
  }

  lessonsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-lesson]');
    if (!button) return;
    state.lesson = Number(button.dataset.lesson);
    renderLessons();
    renderWords();
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    renderWords();
  });

  filterSelect.addEventListener('change', () => {
    state.filter = filterSelect.value;
    renderWords();
  });

  grid.addEventListener('click', (event) => {
    const speakButton = event.target.closest('[data-speak]');
    const saveButton = event.target.closest('[data-save]');
    if (speakButton && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(speakButton.dataset.speak);
      utterance.lang = 'de-DE';
      utterance.rate = 0.82;
      window.speechSynthesis.speak(utterance);
    }
    if (saveButton) {
      state.saved.has(saveButton.dataset.save)
        ? state.saved.delete(saveButton.dataset.save)
        : state.saved.add(saveButton.dataset.save);
      persist();
      renderWords();
    }
  });

  renderLessons();
  renderWords();
})();
