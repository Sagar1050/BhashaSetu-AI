// BhashaSetu AI - voice-first bill payment demo. Mock data only. No keys, no PIN/OTP, no real SMS.
const L = {
  kn: { code: 'kn-IN', name: 'ಕನ್ನಡ',
    greet: 'ನಮಸ್ಕಾರ. ನಿಮಗೆ ಏನು ಬೇಕು? ವಿದ್ಯುತ್ ಬಿಲ್, ನೀರಿನ ಬಿಲ್ ಅಥವಾ ಮೊಬೈಲ್ ರೀಚಾರ್ಜ್ ಎಂದು ಹೇಳಿ.',
    acct: 'ನಿಮ್ಮ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ಒಂದೊಂದೇ ಅಂಕೆಯಾಗಿ ಹೇಳಿ.',
    heard: 'ನಾನು ಕೇಳಿದ್ದು: ', ask: 'ಇದು ಸರಿಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಹೇಳಿ.',
    bill: (p, a, d) => `${p}. ನಿಮ್ಮ ಬಿಲ್ ${a} ರೂಪಾಯಿ. ಕೊನೆಯ ದಿನಾಂಕ ${d}. ${a} ರೂಪಾಯಿ ಪಾವತಿಸಬೇಕೇ? ದೃಢೀಕರಿಸಲು ಹೌದು ಎಂದು ಹೇಳಿ.`,
    done: a => `ಡೆಮೊ ಪಾವತಿ ಪೂರ್ಣಗೊಂಡಿದೆ. ${a} ರೂಪಾಯಿ ಪಾವತಿಸಲಾಗಿದೆ.`,
    noHear: 'ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಫೋನ್ ಹತ್ತಿರ ಮಾತನಾಡಿ.',
    manual: 'ಬಟನ್‌ಗಳನ್ನು ಬಳಸಿ.',
    notFound: 'ಈ ಖಾತೆ ಸಂಖ್ಯೆ ಸಿಗಲಿಲ್ಲ. ಇನ್ನೊಮ್ಮೆ ಹೇಳಿ.',
    voiceOff: 'ಇಲ್ಲಿ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಬಟನ್‌ಗಳನ್ನು ಬಳಸಿ.',
    paused: 'ಸೆಷನ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ. ಯಾವುದೇ ಪಾವತಿ ಆಗಿಲ್ಲ.',
    cancelled: 'ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ. ಯಾವುದೇ ಪಾವತಿ ಆಗಿಲ್ಲ.',
    lbl: { elec: 'ವಿದ್ಯುತ್ ಬಿಲ್', water: 'ನೀರಿನ ಬಿಲ್', mob: 'ಮೊಬೈಲ್ ರೀಚಾರ್ಜ್', yes: 'ಹೌದು', no: 'ಇಲ್ಲ',
      confirm: 'ದೃಢೀಕರಿಸಿ', cancel: 'ರದ್ದು', again: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ', replay: 'ಮತ್ತೆ ಕೇಳಿ', start: 'ಮೊದಲಿನಿಂದ',
      prog: ['ಖಾತೆ', 'ದೃಢೀಕರಣ', 'ಪಾವತಿ'], sms: 'ಅನುಕರಣ SMS – ಡೆಮೊ ಮಾತ್ರ, ಸಂದೇಶ ಕಳುಹಿಸಿಲ್ಲ', listen: 'ಕೇಳುತ್ತಿದ್ದೇನೆ…' } },
  hi: { code: 'hi-IN', name: 'हिंदी',
    greet: 'नमस्ते। आपको क्या चाहिए? बिजली बिल, पानी बिल या मोबाइल रिचार्ज बोलिए।',
    acct: 'अपना खाता नंबर एक-एक अंक करके बोलिए।',
    heard: 'मैंने सुना: ', ask: 'क्या यह सही है? हाँ या नहीं बोलिए।',
    bill: (p, a, d) => `${p}। आपका बिल ${a} रुपये है। अंतिम तारीख ${d} है। क्या ${a} रुपये का भुगतान करना है? पक्का करने के लिए हाँ बोलिए।`,
    done: a => `डेमो भुगतान पूरा हुआ। ${a} रुपये चुकाए गए।`,
    noHear: 'साफ़ सुनाई नहीं दिया। कृपया फ़ोन के पास बोलिए।',
    manual: 'कृपया बटन इस्तेमाल करें।',
    notFound: 'यह खाता नंबर नहीं मिला। फिर से बोलिए।',
    voiceOff: 'यहाँ आवाज़ उपलब्ध नहीं है। कृपया बटन इस्तेमाल करें।',
    paused: 'सत्र रोका गया। कोई भुगतान नहीं हुआ।',
    cancelled: 'रद्द किया गया। कोई भुगतान नहीं हुआ।',
    lbl: { elec: 'बिजली बिल', water: 'पानी बिल', mob: 'मोबाइल रिचार्ज', yes: 'हाँ', no: 'नहीं',
      confirm: 'पक्का करें', cancel: 'रद्द करें', again: 'फिर कोशिश करें', replay: 'फिर सुनें', start: 'दोबारा शुरू',
      prog: ['खाता', 'पुष्टि', 'भुगतान'], sms: 'नकली SMS – सिर्फ़ डेमो, कोई संदेश नहीं भेजा', listen: 'सुन रहा हूँ…' } },
  te: { code: 'te-IN', name: 'తెలుగు',
    greet: 'నమస్కారం. మీకు ఏమి కావాలి? కరెంట్ బిల్, నీటి బిల్ లేదా మొబైల్ రీఛార్జ్ అని చెప్పండి.',
    acct: 'మీ ఖాతా నంబర్‌ను ఒక్కో అంకెగా చెప్పండి.',
    heard: 'నేను విన్నది: ', ask: 'ఇది సరైనదేనా? అవును లేదా కాదు అని చెప్పండి.',
    bill: (p, a, d) => `${p}. మీ బిల్ ${a} రూపాయలు. చివరి తేదీ ${d}. ${a} రూపాయలు చెల్లించాలా? నిర్ధారించడానికి అవును అని చెప్పండి.`,
    done: a => `డెమో చెల్లింపు పూర్తైంది. ${a} రూపాయలు చెల్లించబడ్డాయి.`,
    noHear: 'స్పష్టంగా వినిపించలేదు. దయచేసి ఫోన్ దగ్గరగా మాట్లాడండి.',
    manual: 'దయచేసి బటన్లు వాడండి.',
    notFound: 'ఈ ఖాతా నంబర్ దొరకలేదు. మళ్లీ చెప్పండి.',
    voiceOff: 'ఇక్కడ వాయిస్ అందుబాటులో లేదు. దయచేసి బటన్లు వాడండి.',
    paused: 'సెషన్ ఆపబడింది. ఎలాంటి చెల్లింపు జరగలేదు.',
    cancelled: 'రద్దు చేయబడింది. ఎలాంటి చెల్లింపు జరగలేదు.',
    lbl: { elec: 'కరెంట్ బిల్', water: 'నీటి బిల్', mob: 'మొబైల్ రీఛార్జ్', yes: 'అవును', no: 'కాదు',
      confirm: 'నిర్ధారించు', cancel: 'రద్దు', again: 'మళ్లీ ప్రయత్నించు', replay: 'మళ్లీ వినండి', start: 'మొదటినుండి',
      prog: ['ఖాతా', 'నిర్ధారణ', 'చెల్లింపు'], sms: 'అనుకరణ SMS – డెమో మాత్రమే, సందేశం పంపలేదు', listen: 'వింటున్నాను…' } }
};

