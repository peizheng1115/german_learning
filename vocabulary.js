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
      { word: 'lang → länger', type: 'Komparativ', explanation: 'eine größere Dauer oder Länge', chinese: '更长' },
      { word: 'schlecht → schlechter', type: 'Komparativ', explanation: 'von geringerer Qualität oder schlechterem Zustand', chinese: '更差' },
      { word: 'wichtig → wichtiger', type: 'Komparativ', explanation: 'eine höhere Bedeutung', chinese: '更重要' },
      { word: 'viel → mehr', type: 'Komparativ', explanation: 'eine größere Menge', chinese: '更多' },
      { word: 'wenig → weniger', type: 'Komparativ', explanation: 'eine kleinere Menge', chinese: '更少' },
      { word: 'gut → besser', type: 'Komparativ', explanation: 'eine höhere Qualität', chinese: '更好' },
      { word: 'gern → lieber', type: 'Komparativ', explanation: 'eine stärkere Vorliebe', chinese: '更喜欢' },
      { word: 'nett → netter', type: 'Komparativ', explanation: 'freundlicher oder zugänglicher', chinese: '更友好' },
      { word: 'kalt → kälter', type: 'Komparativ', explanation: 'eine niedrigere Temperatur', chinese: '更冷' },
      { word: 'schnell → schneller', type: 'Komparativ', explanation: 'eine höhere Geschwindigkeit', chinese: '更快' },
      { word: 'häufig → häufiger', type: 'Komparativ', explanation: 'mehr als gewöhnlich', chinese: '更频繁' },
      { word: 'die Laune', type: 'Nomen', explanation: 'die Stimmung, wie man sich fühlt', chinese: '心情' },
      { word: 'der Einfluss', type: 'Nomen', explanation: 'die Wirkung auf etwas', chinese: '影响' },
      { word: 'trotzdem', type: 'Adverb', explanation: 'aber trotzdem, obwohl es anders ist', chinese: '尽管如此' },
      { word: 'vor etwas warnen', type: 'Redewendung', explanation: 'sagen: „Achtung, das kann ein Problem sein“', chinese: '警告' },
      { word: 'eng', type: 'Adjektiv', explanation: 'sehr nah, sehr persönlich', chinese: '亲密的' },
      { word: 'die Arbeitsatmosphäre', type: 'Nomen', explanation: 'wie die Stimmung bei der Arbeit ist', chinese: '工作氛围' },
      { word: 'plötzlich', type: 'Adverb', explanation: 'auf einmal, unerwartet', chinese: '突然' },
      { word: 'getrennt', type: 'Adjektiv', explanation: 'nicht zusammen', chinese: '分开的' },
      { word: 'unbedingt', type: 'Adverb', explanation: 'auf jeden Fall', chinese: '一定' },
      { word: 'die Firma wechseln', type: 'Redewendung', explanation: 'zu einer anderen Firma gehen', chinese: '换公司' },
      { word: 'auf Distanz bleiben', type: 'Redewendung', explanation: 'nicht zu persönlich werden', chinese: '保持距离' },
      { word: 'der Umgang', type: 'Nomen', explanation: 'wie Menschen miteinander sprechen und handeln', chinese: '相处方式' },
      { word: 'vermeiden', type: 'Verb', explanation: 'etwas nicht machen', chinese: '避免' },
      { word: 'die Zusammenarbeit', type: 'Nomen', explanation: 'zusammen arbeiten', chinese: '合作' },
      { word: 'verwechseln', type: 'Verb', explanation: 'A für B halten', chinese: '混淆' },
      { word: 'das Tabuthema', type: 'Nomen', explanation: 'ein Thema, über das man nicht sprechen sollte', chinese: '禁忌话题' },
      { word: 'die Geldsorgen', type: 'Nomen (Plural)', explanation: 'Probleme mit Geld', chinese: '金钱烦恼' },
      { word: 'sich krankmelden', type: 'Verb', explanation: 'bei der Arbeit sagen: „Ich bin krank“', chinese: '请病假' },
      { word: 'sinnvoll', type: 'Adjektiv', explanation: 'gut und nützlich', chinese: '有意义的' },
      { word: 'verbindlich', type: 'Adjektiv', explanation: 'man muss sich daran halten', chinese: '有约束力的' },
      { word: 'das Unternehmen', type: 'Nomen', explanation: 'die Firma', chinese: '企业' },
      { word: 'der Gebrauch', type: 'Nomen', explanation: 'die Benutzung', chinese: '使用' },
      { word: 'zunehmend', type: 'Adverb', explanation: 'immer mehr', chinese: '日益' },
      { word: 'fördern', type: 'Verb', explanation: 'unterstützen, helfen, dass etwas mehr wird', chinese: '促进' },
      { word: 'die Ansprechkultur', type: 'Nomen', explanation: 'die Regeln in einer Firma: Du oder Sie?', chinese: '称呼文化' },
      { word: 'im Vergleich zu früher', type: 'Redewendung', explanation: 'früher war es anders', chinese: '与以前相比' },
      { word: 'die Gemeinschaft', type: 'Nomen', explanation: 'Menschen fühlen sich zusammen und verbunden', chinese: '共同体、归属感' },
      { word: 'egal', type: 'Adjektiv', explanation: 'es ist nicht wichtig', chinese: '无所谓' },
      { word: 'der Arbeitsweg', type: 'Nomen', explanation: 'der Weg zur Arbeit', chinese: '上班的路' },
      { word: 'gelten', type: 'Verb', explanation: 'eine Regel ist gültig', chinese: '适用、有效' },
      { word: 'möglicherweise', type: 'Adverb', explanation: 'vielleicht', chinese: '可能' },
      { word: 'der Eindruck', type: 'Nomen', explanation: 'das Gefühl, das man von etwas hat', chinese: '印象' },
      { word: 'der Rang', type: 'Nomen', explanation: 'die Position, zum Beispiel Chef oder Mitarbeiter', chinese: '等级、职位' },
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
