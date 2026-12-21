(() => {
  const themes = [
    ['Schritte plus Neu 8–14', 'Unter Kollegen', 'Unter Kollegen und Umgangsformen am Arbeitsplatz', 'Beruf, Du oder Sie, Kolleginnen und Kollegen'],
    ['Schritte plus Neu 8–14', 'Virtuelle Welt', 'die virtuelle Welt und digitale Arbeitsabläufe', 'Internet, Technik, Datenschutz und Online-Kommunikation'],
    ['Schritte plus Neu 8–14', 'Werbung und Konsum', 'Werbung, Einkaufen und Beschwerden', 'Produkte, Reklamationen, Kosten und Qualität'],
    ['Schritte plus Neu 8–14', 'Miteinander', 'Zusammenleben und gutes Miteinander', 'Regeln, Verhalten, Nachbarn und öffentliche Plätze'],
    ['Schritte plus Neu 8–14', 'Soziales Engagement', 'soziales Engagement und Vereine', 'Freiwilligenarbeit, Gemeinschaft und Verantwortung'],
    ['Schritte plus Neu 8–14', 'Aus Politik und Geschichte', 'Politik, Geschichte und Biografien', 'Demokratie, Geschichte, Meinungen und wichtige Persönlichkeiten'],
    ['Schritte plus Neu 8–14', 'Alte und neue Heimat', 'Heimat, Spezialitäten und Europa', 'Herkunft, regionale Kultur, Schweiz und Europäische Union'],
    ['A1–A2 Themen', 'Vorstellung und Familie', 'Vorstellung und Familie', 'Name, Herkunft, Familie, Freunde und Alltag'],
    ['A1–A2 Themen', 'Einkaufen und Essen', 'Einkaufen, Essen und Trinken', 'Lebensmittel, Mengen, Restaurant und Preise'],
    ['A1–A2 Themen', 'Wohnung und Umgebung', 'Wohnung und Umgebung', 'Mieten, Möbel, Nachbarschaft und Adresse'],
    ['A1–A2 Themen', 'Reisen und Verkehr', 'Reisen, Transport und Termine', 'Bahnhof, Fahrkarten, Hotel, Wegbeschreibung und Terminplanung'],
    ['A1–A2 Themen', 'Gesundheit', 'Gesundheit und Arztbesuche', 'Symptome, Medikamente, Termine und Wohlbefinden'],
    ['B1 Themen', 'Arbeit und Bewerbung', 'Arbeit, Bewerbung und Arbeitsvertrag', 'Lebenslauf, Vorstellungsgespräch, Vertrag und Arbeitssuche'],
    ['B1 Themen', 'Gesellschaft und Umwelt', 'Gesellschaft und Umweltschutz', 'Freizeit, Vereine, Klima, Recycling und Energie'],
    ['B1 Themen', 'Medien und Technologie', 'Medien, Technologie und Fake News', 'Nachrichten, soziale Medien, Daten und digitale Quellen'],
    ['B1 Themen', 'Gesundheit und Bildung', 'Gesundheit, Bildung und Weiterbildung', 'Stress, Ernährung, Ausbildung, Studium und Kurse'],
    ['B2 Themen', 'Wirtschaft und Arbeit', 'Wirtschaft und die Zukunft der Arbeit', 'Automatisierung, Inflation, Homeoffice, Gewerkschaften und Globalisierung'],
    ['B2 Themen', 'Migration und Gesellschaft', 'Migration und Integration', 'Identität, Kultur, Vielfalt, Chancen und Herausforderungen'],
    ['B2 Themen', 'KI und Digitalisierung', 'Künstliche Intelligenz und Digitalisierung', 'KI, Datenschutz, Ethik, Plattformen und Arbeit'],
    ['B2 Themen', 'Politik und Meinungsfreiheit', 'Politik, Medien und Meinungsfreiheit', 'Demokratie, Presse, Zensur, öffentliche Meinung und Verantwortung'],
  ].map(([group, label, prompt, context]) => ({ group, label, prompt, context }));

  const levelSelect = document.querySelector('#conversation-level');
  const themeSelect = document.querySelector('#conversation-theme');
  const keyInput = document.querySelector('#gemini-key');
  const startButton = document.querySelector('#conversation-start');
  const resetButton = document.querySelector('#conversation-reset');
  const voiceInput = document.querySelector('#conversation-voice');
  const status = document.querySelector('#conversation-status');
  const messages = document.querySelector('#conversation-messages');
  const input = document.querySelector('#conversation-input');
  const micButton = document.querySelector('#conversation-mic');
  const sendButton = document.querySelector('#conversation-send');
  const liveTranscript = document.querySelector('#live-transcript');
  const apiKeyNote = document.querySelector('#api-key-note');
  let active = false;
  let questionIndex = 0;
  let recognition = null;
  let chatHistory = [];

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  const groups = [...new Set(themes.map((theme) => theme.group))];
  themeSelect.innerHTML = groups.map((group) =>
    `<optgroup label="${safeText(group)}">${themes.filter((theme) => theme.group === group)
      .map((theme) => `<option value="${safeText(theme.label)}">${safeText(theme.label)}</option>`).join('')}</optgroup>`
  ).join('');

  try {
    const savedKey = sessionStorage.getItem('mein-lernraum-gemini-key');
    if (savedKey) keyInput.value = savedKey;
  } catch {}

  function selectedTheme() {
    return themes.find((theme) => theme.label === themeSelect.value) || themes[0];
  }

  function setStatus(text, live = false) {
    status.textContent = '';
    const dot = document.createElement('span');
    dot.className = 'status-dot';
    status.append(dot, document.createTextNode(text));
    status.classList.toggle('is-live', live);
  }

  function addMessage(role, text) {
    const article = document.createElement('article');
    article.className = `chat-message ${role}`;
    article.innerHTML = role === 'assistant'
      ? `<span class="chat-avatar" aria-hidden="true">AI</span><div class="chat-bubble"><span class="chat-role">Deutsch-Coach</span><p>${safeText(text)}</p></div>`
      : `<span class="chat-avatar" aria-hidden="true">DU</span><div class="chat-bubble"><span class="chat-role">Du</span><p>${safeText(text)}</p></div>`;
    messages.appendChild(article);
    messages.scrollTop = messages.scrollHeight;
  }

  function speak(text) {
    if (!voiceInput.checked || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'de-DE';
    utterance.rate = ['A1', 'A2'].includes(levelSelect.value) ? 0.82 : 0.92;
    window.speechSynthesis.speak(utterance);
  }

  function fallbackQuestions(theme, level) {
    const questions = {
      A1: [`Erzähl kurz: Was weißt du über „${theme.prompt}“?`, `Was machst du selbst bei „${theme.context}“?`, `Wie findest du dieses Thema?`],
      A2: [`Erzähl mir von einer Erfahrung zu „${theme.prompt}“.`, `Was ist für dich bei „${theme.context}“ besonders wichtig?`, `Beschreibe eine Alltagssituation zu diesem Thema.`],
      B1: [`Was ist deine Meinung zu „${theme.prompt}“?`, `Nenne einen Vorteil und einen Nachteil von „${theme.context}“?`, `Welche praktische Lösung würdest du vorschlagen?`],
      B2: [`Bewerte „${theme.prompt}“ aus verschiedenen Perspektiven.`, `Welche Folgen hat „${theme.context}“ für die Gesellschaft?`, `Argumentiere für oder gegen eine mögliche Lösung.`],
    };
    return questions[level] || questions.B1;
  }

  function fallbackReply(theme, level, text) {
    const normalized = text.toLowerCase();
    let opening = 'Danke für deine Antwort.';
    if (/gern|gut|wichtig|interessant|tol|super/u.test(normalized)) opening = 'Das klingt interessant.';
    if (/schlecht|problem|gefährlich|schwier|kompliziert/u.test(normalized)) opening = 'Ich verstehe deine Sorge.';
    if (normalized.length < 12) opening = 'Guter Anfang.';
    const questions = fallbackQuestions(theme, level);
    questionIndex = (questionIndex + 1) % questions.length;
    return `${opening} ${questions[questionIndex]}`;
  }

  async function geminiReply(theme, level, text) {
    const apiKey = keyInput.value.trim();
    if (!apiKey) return null;
    const systemInstruction = `Du bist ein geduldiger Deutsch-Coach. Sprich mit einem Lernenden auf Niveau ${level}.
Thema: ${theme.prompt}. Kontext: ${theme.context}.
Stelle kurze, natürliche Fragen auf Deutsch. Korrigiere Fehler höflich, aber stelle zuerst eine klare Folgefrage.
Bleibe auf Deutsch und passe Wortschatz und Satzlänge an das Niveau an.`;
    const contents = [
      ...chatHistory,
      { role: 'user', parts: [{ text }] },
    ];
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 300 },
      }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error?.message || `Google AI-Antwort fehlgeschlagen (${response.status}).`);
    }
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.map((part) => part.text).filter(Boolean).join('\n') || null;
  }

  async function sendMessage(text) {
    const cleanText = text.trim();
    if (!active || !cleanText) return;
    addMessage('user', cleanText);
    input.value = '';
    chatHistory.push({ role: 'user', parts: [{ text: cleanText }] });
    setStatus('Der Deutsch-Coach antwortet…');
    const theme = selectedTheme();
    const level = levelSelect.value;
    try {
      let reply = await geminiReply(theme, level, cleanText);
      if (!reply) reply = fallbackReply(theme, level, cleanText);
      addMessage('assistant', reply);
      chatHistory.push({ role: 'model', parts: [{ text: reply }] });
      setStatus(`Gespräch aktiv · ${theme.label}`, true);
      speak(reply);
    } catch (error) {
      addMessage('assistant', `Google AI ist nicht erreichbar: ${error.message} Ich mache vorerst mit dem lokalen Übungscoach weiter.`);
      const reply = fallbackReply(theme, level, cleanText);
      addMessage('assistant', reply);
      setStatus(`Lokaler Übungscoach · ${theme.label}`, true);
      speak(reply);
    }
  }

  function startConversation() {
    if (active) return;
    active = true;
    questionIndex = 0;
    chatHistory = [];
    messages.innerHTML = '';
    const theme = selectedTheme();
    const level = levelSelect.value;
    themeSelect.disabled = true;
    levelSelect.disabled = true;
    keyInput.disabled = true;
    startButton.hidden = true;
    resetButton.hidden = false;
    input.disabled = false;
    micButton.disabled = false;
    sendButton.disabled = false;
    try {
      if (keyInput.value.trim()) sessionStorage.setItem('mein-lernraum-gemini-key', keyInput.value.trim());
    } catch {}
    apiKeyNote.textContent = keyInput.value.trim()
      ? 'Der API-Schlüssel wird nur in dieser Browser-Sitzung gehalten.'
      : 'Ohne Schlüssel wird ein lokaler Übungscoach verwendet.';
    setStatus(`Gespräch aktiv · ${theme.label}`, true);
    const intro = `Willkommen zum Thema „${theme.prompt}“. Wir sprechen auf Niveau ${level}.`;
    const firstQuestion = fallbackQuestions(theme, level)[0];
    const opening = `${intro} ${firstQuestion}`;
    addMessage('assistant', opening);
    speak(opening);
  }

  function resetConversation() {
    active = false;
    chatHistory = [];
    questionIndex = 0;
    if (recognition) recognition.stop();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    messages.innerHTML = '';
    addMessage('assistant', 'Hallo! Wähle zuerst ein Thema und starte das Gespräch.');
    themeSelect.disabled = false;
    levelSelect.disabled = false;
    keyInput.disabled = false;
    startButton.hidden = false;
    resetButton.hidden = true;
    input.disabled = true;
    micButton.disabled = true;
    sendButton.disabled = true;
    liveTranscript.hidden = true;
    micButton.classList.remove('is-listening');
    setStatus('Wähle Thema und Niveau');
  }

  startButton.addEventListener('click', startConversation);
  resetButton.addEventListener('click', resetConversation);
  sendButton.addEventListener('click', () => sendMessage(input.value));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input.value);
    }
  });

  micButton.addEventListener('click', () => {
    if (!active) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatus('Spracherkennung wird von diesem Browser nicht unterstützt.');
      return;
    }
    if (recognition) recognition.stop();
    recognition = new SpeechRecognition();
    recognition.lang = 'de-DE';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.onstart = () => {
      micButton.classList.add('is-listening');
      micButton.textContent = '■ Aufnahme läuft';
      liveTranscript.hidden = false;
      liveTranscript.textContent = 'Ich höre zu…';
      setStatus('Aufnahme läuft · sprich jetzt', true);
    };
    recognition.onresult = (event) => {
      let interim = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) finalText += event.results[i][0].transcript;
        else interim += event.results[i][0].transcript;
      }
      liveTranscript.textContent = finalText || interim;
      if (finalText) sendMessage(finalText);
    };
    recognition.onerror = (event) => {
      liveTranscript.hidden = true;
      micButton.classList.remove('is-listening');
      micButton.textContent = '● Sprechen';
      setStatus(event.error === 'not-allowed'
        ? 'Mikrofonzugriff wurde verweigert.'
        : 'Spracherkennung konnte nicht gestartet werden.', true);
    };
    recognition.onend = () => {
      recognition = null;
      micButton.classList.remove('is-listening');
      micButton.textContent = '● Sprechen';
      liveTranscript.hidden = true;
    };
    recognition.start();
  });
})();