// Mock data. Account numbers are 7 digits.
const BILLS = {
  '4529103': { svc: 'elec', provider: 'Demo Power Company', amt: 640, due: '30 Nov' },
  '1234567': { svc: 'water', provider: 'Demo Water Board', amt: 210, due: '2 Dec' },
  '7654321': { svc: 'mob', provider: 'Demo Mobile Recharge', amt: 299, due: '1 Dec' }
};

// Words that mean digits (English, Hindi, Kannada, Telugu, romanised).
const NUM = {
  0: 'zero shunya sonne sunna', 1: 'one ek ondu okati', 2: 'two do eradu rendu', 3: 'three teen mooru moodu',
  4: 'four char chaar naalku naalugu', 5: 'five paanch panch aidu', 6: 'six chhe chah aaru', 7: 'seven saat elu edu',
  8: 'eight aath entu enimidi', 9: 'nine nau ombattu tommidi'
};
const WORD2DIGIT = {};
Object.entries(NUM).forEach(([d, ws]) => ws.split(' ').forEach(w => (WORD2DIGIT[w] = d)));
const YES = ['yes', 'ok', 'okay', 'haudu', 'haan', 'han', 'avunu', 'ಹೌದು', 'हाँ', 'हां', 'అవును', 'సరే', 'ಸರಿ', 'सही'];
const NO = ['no', 'illa', 'nahi', 'nahin', 'kadu', 'ಇಲ್ಲ', 'नहीं', 'కాదు', 'లేదు'];
const WATER = ['water', 'neeru', 'paani', 'pani', 'neellu', 'ನೀರು', 'ನೀರಿನ', 'पानी', 'నీరు', 'నీటి'];
const MOB = ['recharge', 'mobile', 'phone', 'ರೀಚಾರ್ಜ್', 'ಮೊಬೈಲ್', 'रिचार्ज', 'मोबाइल', 'రీఛార్జ్', 'మొబైల్'];
const ELEC = ['electricity', 'bijli', 'current', 'vidyut', 'light', 'bill', 'ವಿದ್ಯುತ್', 'ಕರೆಂಟ್', 'बिजली', 'కరెంట్', 'బిల్', 'ಬಿಲ್', 'बिल'];

