(() => {
  const audios = Array.isArray(window.AUDIO_LIBRARY) ? window.AUDIO_LIBRARY : [];
  const lessonOverview = [
    {
      lesson: '8',
      title: 'Unter Kollegen',
      theme: 'Arbeitsalltag, Umgangsformen und Kolleg:innen',
      patterns: [
        { name: 'falls', example: 'Wir können uns gern duzen, falls dich das interessiert.', english: 'We can address each other with “du” if that interests you.' },
        { name: 'je … desto / umso', example: 'Je länger man wartet, desto schlechter wird die Laune.', english: 'The longer you wait, the worse the mood gets.' },
        { name: 'Relativsatz mit Präposition', example: 'Ist das die Kollegin, von der du erzählt hast?', english: 'Is that the colleague you told me about?' },
      ],
      communication: 'Du und Sie anbieten, höflich ablehnen und Kollegen näher beschreiben.',
      application: 'Nutze falls für eine Bedingung und je … desto für einen Zusammenhang.',
      tip: 'Bei Relativsätzen kommt die Präposition vor dem Relativpronomen: von der, mit dem, für die.',
    },
    {
      lesson: '9',
      title: 'Virtuelle Welt',
      theme: 'Digitale Medien, Technik und Arbeitsabläufe',
      patterns: [
        { name: 'während', example: 'Du suchst die Datei, während ich das Programm herunterlade.', english: 'You look for the file while I download the program.' },
        { name: 'bevor / nachdem', example: 'Nachdem ich auf „Senden“ geklickt hatte, bemerkte ich meinen Fehler.', english: 'After I had clicked “Send,” I noticed my mistake.' },
        { name: 'als ob / wie wenn', example: 'Du tust ja so, als ob ich keine Ahnung hätte.', english: 'You act as if I had no idea.' },
      ],
      communication: 'Über Arbeitsabläufe sprechen, etwas planen und erklären, wie ein Gerät funktioniert.',
      application: 'Beschreibe mit während zwei Vorgänge gleichzeitig und mit bevor/nachdem eine Reihenfolge.',
      tip: 'nachdem nutzt du für Vorzeitigkeit oft mit Plusquamperfekt: Nachdem ich gelesen hatte …',
    },
    {
      lesson: '10',
      title: 'Werbung und Konsum',
      theme: 'Produkte, Werbung, Beschwerden und Pannen',
      patterns: [
        { name: 'sowohl … als auch', example: 'Der Tee soll sowohl gut schmecken als auch gesund sein.', english: 'The tea should taste good and also be healthy.' },
        { name: 'weder … noch', example: 'Der Tee ist weder teuer noch ungesund.', english: 'The tea is neither expensive nor unhealthy.' },
        { name: 'Relativsatz mit wo / was', example: 'Das ist das, was du suchst.', english: 'That is what you are looking for.' },
      ],
      communication: 'Sich beschweren, etwas reklamieren und Produkte oder Missgeschicke beschreiben.',
      application: 'Verbinde Vorteile mit sowohl … als auch und Gegenteile mit weder … noch.',
      tip: 'Bei Relativsätzen mit was bezieht sich was auf den gesamten vorangehenden Satz.',
    },
    {
      lesson: '11',
      title: 'Miteinander',
      theme: 'Regeln, Umgangsformen und fremdes Verhalten',
      patterns: [
        { name: 'Futur I', example: 'Sie werden jetzt sofort hier weggehen!', english: 'You will leave here immediately!' },
        { name: 'Konjunktion da', example: 'Ich wollte schnell abfahren, da ich schon spät dran war.', english: 'I wanted to leave quickly because I was already late.' },
        { name: 'Vermutungen', example: 'Das wird wohl die falsche Strasse sein.', english: 'That is probably the wrong road.' },
      ],
      communication: 'Vermutungen, Pläne und Versprechen ausdrücken sowie Verhalten bewerten.',
      application: 'Pläne werden oft mit werden + Infinitiv gebildet: Ich werde morgen anrufen.',
      tip: 'da erklärt einen Grund, meist für etwas bereits Bekanntes: da ich müde bin.',
    },
    {
      lesson: '12',
      title: 'Soziales Engagement',
      theme: 'Vereine, Freiwilligenarbeit und Gemeinschaft',
      patterns: [
        { name: 'seit / seitdem', example: 'Ich mache mit, seit ich sechzehn bin.', english: 'I have been taking part since I was sixteen.' },
        { name: 'bis', example: 'Ich helfe bis die Veranstaltung anfängt.', english: 'I help until the event begins.' },
        { name: 'indem', example: 'Sie können helfen, indem Sie selbst mitmachen.', english: 'You can help by taking part yourself.' },
      ],
      communication: 'Ein Vereinsprogramm verstehen, ein Problem erklären und um Rat fragen.',
      application: 'Beschreibe mit seit einen Zeitraum und mit indem, wie man etwas erreicht.',
      tip: 'indem + Nebensatz: weil/mithilfe einer Handlung. ohne dass + Nebensatz oder ohne zu + Infinitiv.',
    },
    {
      lesson: '13',
      title: 'Aus Politik und Geschichte',
      theme: 'Biografien, Demokratie und Schweizer Geschichte',
      patterns: [
        { name: 'Passiv Perfekt', example: '1975 ist ein Verein gegründet worden.', english: 'An association was founded in 1975.' },
        { name: 'Passiv Präteritum', example: 'Sie wurde zur Stadtpräsidentin gewählt.', english: 'She was elected mayor.' },
        { name: 'Adjektiv mit Komparativ/Superlativ', example: 'Das war eins der grössten Probleme.', english: 'That was one of the biggest problems.' },
      ],
      communication: 'Über Biografien sprechen, Zeitungsmeldungen zusammenfassen und Meinungen begründen.',
      application: 'Nutze das Passiv, wenn nicht wichtig ist, wer handelt: Das Gebäude wurde renoviert.',
      tip: 'Das Perfektpassiv endet auf worden; das Präteritumpassiv verwendet wurde/wurden.',
    },
    {
      lesson: '14',
      title: 'Alte und neue Heimat',
      theme: 'Spezialitäten, Heimat, Europa und die Europäische Union',
      patterns: [
        { name: 'Wortbildung', example: 'der Winter + das Gebäck = das Wintergebäck', english: 'winter + baked goods = winter pastries' },
        { name: 'Verben mit Präposition', example: 'Ich denke an meine Heimat. – Ich denke daran.', english: 'I think of my homeland. – I think of it.' },
        { name: 'Präpositionaladverb', example: 'Woran denkst du? – Ich denke an die Kindheit.', english: 'What do you think of? – I think of my childhood.' },
      ],
      communication: 'Über Heimat und Spezialitäten sprechen, ein Fest planen und die Schweiz in Europa einordnen.',
      application: 'Wähle beim Verb die richtige feste Präposition und ersetze sie bei Dingen durch da(r)+Präposition.',
      tip: 'Bei Personen benutzt du eine Präposition mit Pronomen: denken an mich, sprechen mit ihm.',
    },
  ];
  const docs = {
    KB: {
      transcript: '601085_KB_Transkripte.pdf',
      solutions: 'Schritte-plus-Neu-6_CH_Loesungen_KB.pdf',
      title: 'Kursbuch',
      description: 'Entdecke die Hörtexte aus dem Kursbuch. Hör erst einmal zu – und lies dann mit.',
      label: 'DEIN KURSBUCH',
    },
    AB: {
      transcript: '601085_AB_Transkripte.pdf',
      solutions: 'Schritte-plus-Neu-6_CH_Loesungen_AB.pdf',
      title: 'Arbeitsbuch',
      description: 'Festige dein Wissen mit den Arbeitsbuch-Hörübungen. Erst selbst lösen, dann vergleichen.',
      label: 'DEIN ARBEITSBUCH',
    },
  };
  const state = { book: 'KB', lesson: 'all', filter: 'all', query: '', done: new Set(), saved: new Set() };
  const progressKey = 'mein-lernraum-schritte-neu-6';
  const readAlongCache = new Map();
  const grid = document.querySelector('#audio-grid');
  const chips = document.querySelector('#lesson-chips');
  const search = document.querySelector('#search-input');
  const filter = document.querySelector('#status-filter');
  const notice = document.querySelector('#storage-notice');
  let storageAvailable = true;

  if (window.location.protocol === 'file:') {
    document.querySelector('#file-protocol-notice').hidden = false;
  }

  function showStorageNotice(message) {
    notice.textContent = message;
    notice.hidden = false;
  }

  try {
    const stored = JSON.parse(localStorage.getItem(progressKey) || '{}');
    state.done = new Set(Array.isArray(stored.done) ? stored.done : []);
    state.saved = new Set(Array.isArray(stored.saved) ? stored.saved : []);
  } catch {
    storageAvailable = false;
    showStorageNotice('Dein Browser erlaubt keinen lokalen Speicher. Fortschritt wird nur bis zum Schließen dieser Seite behalten.');
  }

  function persist() {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(progressKey, JSON.stringify({
        done: [...state.done],
        saved: [...state.saved],
      }));
    } catch {
      storageAvailable = false;
      showStorageNotice('Der Browser konnte deinen Fortschritt nicht speichern. Deine Änderungen bleiben bis zum Schließen dieser Seite erhalten.');
    }
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  function renderLessonOverview() {
    const grid = document.querySelector('#lesson-overview-grid');
    if (!grid) return;
    grid.innerHTML = lessonOverview.map((item) => `
      <article class="lesson-overview-card">
        <div class="lesson-overview-header">
          <span class="lesson-number">${safeText(item.lesson)}</span>
          <div>
            <p class="lesson-theme">${safeText(item.theme)}</p>
            <h3>${safeText(item.title)}</h3>
          </div>
        </div>
        <div class="lesson-patterns">
          ${item.patterns.map((pattern) => `
            <div class="lesson-pattern">
              <span class="pattern-label">${safeText(pattern.name)}</span>
              <p class="pattern-example"><strong>Deutsch:</strong> ${safeText(pattern.example)}</p>
              <p class="pattern-english"><strong>English:</strong> ${safeText(pattern.english)}</p>
            </div>
          `).join('')}
        </div>
        <div class="lesson-guidance">
          <p><span>Kommunikation</span>${safeText(item.communication)}</p>
          <p><span>Anwendung</span>${safeText(item.application)}</p>
          <p class="lesson-tip"><span>Tipp</span>${safeText(item.tip)}</p>
        </div>
      </article>
    `).join('');
  }

  function trackId(audio) {
    return `${audio.book}:${audio.src}`;
  }

  function bookAudios() {
    return audios.filter((audio) => audio.book === state.book);
  }

  function updateProgress() {
    const current = bookAudios();
    const complete = current.filter((audio) => state.done.has(trackId(audio))).length;
    const percent = current.length ? Math.round((complete / current.length) * 100) : 0;
    const headerComplete = audios.filter((audio) => state.done.has(trackId(audio))).length;

    document.querySelector('#header-progress').textContent = `${headerComplete} gelernt`;
    document.querySelector('#book-progress-label').textContent = `${complete} von ${current.length}`;
    document.querySelector('#book-progress-fill').style.width = `${percent}%`;
    const bar = document.querySelector('#book-progress-bar');
    bar.setAttribute('aria-valuemax', String(current.length));
    bar.setAttribute('aria-valuenow', String(complete));
    document.querySelector('#progress-caption').textContent = percent === 100
      ? 'Großartig – dieses Buch hast du komplett geübt!'
      : 'Jeder Track bringt dich weiter.';
  }

  function renderChips() {
    const lessons = [...new Set(bookAudios().map((audio) => audio.lesson))].sort();
    chips.innerHTML = [
      `<button class="lesson-chip${state.lesson === 'all' ? ' is-active' : ''}" type="button" data-lesson="all" aria-pressed="${state.lesson === 'all'}">Alle</button>`,
      ...lessons.map((lesson) => `<button class="lesson-chip${state.lesson === lesson ? ' is-active' : ''}" type="button" data-lesson="${safeText(lesson)}" aria-pressed="${state.lesson === lesson}">${safeText(lesson)}</button>`),
    ].join('');
  }

  function readAlongData(id) {
    if (readAlongCache.has(id)) return readAlongCache.get(id);
    const data = { transcript: '', sentences: [], cueTimes: [], storageError: false };
    try {
      const stored = JSON.parse(localStorage.getItem(`mein-lernraum-readalong:${id}`) || 'null');
      if (stored && typeof stored === 'object') {
        data.transcript = typeof stored.transcript === 'string' ? stored.transcript : '';
        data.sentences = Array.isArray(stored.sentences)
          ? stored.sentences.filter((sentence) => typeof sentence === 'string')
          : [];
        data.cueTimes = Array.isArray(stored.cueTimes)
          ? data.sentences.map((_, index) => (
            Number.isFinite(stored.cueTimes[index]) && stored.cueTimes[index] >= 0
              ? stored.cueTimes[index]
              : null
          ))
          : [];
      }
    } catch {
      data.storageError = true;
    }
    readAlongCache.set(id, data);
    return data;
  }

  function saveReadAlongData(id, data) {
    try {
      localStorage.setItem(`mein-lernraum-readalong:${id}`, JSON.stringify({
        transcript: data.transcript,
        sentences: data.sentences,
        cueTimes: data.cueTimes,
      }));
      data.storageError = false;
      return true;
    } catch {
      data.storageError = true;
      return false;
    }
  }

  function splitSentences(text) {
    const normalized = text.trim();
    if (!normalized) return [];
    const parts = typeof Intl.Segmenter === 'function'
      ? [...new Intl.Segmenter('de', { granularity: 'sentence' }).segment(normalized)].map((part) => part.segment)
      : normalized.split(/(?<=[.!?])\s+/);
    return parts.map((sentence) => sentence.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
  }

  function updateReadAlongStatus(id, message) {
    const status = grid.querySelector(`[data-readalong-status="${CSS.escape(id)}"]`);
    if (status) status.textContent = message;
  }

  function renderReadAlong(id, panel) {
    const data = readAlongData(id);
    const input = panel.querySelector('[data-readalong-input]');
    const sentences = panel.querySelector('[data-readalong-sentences]');
    const status = panel.querySelector('[data-readalong-status]');
    if (document.activeElement !== input) input.value = data.transcript;
    sentences.innerHTML = data.sentences.map((sentence, index) => {
      const cueTime = data.cueTimes[index];
      return `<li class="readalong-sentence" data-sentence-index="${index}">
        <button class="readalong-sentence-text" type="button" data-readalong-seek="${index}"${cueTime === null ? ' disabled' : ''}>${safeText(sentence)}</button>
        <button class="readalong-mark" type="button" data-readalong-mark="${index}">${cueTime === null ? 'Zeit markieren' : formatTime(cueTime)}</button>
      </li>`;
    }).join('');
    if (data.storageError) {
      status.textContent = 'Gespeicherte Daten konnten nicht gelesen oder gespeichert werden.';
      return;
    }
    const marked = data.cueTimes.filter((time) => time !== null).length;
    status.textContent = data.sentences.length
      ? `${marked} von ${data.sentences.length} Satzanfängen synchronisiert. Während des Hörens bei jedem Satzbeginn „Zeit markieren“ wählen.`
      : 'Kopiere den Text dieses Tracks aus dem Transkript-PDF und teile ihn in Sätze auf.';
  }

  function updateReadAlongActive(id, panel, audio, previousIndex) {
    const data = readAlongData(id);
    let activeIndex = -1;
    data.cueTimes.forEach((time, index) => {
      if (time !== null && time <= audio.currentTime) activeIndex = index;
    });
    panel.querySelectorAll('.readalong-sentence').forEach((sentence, index) => {
      sentence.classList.toggle('is-active', index === activeIndex);
      if (index === activeIndex) sentence.setAttribute('aria-current', 'true');
      else sentence.removeAttribute('aria-current');
    });
    if (activeIndex !== previousIndex && activeIndex >= 0 && !panel.hidden) {
      panel.querySelector(`[data-sentence-index="${activeIndex}"]`)?.scrollIntoView({ block: 'nearest' });
    }
    return activeIndex;
  }

  function renderAudios() {
    const filtered = bookAudios().filter((audio) => {
      const id = trackId(audio);
      if (state.lesson !== 'all' && audio.lesson !== state.lesson) return false;
      if (state.filter === 'open' && state.done.has(id)) return false;
      if (state.filter === 'done' && !state.done.has(id)) return false;
      if (state.filter === 'saved' && !state.saved.has(id)) return false;
      const text = `${audio.lesson} ${audio.reference} ${audio.track}`.toLowerCase();
      return text.includes(state.query.trim().toLowerCase());
    });

    document.querySelector('#results-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'Audio' : 'Audios'}`;
    document.querySelector('#results-title').textContent = state.lesson === 'all' ? 'Alle Hörübungen' : `Hörübung · ${state.lesson}`;
    document.querySelector('#empty-state').hidden = filtered.length !== 0;
    grid.hidden = filtered.length === 0;
    grid.innerHTML = filtered.map((audio) => {
      const id = trackId(audio);
      const done = state.done.has(id);
      const saved = state.saved.has(id);
      const bookDoc = docs[audio.book];
      const reference = audio.reference.trim() || 'Hörübung';
      const exercise = audio.book === 'AB' && /^\d/.test(reference)
        ? `Übung ${reference.replace(/^(\d+)\s+(\d+)$/, '$1 · $2')}`
        : reference;
      const hasReadAlong = audio.book === 'KB' && audio.lesson === 'L11' && audio.track === 1;
      return `<article class="audio-card">
        <div class="audio-card-top">
          <span class="lesson-badge${audio.book === 'AB' ? ' is-ab' : ''}">${safeText(audio.lesson)}</span>
          <span class="track-name" title="${safeText(exercise)}">${safeText(exercise)}</span>
          <span class="track-number">TRACK ${String(audio.track).padStart(2, '0')}</span>
        </div>
        <audio controls preload="none" src="${safeText(audio.src)}" aria-label="${safeText(audio.lesson)} ${safeText(exercise)}"></audio>
        <div class="audio-actions${hasReadAlong ? ' has-readalong' : ''}">
          <a class="doc-link" href="${safeText(bookDoc.transcript)}" target="_blank" rel="noopener"><span aria-hidden="true">▤</span> Transkript</a>
          ${hasReadAlong ? `<button class="readalong-toggle" type="button" data-readalong-toggle="${safeText(id)}" aria-expanded="false">Mitlesen</button>` : ''}
          <a class="doc-link" href="${safeText(bookDoc.solutions)}" target="_blank" rel="noopener"><span aria-hidden="true">✓</span> Lösungen</a>
          <span class="card-spacer"></span>
          <button class="practice-button" type="button" data-practice="${safeText(id)}">Sprechen</button>
          <button class="save-button${saved ? ' is-saved' : ''}" type="button" data-save="${safeText(id)}" aria-label="${saved ? 'Aus Merkliste entfernen' : 'Auf Merkliste setzen'}" aria-pressed="${saved}" title="${saved ? 'Aus Merkliste entfernen' : 'Auf Merkliste setzen'}">${saved ? '★' : '☆'}</button>
          <button class="done-button${done ? ' is-done' : ''}" type="button" data-done="${safeText(id)}" aria-pressed="${done}">${done ? '✓ Geübt' : 'Als geübt markieren'}</button>
        </div>
        ${hasReadAlong ? `<section class="readalong-panel" data-readalong-panel="${safeText(id)}" aria-label="Satzweises Mitlesen" hidden>
          <p class="readalong-help">Kopiere nur den Dialog dieses Tracks aus dem Transkript-PDF und füge ihn hier ein. Beim ersten Hören markierst du den Beginn jedes Satzes; danach folgt die Markierung automatisch. Deine Texte und Zeiten bleiben in diesem Browser gespeichert.</p>
          <label class="readalong-label">Transkripttext
            <textarea data-readalong-input="${safeText(id)}" rows="5" placeholder="Transkripttext hier einfügen …"></textarea>
          </label>
          <div class="readalong-controls">
            <button class="readalong-action" type="button" data-readalong-split="${safeText(id)}">Sätze erstellen</button>
            <button class="readalong-action" type="button" data-readalong-reset="${safeText(id)}">Zeiten zurücksetzen</button>
            <span class="readalong-status" data-readalong-status="${safeText(id)}" role="status"></span>
          </div>
          <ol class="readalong-sentences" data-readalong-sentences="${safeText(id)}"></ol>
        </section>` : ''}
      </article>`;
    }).join('');
    grid.querySelectorAll('[data-readalong-panel]').forEach((panel) => {
      const card = panel.closest('.audio-card');
      const audio = card.querySelector('audio');
      const id = panel.dataset.readalongPanel;
      let previousIndex = -1;
      renderReadAlong(id, panel);
      const update = () => {
        previousIndex = updateReadAlongActive(id, panel, audio, previousIndex);
      };
      audio.addEventListener('timeupdate', update);
      audio.addEventListener('seeked', update);
    });
  }

  function renderBook() {
    const book = docs[state.book];
    document.querySelector('#book-title').textContent = book.title;
    document.querySelector('#summary-label').textContent = book.label;
    document.querySelector('#book-description').textContent = book.description;
    document.querySelector('#book-panel').setAttribute('aria-labelledby', `tab-${state.book.toLowerCase()}`);
    document.querySelectorAll('.book-tab').forEach((tab) => {
      const active = tab.dataset.book === state.book;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    updateProgress();
    renderChips();
    renderAudios();
  }

  document.querySelectorAll('.book-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.book = tab.dataset.book;
      state.lesson = 'all';
      renderBook();
    });
  });

  chips.addEventListener('click', (event) => {
    const button = event.target.closest('[data-lesson]');
    if (!button) return;
    state.lesson = button.dataset.lesson;
    renderChips();
    renderAudios();
  });

  const conversationTheme = document.querySelector('#conversation-theme');
  if (conversationTheme) {
  const conversationLevel = document.querySelector('#conversation-level');
  const conversationStart = document.querySelector('#conversation-start');
  const conversationReset = document.querySelector('#conversation-reset');
  const conversationVoice = document.querySelector('#conversation-voice');
  const conversationStatus = document.querySelector('#conversation-status');
  const conversationMessages = document.querySelector('#conversation-messages');
  const conversationInput = document.querySelector('#conversation-input');
  const conversationMic = document.querySelector('#conversation-mic');
  const conversationSend = document.querySelector('#conversation-send');
  const liveTranscript = document.querySelector('#live-transcript');
  let conversationActive = false;
  let conversationQuestionIndex = 0;
  let conversationRecognition = null;

  function populateConversationThemes() {
    const groups = [...new Set(conversationThemes.map((theme) => theme.group))];
    conversationTheme.innerHTML = groups.map((group) => `
      <optgroup label="${safeText(group)}">
        ${conversationThemes.filter((theme) => theme.group === group).map((theme) =>
          `<option value="${safeText(theme.label)}">${safeText(theme.label)}</option>`
        ).join('')}
      </optgroup>
    `).join('');
  }

  function selectedConversationTheme() {
    return conversationThemes.find((theme) => theme.label === conversationTheme.value) || conversationThemes[0];
  }

  function addChatMessage(role, text) {
    const article = document.createElement('article');
    article.className = `chat-message ${role}`;
    article.innerHTML = role === 'assistant'
      ? `<span class="chat-avatar" aria-hidden="true">AI</span><div class="chat-bubble"><span class="chat-role">Deutsch-Coach</span><p>${safeText(text)}</p></div>`
      : `<span class="chat-avatar" aria-hidden="true">DU</span><div class="chat-bubble"><span class="chat-role">Du</span><p>${safeText(text)}</p></div>`;
    conversationMessages.appendChild(article);
    conversationMessages.scrollTop = conversationMessages.scrollHeight;
  }

  function speakGerman(text) {
    if (!conversationVoice.checked || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = conversationLevel.value === 'A1' || conversationLevel.value === 'A2' ? 0.82 : 0.92;
    window.speechSynthesis.speak(utterance);
  }

  function themeQuestions(theme, level) {
    const prompts = {
      'A1': [
        `Erzähl kurz: Was weißt du über das Thema „${theme.prompt}“?`,
        `Brauchst du oder machst du etwas mit „${theme.context}“ im Alltag?`,
        `Wie findest du dieses Thema? Sag einen kurzen Satz auf Deutsch.`,
      ],
      'A2': [
        `Erzähl mir von einer Erfahrung zum Thema „${theme.prompt}“.`,
        `Was ist für dich bei „${theme.context}“ besonders wichtig?`,
        `Beschreibe einen einfachen Alltagssituation zu diesem Thema.`,
      ],
      'B1': [
        `Was ist deine Meinung zum Thema „${theme.prompt}“?`,
        `Kannst du einen Vorteil und einen Nachteil zu „${theme.context}“ nennen?`,
        `Wie könnte man in diesem Bereich eine praktische Lösung finden?`,
      ],
      'B2': [
        `Wie würdest du das Thema „${theme.prompt}“ aus verschiedenen Perspektiven bewerten?`,
        `Welche gesellschaftlichen Folgen siehst du bei „${theme.context}“?`,
        `Argumentiere für oder gegen eine Lösung – welche Beispiele unterstützen deine Position?`,
      ],
    };
    return prompts[level] || prompts.B1;
  }

  function generateConversationReply(theme, level, userText) {
    const normalized = userText.toLowerCase();
    const shortAnswer = normalized === 'ja' || normalized === 'nein';
    const positive = /(gern|gut|wichtig|finde ich|interessant|einverstanden|tol|super|mag)/u.test(normalized);
    const negative = /(schlecht|nicht gern|problem|negativ|gefährlich|schwier|kompliziert|stimme nicht)/u.test(normalized);
    let opening;
    if (shortAnswer) {
      opening = normalized === 'ja' ? 'Verstanden.' : 'Alles klar.';
    } else if (positive) {
      opening = 'Das klingt interessant.';
    } else if (negative) {
      opening = 'Ich verstehe deine Sorge.';
    } else if (normalized.length < 12) {
      opening = 'Guter Anfang.';
    } else {
      opening = 'Danke für deine ausführliche Antwort.';
    }

    const questions = themeQuestions(theme, level);
    conversationQuestionIndex = (conversationQuestionIndex + 1) % questions.length;
    return `${opening} ${questions[conversationQuestionIndex]}`;
  }

  function setConversationStatus(text, live = false) {
    conversationStatus.textContent = '';
    const dot = document.createElement('span');
    dot.className = 'status-dot';
    conversationStatus.append(dot, document.createTextNode(text));
    conversationStatus.classList.toggle('is-live', live);
  }

  function startConversation() {
    if (conversationActive) return;
    conversationActive = true;
    conversationQuestionIndex = 0;
    conversationMessages.innerHTML = '';
    const theme = selectedConversationTheme();
    conversationTheme.disabled = true;
    conversationLevel.disabled = true;
    conversationStart.hidden = true;
    conversationReset.hidden = false;
    conversationInput.disabled = false;
    conversationMic.disabled = false;
    conversationSend.disabled = false;
    setConversationStatus(`Gespräch aktiv · ${theme.label}`, true);
    const questions = themeQuestions(theme, conversationLevel.value);
    const intro = `Willkommen zum Thema „${theme.prompt}“. Wir sprechen auf Niveau ${conversationLevel.value}.`;
    const firstQuestion = questions[0];
    addChatMessage('assistant', `${intro} ${firstQuestion}`);
    speakGerman(`${intro} ${firstQuestion}`);
  }

  function resetConversation() {
    conversationActive = false;
    conversationQuestionIndex = 0;
    if (conversationRecognition) conversationRecognition.stop();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    conversationMessages.innerHTML = '';
    addChatMessage('assistant', 'Hallo! Wähle zuerst ein Thema und starte das Gespräch.');
    conversationTheme.disabled = false;
    conversationLevel.disabled = false;
    conversationStart.hidden = false;
    conversationReset.hidden = true;
    conversationInput.disabled = true;
    conversationMic.disabled = true;
    conversationSend.disabled = true;
    liveTranscript.hidden = true;
    conversationMic.classList.remove('is-listening');
    setConversationStatus('Wähle Thema und Niveau');
  }

  function sendConversationMessage(text) {
    const cleanText = text.trim();
    if (!conversationActive || !cleanText) return;
    addChatMessage('user', cleanText);
    conversationInput.value = '';
    setConversationStatus('Der Deutsch-Coach antwortet…');
    window.setTimeout(() => {
      const theme = selectedConversationTheme();
      const reply = generateConversationReply(theme, conversationLevel.value, cleanText);
      addChatMessage('assistant', reply);
      setConversationStatus(`Gespräch aktiv · ${theme.label}`, true);
      speakGerman(reply);
    }, 650);
  }

  conversationStart.addEventListener('click', startConversation);
  conversationReset.addEventListener('click', resetConversation);
  conversationSend.addEventListener('click', () => sendConversationMessage(conversationInput.value));
  conversationInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendConversationMessage(conversationInput.value);
    }
  });

  conversationMic.addEventListener('click', () => {
    if (!conversationActive) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setConversationStatus('Spracherkennung wird von diesem Browser nicht unterstützt.');
      return;
    }
    if (conversationRecognition) conversationRecognition.stop();
    conversationRecognition = new SpeechRecognition();
    conversationRecognition.lang = 'de-DE';
    conversationRecognition.continuous = false;
    conversationRecognition.interimResults = true;
    conversationRecognition.onstart = () => {
      conversationMic.classList.add('is-listening');
      conversationMic.textContent = '■ Aufnahme läuft';
      liveTranscript.hidden = false;
      liveTranscript.textContent = 'Ich höre zu…';
      setConversationStatus('Aufnahme läuft · sprich jetzt', true);
    };
    conversationRecognition.onresult = (event) => {
      let interim = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) finalText += event.results[i][0].transcript;
        else interim += event.results[i][0].transcript;
      }
      liveTranscript.textContent = finalText || interim;
      if (finalText) {
        conversationInput.value = finalText;
        sendConversationMessage(finalText);
      }
    };
    conversationRecognition.onerror = (event) => {
      liveTranscript.hidden = true;
      conversationMic.classList.remove('is-listening');
      conversationMic.textContent = '● Sprechen';
      setConversationStatus(
        event.error === 'not-allowed' ? 'Mikrofonzugriff wurde verweigert.' : 'Spracherkennung konnte nicht gestartet werden.',
        true
      );
    };
    conversationRecognition.onend = () => {
      conversationRecognition = null;
      conversationMic.classList.remove('is-listening');
      conversationMic.textContent = '● Sprechen';
      liveTranscript.hidden = true;
    };
    conversationRecognition.start();
  });

  }

  const practiceDialog = document.querySelector('#practice-dialog');
  const practiceAudio = document.querySelector('#practice-audio');
  const practiceTranscript = document.querySelector('#practice-transcript');
  const practiceScript = document.querySelector('#practice-script');
  const practiceStatus = document.querySelector('#practice-status');
  const practiceRecord = document.querySelector('#practice-record');
  const practiceRecognition = document.querySelector('#practice-recognition');
  const practiceCompare = document.querySelector('#practice-compare');
  const practicePlayback = document.querySelector('#practice-playback');
  const practiceResult = document.querySelector('#practice-result');
  const practiceScore = document.querySelector('#practice-score');
  const practiceComparison = document.querySelector('#practice-comparison');
  let mediaRecorder = null;
  let mediaChunks = [];
  let activeRecognition = null;

  function openPractice(audio) {
    const reference = audio.reference.trim() || 'Hörübung';
    document.querySelector('#practice-meta').textContent =
      `${audio.book} · ${audio.lesson} · TRACK ${String(audio.track).padStart(2, '0')}`;
    document.querySelector('#practice-title').textContent = `Nachsprechübung: ${reference}`;
    practiceAudio.src = audio.src;
    practiceTranscript.href = docs[audio.book].transcript;
    practiceScript.value = '';
    practiceStatus.textContent = '';
    practicePlayback.hidden = true;
    practicePlayback.removeAttribute('src');
    practiceResult.hidden = true;
    if (typeof practiceDialog.showModal === 'function') practiceDialog.showModal();
  }

  function normalizeWords(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  function wordDistance(a, b) {
    const matrix = Array.from({ length: a.length + 1 }, () => []);
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        matrix[i][j] = b[j - 1] === a[i - 1]
          ? matrix[i - 1][j - 1]
          : Math.min(matrix[i - 1][j], matrix[i][j - 1], matrix[i - 1][j - 1]) + 1;
      }
    }
    return matrix[a.length][b.length];
  }

  function comparePractice(spokenOverride) {
    const target = normalizeWords(practiceScript.dataset.target || '');
    const spoken = normalizeWords(typeof spokenOverride === 'string' ? spokenOverride : practiceScript.value);
    if (!target.length || !spoken.length) {
      practiceStatus.textContent = 'Füge zuerst einen Übungstext ein und sprich ihn nach.';
      practiceResult.hidden = true;
      return;
    }
    const distance = wordDistance(target, spoken);
    const score = Math.max(0, Math.round((1 - distance / Math.max(target.length, spoken.length)) * 100));
    practiceScore.textContent = `${score}% Übereinstimmung`;
    practiceResult.hidden = false;
    practiceComparison.innerHTML = spoken.map((word) =>
      target.includes(word)
        ? `<span class="matched">${safeText(word)}</span>`
        : `<span class="missing">${safeText(word)}</span>`
    ).join(' ');
  }

  document.querySelector('#practice-close').addEventListener('click', () => {
    if (activeRecognition) activeRecognition.stop();
    if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
    practiceDialog.close();
  });

  practiceScript.addEventListener('input', () => {
    practiceScript.dataset.target = practiceScript.value;
    if (practiceScript.value.trim()) practiceResult.hidden = true;
  });

  practiceCompare.addEventListener('click', () => {
    practiceScript.dataset.target = practiceScript.value;
    practiceStatus.textContent = 'Prüfe deinen eingegebenen Übungstext.';
    comparePractice();
  });

  practiceRecord.addEventListener('click', async () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      practiceStatus.textContent = 'Dein Browser unterstützt keine Mikrofonaufnahme.';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size) mediaChunks.push(event.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(mediaChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        practicePlayback.src = URL.createObjectURL(blob);
        practicePlayback.hidden = false;
        practiceRecord.classList.remove('is-recording');
        practiceRecord.textContent = '● Aufnahme starten';
        practiceStatus.textContent = 'Aufnahme bereit. Höre dich selbst noch einmal ab.';
        stream.getTracks().forEach((track) => track.stop());
      };
      mediaRecorder.start();
      practiceRecord.classList.add('is-recording');
      practiceRecord.textContent = '■ Aufnahme beenden';
      practiceStatus.textContent = 'Aufnahme läuft… Sprich jetzt den Übungstext.';
    } catch {
      practiceStatus.textContent = 'Mikrofonzugriff wurde verweigert oder ist nicht verfügbar.';
    }
  });

  practiceRecognition.addEventListener('click', () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      practiceStatus.textContent = 'Dein Browser unterstützt keine automatische Spracherkennung. Du kannst den Text hier trotzdem selbst vergleichen.';
      practiceScript.dataset.target = practiceScript.value;
      practiceResult.hidden = false;
      comparePractice();
      return;
    }
    if (activeRecognition) activeRecognition.stop();
    activeRecognition = new SpeechRecognition();
    activeRecognition.lang = 'de-DE';
    activeRecognition.interimResults = false;
    activeRecognition.continuous = false;
    activeRecognition.onstart = () => {
      practiceStatus.textContent = 'Sprich jetzt deutlich auf Deutsch…';
    };
    activeRecognition.onresult = (event) => {
      const recognized = event.results[0][0].transcript.trim();
      practiceScript.dataset.target = practiceScript.value;
      comparePractice(recognized);
      practiceStatus.textContent = 'Erkannter Text wurde eingefügt.';
    };
    activeRecognition.onerror = (event) => {
      practiceStatus.textContent = event.error === 'not-allowed'
        ? 'Mikrofonzugriff wurde für die Spracherkennung verweigert.'
        : 'Die Spracherkennung konnte nicht gestartet werden.';
    };
    activeRecognition.onend = () => {
      activeRecognition = null;
    };
    activeRecognition.start();
  });

  grid.addEventListener('click', (event) => {
    const doneButton = event.target.closest('[data-done]');
    const saveButton = event.target.closest('[data-save]');
    const practiceButton = event.target.closest('[data-practice]');
    const readAlongToggle = event.target.closest('[data-readalong-toggle]');
    const readAlongSplit = event.target.closest('[data-readalong-split]');
    const readAlongReset = event.target.closest('[data-readalong-reset]');
    const readAlongMark = event.target.closest('[data-readalong-mark]');
    const readAlongSeek = event.target.closest('[data-readalong-seek]');
    if (readAlongToggle) {
      const panel = readAlongToggle.closest('.audio-card').querySelector('.readalong-panel');
      panel.hidden = !panel.hidden;
      readAlongToggle.setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) renderReadAlong(readAlongToggle.dataset.readalongToggle, panel);
      return;
    }
    if (readAlongSplit) {
      const id = readAlongSplit.dataset.readalongSplit;
      const panel = readAlongSplit.closest('.audio-card').querySelector('.readalong-panel');
      const data = readAlongData(id);
      data.transcript = panel.querySelector('[data-readalong-input]').value;
      data.sentences = splitSentences(data.transcript);
      data.cueTimes = Array(data.sentences.length).fill(null);
      if (!data.sentences.length) {
        updateReadAlongStatus(id, 'Bitte füge zuerst den Transkripttext ein.');
        return;
      }
      saveReadAlongData(id, data);
      renderReadAlong(id, panel);
      return;
    }
    if (readAlongReset) {
      const id = readAlongReset.dataset.readalongReset;
      const panel = readAlongReset.closest('.audio-card').querySelector('.readalong-panel');
      const data = readAlongData(id);
      data.cueTimes = Array(data.sentences.length).fill(null);
      saveReadAlongData(id, data);
      renderReadAlong(id, panel);
      return;
    }
    if (readAlongMark) {
      const index = Number(readAlongMark.dataset.readalongMark);
      const card = readAlongMark.closest('.audio-card');
      const panel = card.querySelector('.readalong-panel');
      const id = panel.dataset.readalongPanel;
      const audio = card.querySelector('audio');
      const data = readAlongData(id);
      const previousCue = data.cueTimes.slice(0, index).filter((time) => time !== null).at(-1);
      const nextCue = data.cueTimes.slice(index + 1).find((time) => time !== null);
      if ((previousCue !== undefined && audio.currentTime < previousCue)
        || (nextCue !== undefined && audio.currentTime > nextCue)) {
        updateReadAlongStatus(id, 'Die Zeitpunkte müssen in der Reihenfolge der Sätze liegen.');
        return;
      }
      data.cueTimes[index] = audio.currentTime;
      saveReadAlongData(id, data);
      renderReadAlong(id, panel);
      return;
    }
    if (readAlongSeek) {
      const index = Number(readAlongSeek.dataset.readalongSeek);
      const card = readAlongSeek.closest('.audio-card');
      const panel = card.querySelector('.readalong-panel');
      const id = panel.dataset.readalongPanel;
      const cueTime = readAlongData(id).cueTimes[index];
      if (cueTime !== null) {
        const audio = card.querySelector('audio');
        audio.currentTime = cueTime;
        audio.play().catch(() => updateReadAlongStatus(id, 'Die Wiedergabe konnte nicht gestartet werden.'));
      }
      return;
    }
    if (practiceButton) {
      const audio = audios.find((item) => trackId(item) === practiceButton.dataset.practice);
      if (audio) openPractice(audio);
    }
    if (doneButton) {
      const id = doneButton.dataset.done;
      state.done.has(id) ? state.done.delete(id) : state.done.add(id);
      persist();
      updateProgress();
      renderAudios();
    }
    if (saveButton) {
      const id = saveButton.dataset.save;
      state.saved.has(id) ? state.saved.delete(id) : state.saved.add(id);
      persist();
      renderAudios();
    }
  });

  search.addEventListener('input', () => {
    state.query = search.value;
    renderAudios();
  });
  filter.addEventListener('change', () => {
    state.filter = filter.value;
    renderAudios();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });

  document.querySelector('#count-kb').textContent = `${audios.filter((audio) => audio.book === 'KB').length} Audios`;
  document.querySelector('#count-ab').textContent = `${audios.filter((audio) => audio.book === 'AB').length} Audios`;
  renderLessonOverview();
  renderBook();
})();
