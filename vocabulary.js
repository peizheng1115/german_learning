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
      { word: 'zwischendurch', type: 'Adverb', explanation: 'in einer Pause, zur Abwechslung', chinese: '中途、换换口味' },
      { word: 'das Gedicht, -e', type: 'Nomen', explanation: 'ein Text mit Reimen, wie ein Lied ohne Musik', chinese: '诗' },
      { word: 'der Refrain, -s', type: 'Nomen', explanation: 'der Teil in einem Lied oder Gedicht, der immer wieder kommt', chinese: '副歌' },
      { word: 'der Sonnenschein', type: 'Nomen', explanation: 'das Licht von der Sonne; hier: gute Zeiten', chinese: '阳光；好时光' },
      { word: 'echt', type: 'Adjektiv / Adverb', explanation: 'wirklich, wahr, nicht falsch', chinese: '真正的' },
      { word: 'aushalten', type: 'Verb', explanation: 'etwas Schwieriges ertragen, nicht kaputtgehen', chinese: '经得起、忍受' },
      { word: 'die Schulter, -n', type: 'Nomen', explanation: 'der Teil vom Körper zwischen Hals und Arm', chinese: '肩膀' },
      { word: 'packen', type: 'Verb', explanation: 'mit der Hand fest nehmen', chinese: '抓住' },
      { word: 'lächeln', type: 'Verb', explanation: 'freundlich mit dem Mund zeigen, dass man sich freut', chinese: '微笑' },
      { word: 'der Mist', type: 'Nomen', explanation: 'etwas Dummes oder Falsches', chinese: '胡闹、蠢事' },
      { word: 'deshalb', type: 'Adverb', explanation: 'aus diesem Grund', chinese: '因此' },
      { word: 'der Ärger', type: 'Nomen', explanation: 'ein schlechtes, wütendes Gefühl', chinese: '怒气、烦恼' },
      { word: 'verschwunden', type: 'Adjektiv', explanation: 'weg, nicht mehr da', chinese: '消失了' },
      { word: 'die Traurigkeit', type: 'Nomen', explanation: 'das Gefühl, wenn man traurig ist', chinese: '悲伤' },
      { word: 'aufmerksam', type: 'Adjektiv', explanation: 'man passt gut auf andere auf und ist freundlich', chinese: '体贴、留心' },
      { word: 'ehrlich', type: 'Adjektiv', explanation: 'man sagt die Wahrheit', chinese: '诚实' },
      { word: 'jemanden anlügen', type: 'Redewendung', explanation: 'jemandem etwas Falsches sagen', chinese: '对某人说谎' },
      { word: 'wunderbar', type: 'Adjektiv', explanation: 'sehr schön, toll', chinese: '美好的' },
      { word: 'hoffentlich', type: 'Adverb', explanation: 'ich hoffe, dass es so kommt', chinese: '希望' },
      { word: 'das Glück', type: 'Nomen', explanation: 'ein sehr gutes Gefühl; auch: wenn etwas gut geht', chinese: '幸福、幸运' },
      { word: 'zurückgeben', type: 'Verb', explanation: 'etwas wieder an eine Person geben', chinese: '回报、归还' },
      { word: 'füreinander da sein', type: 'Redewendung', explanation: 'sich gegenseitig helfen und Zeit füreinander haben', chinese: '互相陪伴帮助' },
      { word: 'einander vertrauen', type: 'Redewendung', explanation: 'dem anderen glauben und sich sicher fühlen', chinese: '互相信任' },
      { word: 'die Umgangssprache', type: 'Nomen', explanation: 'die Sprache, die man jeden Tag spricht', chinese: '日常口语' },
      { word: 'netzwerken', type: 'Verb', explanation: 'neue Leute kennenlernen und Kontakte pflegen', chinese: '建立人脉' },
      { word: 'die Beziehung, -en', type: 'Nomen', explanation: 'die Verbindung zwischen zwei Menschen', chinese: '关系' },
      { word: 'der Geschäftspartner, -', type: 'Nomen', explanation: 'eine Person, mit der man Geschäfte macht', chinese: '生意伙伴' },
      { word: 'schaffen', type: 'Verb', explanation: 'etwas Neues machen', chinese: '建立、创造' },
      { word: 'sich einen Rat holen', type: 'Redewendung', explanation: 'jemanden um einen Tipp bitten', chinese: '向人请教' },
      { word: 'anders gesagt', type: 'Redewendung', explanation: 'mit anderen Worten', chinese: '换句话说' },
      { word: 'der Alltag', type: 'Nomen', explanation: 'das normale Leben jeden Tag', chinese: '日常生活' },
      { word: 'in Kontakt bleiben', type: 'Redewendung', explanation: 'weiter miteinander sprechen oder schreiben', chinese: '保持联系' },
      { word: 'sammeln', type: 'Verb', explanation: 'Ideen oder Dinge zusammenbringen', chinese: '收集' },
      { word: 'besonders', type: 'Adjektiv / Adverb', explanation: 'mehr als normal, speziell', chinese: '特别' },
      { word: 'kennenlernen', type: 'Verb', explanation: 'eine neue Person zum ersten Mal treffen', chinese: '认识' },
      { word: 'die Freizeit', type: 'Nomen', explanation: 'die freie Zeit, nicht Arbeit', chinese: '空闲时间' },
      { word: 'der Sportverein, -e', type: 'Nomen', explanation: 'eine Gruppe von Menschen, die zusammen Sport machen', chinese: '体育俱乐部' },
      { word: 'das Quartier, -e', type: 'Nomen', explanation: 'ein Teil einer Stadt, wo man wohnt', chinese: '社区、街区' },
      { word: 'persönlich', type: 'Adjektiv', explanation: 'nur für mich, privat', chinese: '个人的' },
      { word: 'mittlerweile', type: 'Adverb', explanation: 'jetzt, nach einiger Zeit', chinese: '现在已经' },
      { word: 'zuhören', type: 'Verb', explanation: 'gut hören, was eine Person sagt', chinese: '倾听' },
      { word: 'der Himmel', type: 'Nomen', explanation: 'der Raum über der Erde mit Sonne, Mond und Sternen', chinese: '天空' },
      { word: 'der Stern, -e', type: 'Nomen', explanation: 'ein helles Licht am Himmel in der Nacht', chinese: '星星' },
      { word: 'der Gedanke, -n', type: 'Nomen', explanation: 'etwas, das man denkt', chinese: '想法' },
      { word: 'das Weltall', type: 'Nomen', explanation: 'alles: Sterne, Planeten und der Raum dazwischen', chinese: '宇宙' },
      { word: 'wahrscheinlich', type: 'Adverb', explanation: 'vermutlich, mit grosser Chance', chinese: '很可能' },
      { word: 'beobachten', type: 'Verb', explanation: 'genau und lange ansehen', chinese: '观察' },
      { word: 'die Jahreszeit, -en', type: 'Nomen', explanation: 'Frühling, Sommer, Herbst oder Winter', chinese: '季节' },
      { word: 'unterschiedlich', type: 'Adjektiv / Adverb', explanation: 'nicht gleich, anders', chinese: '不同的' },
      { word: 'wandern', type: 'Verb', explanation: 'sich langsam bewegen', chinese: '移动、漫游' },
      { word: 'die Wärme', type: 'Nomen', explanation: 'wenn es warm ist', chinese: '温暖' },
      { word: 'bemerken', type: 'Verb', explanation: 'etwas sehen oder verstehen', chinese: '注意到' },
      { word: 'irgendwie', type: 'Adverb', explanation: 'auf eine Art, die man nicht genau kennt', chinese: '以某种方式' },
      { word: 'die Zukunft', type: 'Nomen', explanation: 'die Zeit, die noch kommt', chinese: '未来' },
      { word: 'voraussagen', type: 'Verb', explanation: 'vorher sagen, was passieren wird', chinese: '预言' },
      { word: 'die Bewegung, -en', type: 'Nomen', explanation: 'wenn sich etwas bewegt', chinese: '运动' },
      { word: 'der Planet, -en', type: 'Nomen', explanation: 'zum Beispiel die Erde oder der Mars', chinese: '行星' },
      { word: 'entstehen', type: 'Verb', explanation: 'neu beginnen, geboren werden', chinese: '产生' },
      { word: 'die Astrologie', type: 'Nomen', explanation: 'der Glaube, dass Sterne unser Leben zeigen', chinese: '占星术' },
      { word: 'die Macht', type: 'Nomen', explanation: 'grosse Kraft, Einfluss', chinese: '力量、影响力' },
      { word: 'das Sternzeichen, -', type: 'Nomen', explanation: 'zum Beispiel Stier oder Löwe, nach dem Geburtstag', chinese: '星座' },
      { word: 'das Horoskop, -e', type: 'Nomen', explanation: 'ein Text über Zukunft und Charakter nach dem Sternzeichen', chinese: '星座运势' },
      { word: 'westlich', type: 'Adjektiv', explanation: 'aus dem Westen, zum Beispiel Europa und Amerika', chinese: '西方的' },
      { word: 'sparsam', type: 'Adjektiv', explanation: 'man gibt nicht viel Geld aus', chinese: '节俭的' },
      { word: 'entspannt', type: 'Adjektiv', explanation: 'ruhig, ohne Stress', chinese: '放松的' },
      { word: 'fleissig', type: 'Adjektiv', explanation: 'man arbeitet viel und gern', chinese: '勤奋的' },
      { word: 'zuverlässig', type: 'Adjektiv', explanation: 'man kann sich auf die Person verlassen', chinese: '可靠的' },
      { word: 'der Erfolg, -e', type: 'Nomen', explanation: 'wenn etwas gut gelingt', chinese: '成功' },
      { word: 'kopfbetont', type: 'Adjektiv', explanation: 'man denkt viel, Gefühle sind weniger wichtig', chinese: '理性的、重思考的' },
      { word: 'neugierig', type: 'Adjektiv', explanation: 'man möchte viel wissen und Neues sehen', chinese: '好奇的' },
      { word: 'kommunikativ', type: 'Adjektiv', explanation: 'man spricht gern mit Menschen', chinese: '善于交际的' },
      { word: 'das Gleichgewicht', type: 'Nomen', explanation: 'wenn beide Seiten gleich stark sind, Balance', chinese: '平衡' },
      { word: 'tolerant', type: 'Adjektiv', explanation: 'man akzeptiert andere Meinungen und Menschen', chinese: '宽容的' },
      { word: 'das Verständnis', type: 'Nomen', explanation: 'man versteht andere Menschen und ihre Gefühle', chinese: '理解' },
      { word: 'gefühlsbetont', type: 'Adjektiv', explanation: 'Gefühle sind sehr wichtig', chinese: '重感情的' },
      { word: 'empfindlich', type: 'Adjektiv', explanation: 'man fühlt schnell und stark, auch Schmerz', chinese: '敏感的' },
      { word: 'fantasievoll', type: 'Adjektiv', explanation: 'man hat viele Ideen und Bilder im Kopf', chinese: '富有想象力的' },
      { word: 'intensiv', type: 'Adjektiv / Adverb', explanation: 'sehr stark', chinese: '强烈的' },
      { word: 'nachdenklich', type: 'Adjektiv', explanation: 'man denkt viel und tief nach', chinese: '沉思的' },
      { word: 'spontan', type: 'Adjektiv / Adverb', explanation: 'schnell, ohne lange zu planen', chinese: '自发的、随性的' },
      { word: 'die Herausforderung, -en', type: 'Nomen', explanation: 'eine schwierige Aufgabe, die man schaffen möchte', chinese: '挑战' },
      { word: 'der Mittelpunkt', type: 'Nomen', explanation: 'die Mitte; alle schauen auf diese Person', chinese: '中心、焦点' },
      { word: 'die Aufmerksamkeit', type: 'Nomen', explanation: 'wenn andere auf mich schauen und zuhören', chinese: '关注' },
      { word: 'das Abenteuer, -', type: 'Nomen', explanation: 'ein spannendes, neues Erlebnis', chinese: '冒险' },
      { word: 'sich langweilen', type: 'Verb', explanation: 'nichts Interessantes zu tun haben', chinese: '感到无聊' },
    ],
    9: [
      { word: 'virtuell', type: 'Adjektiv', explanation: 'nicht echt, nur im Computer oder im Internet', chinese: '虚拟的' },
      { word: 'die Folge, -n', type: 'Nomen', explanation: 'ein Teil einer Geschichte oder Serie', chinese: '集、篇' },
      { word: 'der Ordner, -', type: 'Nomen', explanation: 'darin sind Dateien, wie eine Mappe', chinese: '文件夹' },
      { word: 'die Festplatte, -n', type: 'Nomen', explanation: 'im Computer; dort sind alle Dateien gespeichert', chinese: '硬盘' },
      { word: 'die Datei, -en', type: 'Nomen', explanation: 'ein Dokument, Foto oder Lied auf dem Computer', chinese: '文件' },
      { word: 'die Sicherungskopie, -n', type: 'Nomen', explanation: 'eine zweite Kopie, falls die erste weg ist', chinese: '备份' },
      { word: 'der Virus, Viren', type: 'Nomen', explanation: 'ein schlechtes Programm; es macht den Computer kaputt', chinese: '病毒' },
      { word: 'der Bildschirm, -e / der Monitor, -e', type: 'Nomen', explanation: 'darauf sieht man Bilder und Texte', chinese: '屏幕 / 显示器' },
      { word: 'die Speicherkarte, -n', type: 'Nomen', explanation: 'kleine Karte in der Kamera oder im Handy für Fotos', chinese: '存储卡' },
      { word: 'das Programm, -e', type: 'Nomen', explanation: 'Software, zum Beispiel Word oder ein Browser', chinese: '程序、软件' },
      { word: 'die Tastatur, -en', type: 'Nomen', explanation: 'damit schreibt man am Computer', chinese: '键盘' },
      { word: 'löschen', type: 'Verb', explanation: 'eine Datei wegmachen', chinese: '删除' },
      { word: 'umbenennen', type: 'Verb', explanation: 'einen neuen Namen geben', chinese: '重命名' },
      { word: 'kopieren', type: 'Verb', explanation: 'eine zweite, gleiche Datei machen', chinese: '复制' },
      { word: 'anschliessen', type: 'Verb', explanation: 'mit einem Kabel verbinden', chinese: '连接' },
      { word: 'speichern', type: 'Verb', explanation: 'eine Datei auf dem Computer behalten', chinese: '保存' },
      { word: 'anklicken', type: 'Verb', explanation: 'mit der Maus auf etwas klicken', chinese: '点击' },
      { word: 'herunterladen', type: 'Verb', explanation: 'eine Datei aus dem Internet auf den Computer holen', chinese: '下载' },
      { word: 'aus Versehen', type: 'Redewendung', explanation: 'nicht mit Absicht, es war ein Fehler', chinese: '不小心' },
      { word: 'herausfinden', type: 'Verb', explanation: 'nach Suchen die Antwort wissen', chinese: '发现、查明' },
      { word: 'die Technik', type: 'Nomen', explanation: 'Maschinen, Computer, Handys und so weiter', chinese: '技术' },
      { word: 'der Akku, -s', type: 'Nomen', explanation: 'die Batterie im Handy', chinese: '电池' },
      { word: 'kaputtgehen', type: 'Verb', explanation: 'nicht mehr funktionieren', chinese: '坏掉' },
      { word: 'die Kolumne, -n', type: 'Nomen', explanation: 'ein kurzer Text in einer Zeitung, immer von derselben Person', chinese: '专栏' },
      { word: 'gleichzeitig', type: 'Adverb', explanation: 'zur gleichen Zeit', chinese: '同时' },
      { word: 'die Besprechung, -en', type: 'Nomen', explanation: 'ein Treffen bei der Arbeit, ein Meeting', chinese: '会议' },
      { word: 'erledigen', type: 'Verb', explanation: 'eine Aufgabe fertig machen', chinese: '处理、完成' },
      { word: 'verschicken', type: 'Verb', explanation: 'senden, zum Beispiel eine E-Mail', chinese: '发送' },
      { word: 'der Anhang, Anhänge', type: 'Nomen', explanation: 'eine Datei zusammen mit einer E-Mail', chinese: '附件' },
      { word: 'entstehen', type: 'Verb', explanation: 'neu beginnen, geboren werden', chinese: '产生' },
      { word: 'der Quatsch', type: 'Nomen', explanation: 'Unsinn, etwas Dummes', chinese: '胡说、废话' },
      { word: 'scharf nachdenken', type: 'Redewendung', explanation: 'sehr genau und gut denken', chinese: '仔细思考' },
      { word: 'der Unsinn', type: 'Nomen', explanation: 'etwas, das nicht wahr oder dumm ist', chinese: '胡说、无意义的话' },
      { word: 'rechnen', type: 'Verb', explanation: 'mit Zahlen arbeiten, zum Beispiel 2 + 2', chinese: '计算' },
      { word: 'erfinden', type: 'Verb', explanation: 'sich etwas Neues ausdenken, das es vorher nicht gab', chinese: '编造、发明' },
      { word: 'das Werkzeug, -e', type: 'Nomen', explanation: 'ein Ding zum Arbeiten, zum Beispiel ein Hammer', chinese: '工具' },
      { word: 'entwickeln', type: 'Verb', explanation: 'etwas Neues bauen und besser machen', chinese: '开发' },
      { word: 'bequem', type: 'Adjektiv', explanation: 'leicht und angenehm, ohne viel Arbeit', chinese: '方便的、舒适的' },
      { word: 'der Grund, Gründe', type: 'Nomen', explanation: 'warum etwas so ist', chinese: '原因、理由' },
      { word: 'als ob', type: 'Redewendung', explanation: 'es sieht so aus, aber es ist nicht wahr', chinese: '好像' },
      { word: 'die Erfindung, -en', type: 'Nomen', explanation: 'eine neue Sache, die jemand erfunden hat', chinese: '发明' },
      { word: 'im Gegenteil', type: 'Redewendung', explanation: 'genau andersherum', chinese: '相反' },
      { word: 'stolz sein auf', type: 'Redewendung', explanation: 'sich gut fühlen, weil man etwas gut gemacht hat', chinese: '为……感到骄傲' },
      { word: 'die Waschmaschine, -n', type: 'Nomen', explanation: 'eine Maschine, die Kleider wäscht', chinese: '洗衣机' },
      { word: 'die Wäsche', type: 'Nomen', explanation: 'Kleider, die man waschen muss', chinese: '要洗的衣物' },
      { word: 'in Pension gehen', type: 'Redewendung', explanation: 'aufhören zu arbeiten, weil man alt genug ist', chinese: '退休' },
      { word: 'die Überraschungsparty, -s', type: 'Nomen', explanation: 'eine Party, von der die Person nichts weiss', chinese: '惊喜派对' },
      { word: 'vorbereiten', type: 'Verb', explanation: 'etwas vorher fertig machen, planen', chinese: '准备' },
      { word: 'Bescheid geben', type: 'Redewendung', explanation: 'antworten, sagen, ob etwas geht', chinese: '回复、告知' },
      { word: 'sich Gedanken machen', type: 'Redewendung', explanation: 'über etwas nachdenken', chinese: '考虑、想一想' },
      { word: 'schenken', type: 'Verb', explanation: 'jemandem ein Geschenk geben', chinese: '赠送' },
      { word: 'nachdenken über', type: 'Redewendung', explanation: 'lange über etwas denken', chinese: '思考' },
      { word: 'sammeln', type: 'Verb', explanation: 'hier: von vielen Personen Geld zusammenbringen', chinese: '收集、凑钱' },
      { word: 'der Vertrag, Verträge', type: 'Nomen', explanation: 'ein offizielles Papier zwischen zwei Seiten', chinese: '合同' },
      { word: 'unterschreiben', type: 'Verb', explanation: 'seinen Namen auf ein Papier schreiben', chinese: '签字' },
      { word: 'unterschreiben lassen', type: 'Redewendung', explanation: 'eine andere Person unterschreibt für mich', chinese: '请人签字' },
      { word: 'senden', type: 'Verb', explanation: 'schicken, zum Beispiel eine E-Mail', chinese: '发送' },
      { word: 'die Tee-Küche, -n', type: 'Nomen', explanation: 'eine kleine Küche im Büro für Tee und Kaffee', chinese: '茶水间' },
      { word: 'der Salat, -e', type: 'Nomen', explanation: 'kaltes Essen aus Gemüse', chinese: '沙拉' },
      { word: 'besorgen', type: 'Verb', explanation: 'etwas kaufen oder holen, das man braucht', chinese: '准备、买来' },
      { word: 'backen', type: 'Verb', explanation: 'Kuchen oder Brot im Ofen machen', chinese: '烘焙' },
      { word: 'das Vorbereitungskomitee, -s', type: 'Nomen', explanation: 'eine Gruppe, die ein Fest plant', chinese: '筹备委员会' },
      { word: 'die Überraschungsfeier, -n', type: 'Nomen', explanation: 'ein Fest als Überraschung für eine Person', chinese: '惊喜庆祝活动' },
      { word: 'der Kursleiter, - / die Kursleiterin, -nen', type: 'Nomen', explanation: 'die Person, die den Kurs leitet, der Lehrer', chinese: '课程老师' },
      { word: 'der Kursausflug, Kursausflüge', type: 'Nomen', explanation: 'eine Reise zusammen mit dem Kurs', chinese: '课程郊游' },
      { word: 'das Picknick, -s', type: 'Nomen', explanation: 'Essen draussen, zum Beispiel am See', chinese: '野餐' },
      { word: 'die Kosten', type: 'Nomen (Plural)', explanation: 'das Geld, das man bezahlen muss', chinese: '费用' },
      { word: 'das Billett, -e', type: 'Nomen', explanation: 'eine Fahrkarte, zum Beispiel für den Bus', chinese: '车票；瑞士德语' },
      { word: 'das Transportmittel, -', type: 'Nomen', explanation: 'Bus, Zug, Auto oder Fahrrad', chinese: '交通工具' },
      { word: 'die Rubrik, -en', type: 'Nomen', explanation: 'eine Gruppe mit einem Thema, eine Kategorie', chinese: '栏目、类别' },
      { word: 'annehmen', type: 'Verb', explanation: 'Ja sagen zu einer Aufgabe', chinese: '接受' },
      { word: 'ablehnen', type: 'Verb', explanation: 'Nein sagen zu einer Aufgabe', chinese: '拒绝' },
      { word: 'sich kümmern um', type: 'Redewendung', explanation: 'sich um etwas sorgen, es erledigen', chinese: '负责、照料' },
      { word: 'infrage kommen', type: 'Redewendung', explanation: 'möglich sein; „Das kommt nicht infrage“ = das geht nicht', chinese: '考虑；不行' },
      { word: 'eher nicht', type: 'Redewendung', explanation: 'lieber nein, wahrscheinlich nicht', chinese: '还是算了' },
      { word: 'vorschlagen', type: 'Verb', explanation: 'eine Idee sagen: „Ich schlage vor, …“', chinese: '建议' },
      { word: 'dorthin', type: 'Adverb', explanation: 'an diesen Ort, in diese Richtung', chinese: '到那里去' },
      { word: 'verteilen', type: 'Verb', explanation: 'jeder bekommt einen Teil oder eine Aufgabe', chinese: '分配' },
      { word: 'als ob / wie wenn', type: 'Redewendung', explanation: 'es sieht so aus, aber es ist nicht wahr', chinese: '好像' },
      { word: 'so tun', type: 'Redewendung', explanation: 'spielen, dass etwas wahr ist', chinese: '装作' },
      { word: 'keine Ahnung haben', type: 'Redewendung', explanation: 'nichts über etwas wissen', chinese: '一点都不懂' },
      { word: 'die Wirklichkeit', type: 'Nomen', explanation: 'das echte Leben, die Wahrheit', chinese: '现实' },
      { word: 'in Wirklichkeit', type: 'Redewendung', explanation: 'echt, wahr; nicht nur so gespielt', chinese: '实际上' },
      { word: 'das Versehen, -', type: 'Nomen', explanation: 'ein Fehler, nicht mit Absicht', chinese: '疏忽、失误' },
      { word: 'sich auskennen mit', type: 'Redewendung', explanation: 'viel über etwas wissen, gut damit arbeiten können', chinese: '熟悉、精通' },
      { word: 'ziemlich', type: 'Adverb', explanation: 'recht, mehr als ein bisschen', chinese: '相当' },
      { word: 'die Lösung, -en', type: 'Nomen', explanation: 'die Antwort auf ein Problem', chinese: '解决办法' },
      { word: 'absichtlich', type: 'Adverb', explanation: 'mit Absicht, man wollte es so', chinese: '故意的' },
      { word: 'in Ordnung', type: 'Redewendung', explanation: 'gut, alles okay', chinese: '一切正常' },
      { word: 'reparieren', type: 'Verb', explanation: 'etwas Kaputtes wieder gut machen', chinese: '修理' },
      { word: 'der Spezialist, -en', type: 'Nomen', explanation: 'eine Person, die sehr viel über ein Thema weiss', chinese: '专家' },
      { word: 'wahnsinnig viel', type: 'Redewendung', explanation: 'sehr, sehr viel', chinese: '多得不得了' },
      { word: 'herrlich', type: 'Adjektiv', explanation: 'wunderschön, wunderbar', chinese: '美妙的' },
      { word: 'die Wolke, -n', type: 'Nomen', explanation: 'weiss oder grau am Himmel, daraus kommt Regen', chinese: '云' },
      { word: 'der Angeber, -', type: 'Nomen', explanation: 'eine Person, die sich wichtiger macht, als sie ist', chinese: '爱吹牛的人' },
      { word: 'der Steckbrief, -e', type: 'Nomen', explanation: 'kurze Informationen über eine Person', chinese: '个人简介' },
      { word: 'der Beruf, -e', type: 'Nomen', explanation: 'die Arbeit, die man macht', chinese: '职业' },
      { word: 'kaufmännischer Angestellter', type: 'Nomen', explanation: 'eine Person, die im Büro mit Kunden und Geld arbeitet', chinese: '商务职员' },
      { word: 'der Wohnblock, Wohnblöcke', type: 'Nomen', explanation: 'ein grosses Haus mit vielen Wohnungen', chinese: '住宅楼' },
      { word: 'ausserhalb von', type: 'Redewendung', explanation: 'nicht in der Stadt, ein bisschen weg davon', chinese: '在……郊外' },
      { word: 'der Familienstand', type: 'Nomen', explanation: 'ledig, verheiratet oder geschieden', chinese: '婚姻状况' },
      { word: 'verheiratet', type: 'Adjektiv', explanation: 'man hat einen Mann oder eine Frau', chinese: '已婚的' },
      { word: 'im Moment', type: 'Redewendung', explanation: 'jetzt, gerade', chinese: '目前' },
      { word: 'führen', type: 'Verb', explanation: 'hier: wohin ging die Reise', chinese: '通向、去往' },
      { word: 'das Wallis', type: 'Nomen', explanation: 'ein Kanton in der Schweiz, mit hohen Bergen', chinese: '瓦莱州' },
      { word: 'scheinen', type: 'Verb', explanation: 'so aussehen, aber vielleicht nicht wahr', chinese: '看起来好像' },
      { word: 'klingen', type: 'Verb', explanation: 'sich so anhören', chinese: '听起来' },
      { word: 'das Plakat, -e', type: 'Nomen', explanation: 'ein grosses Papier mit Informationen an der Wand', chinese: '海报' },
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