const $ = id => document.getElementById(id);
const S = { lang: null, step: 'lang', svc: null, digits: '', fails: 0, last: '', manual: false,
  listening: false, rec: null, t6: null, t15: null, denied: false };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const TTS = 'speechSynthesis' in window;
const t = () => L[S.lang];

// ---------- helpers ----------
function normalise(text) {
  // Convert Devanagari, Kannada and Telugu numerals to ASCII digits.
  return text.toLowerCase().replace(/[\u0966-\u096f\u0ce6-\u0cef\u0c66-\u0c6f]/g, ch => {
    const c = ch.charCodeAt(0);
    return c >= 0x0ce6 ? c - 0x0ce6 : c >= 0x0c66 ? c - 0x0c66 : c - 0x0966;
  });
}
function parseDigits(text) {
  const tokens = normalise(text).replace(/[,.\-]/g, ' ').split(/\s+/);
  let out = '', mult = 1;
  tokens.forEach(w => {
    if (['double', 'dabal', 'dubal'].includes(w)) mult = 2;
    else if (['triple', 'tripal'].includes(w)) mult = 3;
    else if (/^\d+$/.test(w)) { out += w.length === 1 ? w.repeat(mult) : w; mult = 1; }
    else if (WORD2DIGIT[w] !== undefined) { out += WORD2DIGIT[w].repeat(mult); mult = 1; }
  });
  return out;
}
const hasWord = (text, list) => list.some(w => normalise(text).includes(w));
function intent(text) {
  if (hasWord(text, WATER)) return 'water';
  if (hasWord(text, MOB)) return 'mob';
  if (hasWord(text, ELEC)) return 'elec';
  return null;
}
function yesNo(text) {
  const tokens = normalise(text).split(/\s+/);
  if (tokens.some(w => NO.includes(w))) return 'no';
  if (tokens.some(w => YES.includes(w))) return 'yes';
  return null;
}
const voiceOn = () => !!SR && !S.denied && !S.manual;
const spokenDigits = () => S.digits.split('').join(', ');

// ---------- speech output ----------
function say(text) {
  S.last = text;
  $('bubble').textContent = text;
  stopListening();
  const next = () => { if (voiceOn() && ['service', 'account', 'confirmAcct', 'bill'].includes(S.step)) listen(); };
  if (!TTS) { next(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = t().code;
  u.rate = 0.85;
  u.onend = next;
  u.onerror = next;
  speechSynthesis.speak(u);
}

// ---------- speech input ----------
function clearTimers() { clearTimeout(S.t6); clearTimeout(S.t15); }
function stopListening() {
  clearTimers();
  S.listening = false;
  if (S.rec) { S.rec.onend = null; try { S.rec.abort(); } catch (e) {} S.rec = null; }
  $('mic').classList.remove('live');
  $('status').textContent = '';
}
function listen() {
  if (!voiceOn() || S.listening) return;
  const r = new SR();
  r.lang = t().code;
  r.interimResults = false;
  r.maxAlternatives = 3;
  r.onresult = e => {
    clearTimers();
    const res = e.results[0];
    const text = res[0].transcript;
    $('status').textContent = '“' + text + '”';
    S.listening = false;
    handleSpeech(text, res[0].confidence);
  };
  r.onerror = e => {
    if (['not-allowed', 'service-not-allowed', 'language-not-supported'].includes(e.error)) {
      S.denied = true;
      stopListening();
      showBanner();
      render();
    }
  };
  r.onend = () => { S.listening = false; $('mic').classList.remove('live'); };
  S.rec = r;
  S.listening = true;
  $('mic').classList.add('live');
  $('status').textContent = t().lbl.listen;
  try { r.start(); } catch (e) { S.listening = false; }
  S.t6 = setTimeout(() => { if (S.listening) say(S.last); }, 6000);       // gentle re-prompt
  S.t15 = setTimeout(pauseSession, 15000);                                 // safe pause, no transaction
}
function pauseSession() {
  stopListening();
  S.manual = true;
  $('bubble').textContent = t().paused;
  S.last = t().paused;
  render();
}

// ---------- flow ----------
const HELP = {
  en: 'Help: pick a language, say "electricity bill", then say the 7-digit account number. Demo account: 4529103.',
  kn: 'ಸಹಾಯ: "ವಿದ್ಯುತ್ ಬಿಲ್" ಎಂದು ಹೇಳಿ, ನಂತರ ಏಳು ಅಂಕೆಗಳ ಖಾತೆ ಸಂಖ್ಯೆ ಹೇಳಿ. "ಮತ್ತೆ" ಎಂದರೆ ಮತ್ತೊಮ್ಮೆ ಹೇಳುತ್ತೇನೆ. ಡೆಮೊ ಖಾತೆ: 4529103.',
  hi: 'मदद: "बिजली बिल" बोलिए, फिर सात अंकों का खाता नंबर बोलिए। "दोबारा" बोलने पर मैं फिर दोहराऊँगा। डेमो खाता: 4529103।',
  te: 'సహాయం: "కరెంట్ బిల్" అని చెప్పండి, తర్వాత ఏడు అంకెల ఖాతా నంబర్ చెప్పండి. "మళ్లీ" అంటే మళ్లీ చెబుతాను. డెమో ఖాతా: 4529103.'
};
function showHelp() {
  if (!S.lang) { $('bubble').textContent = HELP.en; return; }
  const keep = S.last;
  say(HELP[S.lang]);
  S.last = keep;   // replay still repeats the current question
}
// Global voice commands that work at every step.
function command(text) {
  const n = normalise(text);
  const has = list => list.some(w => n.includes(w));
  if (has(['help', 'madad', 'sahaya', 'ಸಹಾಯ', 'मदद', 'సహాయం'])) return showHelp;
  if (has(['start over', 'restart', 'shuru', 'modalu', 'ಮೊದಲಿನಿಂದ', 'दोबारा शुरू', 'మొదటినుండి'])) return startOver;
  if (has(['repeat', 'dobara', 'matte', 'malli', 'ಮತ್ತೆ', 'दोबारा', 'మళ్లీ'])) return () => say(S.last);
  return null;
}
function handleSpeech(text, conf) {
  if (conf !== undefined && conf > 0 && conf < 0.35) return fail();
  const cmd = command(text);
  if (cmd) return cmd();
  if (S.step === 'service') {
    const svc = intent(text);
    return svc ? chooseService(svc) : fail();
  }
  if (S.step === 'account') {
    const d = parseDigits(text);
    return d ? addDigits(d) : fail();
  }
  if (S.step === 'confirmAcct') {
    const a = yesNo(text);
    if (a === 'yes') return lookup();
    if (a === 'no') { S.digits = ''; setStep('account'); return say(t().acct); }
    return fail();
  }
  if (S.step === 'bill') {
    const a = yesNo(text);
    if (a === 'yes') return pay();
    if (a === 'no') return cancel();
    return fail();   // silence, unclear or unrelated speech never pays
  }
}
function fail() {
  S.fails++;
  if (S.fails >= 2) {   // two failures: this step switches to manual buttons
    S.manual = true;
    showBanner();
    render();
    return say(t().noHear + ' ' + t().manual);
  }
  say(t().noHear);
}
function setStep(step) { S.step = step; S.fails = 0; S.manual = !SR || S.denied ? true : false; render(); }
function chooseService(svc) { S.svc = svc; setStep('account'); say(t().acct); }
function addDigits(d) {
  S.digits = (S.digits + d).slice(0, 7);
  render();
  if (S.digits.length === 7) { setStep('confirmAcct'); say(t().heard + spokenDigits() + '. ' + t().ask); }
  else listen();
}
function lookup() {
  const b = BILLS[S.digits];
  if (!b || b.svc !== S.svc) { S.digits = ''; setStep('account'); return say(t().notFound); }
  setStep('bill');
  say(t().bill(b.provider, b.amt, b.due));
}
function cancel() { stopListening(); S.digits = ''; setStep('service'); say(t().cancelled + ' ' + t().greet); }
function loadHist() { try { return JSON.parse(localStorage.getItem('bs_hist') || '[]'); } catch (e) { return []; } }
function saveHist(x) {
  try { localStorage.setItem('bs_hist', JSON.stringify([x, ...loadHist()].slice(0, 5))); } catch (e) { /* storage blocked: ignore */ }
}
function pay() {
  const b = BILLS[S.digits];
  S.ref = 'DEMO-' + Math.floor(1000 + Math.random() * 9000);
  saveHist({ ref: S.ref, amt: b.amt, provider: b.provider, at: new Date().toLocaleString() });
  setStep('done');
  say(t().done(b.amt));
}

// ---------- rendering ----------
function showBanner() {
  const b = $('banner');
  if (!SR || S.denied) { b.hidden = false; b.textContent = t().voiceOff; }
  else b.hidden = true;
}
function btn(label, cls, fn) {
  const b = document.createElement('button');
  b.textContent = label;
  if (cls) b.className = cls;
  b.onclick = fn;
  return b;
}
function renderLangs() {
  $('langs').innerHTML = '';
  Object.keys(L).forEach(k => {
    const b = btn(L[k].name, S.lang === k ? 'on' : '', () => startFlow(k));
    $('langs').appendChild(b);
  });
}
function renderProgress() {
  const stage = { lang: -1, service: 0, account: 0, confirmAcct: 0, bill: 1, done: 2 }[S.step];
  $('progress').innerHTML = '';
  (S.lang ? t().lbl.prog : ['Account', 'Confirm', 'Pay']).forEach((p, i) => {
    const li = document.createElement('li');
    li.textContent = p;
    li.className = i < stage || S.step === 'done' ? 'done' : i === stage ? 'on' : '';
    $('progress').appendChild(li);
  });
}
function keypad() {
  const wrap = document.createElement('div');
  const show = document.createElement('div');
  show.className = 'digits';
  show.textContent = S.digits.padEnd(7, '•').split('').join(' ');
  const keys = document.createElement('div');
  keys.className = 'keys';
  [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓'].forEach(k => {
    keys.appendChild(btn(k, '', () => {
      if (k === '⌫') { S.digits = S.digits.slice(0, -1); render(); }
      else if (k === '✓') { if (S.digits.length === 7) { setStep('confirmAcct'); say(t().heard + spokenDigits() + '. ' + t().ask); } }
      else addDigits(String(k));
    }));
  });
  const demo = Object.keys(BILLS).find(k => BILLS[k].svc === S.svc);
  const fill = btn('🧪 Demo account ' + demo, 'ghost', () => { S.digits = ''; addDigits(demo); });
  wrap.append(show, keys, fill);
  return wrap;
}
function yesNoButtons(onYes, onNo, yesLabel, noLabel) {
  const g = document.createElement('div');
  g.className = 'grid2';
  g.append(btn(yesLabel, 'yes', onYes), btn(noLabel, 'no', onNo));
  return g;
}
function renderHome(p) {
  const tip = document.createElement('div');
  tip.className = 'sms';
  tip.innerHTML = '<small>Demo accounts</small>4529103 electricity · 1234567 water · 7654321 mobile recharge';
  p.appendChild(tip);
  const h = loadHist();
  if (!h.length) return;
  const card = document.createElement('div');
  card.className = 'bill';
  card.innerHTML = '<small>Recent demo payments (this browser only)</small>' +
    h.map(x => `<div style="font-size:18px">₹${x.amt} · ${x.provider} · ${x.ref}<br>${x.at}</div>`).join('');
  p.appendChild(card);
}
function render() {
  renderLangs();
  renderProgress();
  $('mic').disabled = !voiceOn() || S.step === 'lang' || S.step === 'done';
  const p = $('panel');
  p.innerHTML = '';
  if (S.step === 'lang') return renderHome(p);
  const lb = t().lbl;
  if (S.step === 'service') {
    ['elec', 'water', 'mob'].forEach(k => p.appendChild(btn((k === 'elec' ? '💡 ' : k === 'water' ? '💧 ' : '📱 ') + lb[k], 'svc', () => chooseService(k))));
  } else if (S.step === 'account') {
    p.appendChild(keypad());
  } else if (S.step === 'confirmAcct') {
    const d = document.createElement('div');
    d.className = 'digits';
    d.textContent = S.digits.split('').join(' ');
    p.append(d, yesNoButtons(lookup, () => { S.digits = ''; setStep('account'); say(t().acct); }, lb.yes, lb.no));
  } else if (S.step === 'bill') {
    const b = BILLS[S.digits];
    const card = document.createElement('div');
    card.className = 'bill';
    card.innerHTML = `${b.provider}<br><b>₹${b.amt}</b><br>${b.due}`;
    p.append(card, yesNoButtons(pay, cancel, lb.confirm, lb.cancel));
  } else if (S.step === 'done') {
    const b = BILLS[S.digits];
    const tick = document.createElement('div');
    tick.className = 'tick';
    tick.textContent = '✔';
    const sms = document.createElement('div');
    sms.className = 'sms';
    sms.innerHTML = `<small>${lb.sms}</small>Bhashasetu: ₹${b.amt} paid to ${b.provider}, account ending ${S.digits.slice(-4)}. Ref ${S.ref}.`;
    p.append(tick, sms, btn(lb.start, '', startOver));
  }
  if (S.manual && S.step !== 'done' && S.step !== 'lang' && SR && !S.denied) {
    p.appendChild(btn('🎤 ' + lb.again, '', () => { S.manual = false; S.fails = 0; render(); listen(); }));
  }
}

// ---------- start / reset ----------
function startFlow(lang) {
  speechSynthesis && speechSynthesis.cancel();
  stopListening();
  S.lang = lang; S.svc = null; S.digits = '';
  $('replay').textContent = t().lbl.replay;
  $('startOver').textContent = t().lbl.start;
  setStep('service');
  showBanner();
  say(t().greet);
}
function startOver() {
  TTS && speechSynthesis.cancel();
  stopListening();
  Object.assign(S, { lang: null, step: 'lang', svc: null, digits: '', fails: 0, last: '', manual: false });
  $('replay').textContent = 'Replay';
  $('startOver').textContent = 'Start over';
  $('bubble').textContent = 'Choose your language · ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ · भाषा चुनें · భాష ఎంచుకోండి';
  $('banner').hidden = !(!SR);
  if (!SR) $('banner').textContent = 'Voice is not available in this browser. Buttons work everywhere.';
  render();
}
$('mic').onclick = () => (S.listening ? stopListening() : listen());
$('replay').onclick = () => S.last && say(S.last);
$('startOver').onclick = startOver;
$('help').onclick = showHelp;
startOver();
