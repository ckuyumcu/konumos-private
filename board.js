'use strict';
const byId = id => document.getElementById(id);
const question = byId('question'), answer = byId('answer'), confirmMode = byId('confirm');
const ext = location.protocol === 'chrome-extension:' && !!globalThis.chrome?.runtime?.id;
let active = 'Codex', armed = null, boundTab = null, locked = false;
let generation = 0;
const results = new Map(), drafts = new Map();
function tell(message) { byId('status').textContent = message; }
function disarm() { armed = null; boundTab = null; confirmMode.checked = false; }
function lockQuestion() { locked = true; question.readOnly = true; }
function renderAnswers() {
  byId('results').replaceChildren();
  for (const [name, text] of results) {
    const item = document.createElement('article');
    const h = document.createElement('h3'), p = document.createElement('p');
    h.textContent = name; p.textContent = text;
    item.append(h,p); byId('results').append(item);
  }
  byId('count').textContent = results.size + ' yanıt';
}
function choose(name) {
  drafts.set(active, answer.value);
  active = name; disarm();
  const p = providers[name]; byId('name').textContent = name;
  byId('mode').textContent = p.mode; byId('confirmText').textContent = p.check;
  const link = byId('visit'); link.hidden = !p.url;
  if (p.url) link.href = p.url; else link.removeAttribute('href');
  byId('arm').hidden = !ext || !p.url;
  byId('help').textContent = ext && p.url ?
    'Eklentiyle aktarım için resmi sekmede mesaj alanına sağ tıklayıp “Konumos · soruyu yerleştir”i seçin. Kontrol edip Gönder’e basın. Yanıtı seçip sağ tıkla masaya alın.' :
    'Soruyu açık uygulamanıza yapıştırıp gönderin. Yanıtın istediğiniz bölümünü kopyalayıp aşağıya yapıştırın.';
  byId('answerLabel').textContent = name + ' yanıtı';
  answer.value = drafts.get(name) || '';
  for (const b of byId('providers').children) b.setAttribute('aria-pressed', String(b.textContent === name));
  tell('');
}
function valid() {
  if (!question.value.trim()) { tell('Önce sorunuzu yazın.'); question.focus(); return false; }
  if (!confirmMode.checked) { tell('Önce seçtiğiniz uygulamada oturum türünü kontrol edin.'); confirmMode.focus(); return false; }
  return true;
}
function collect(name,text) {
  if (!text.trim()) return false;
  results.set(name,text.trim()); renderAnswers();
  drafts.delete(name); if (name === active) answer.value = '';
  tell(name + ' yanıtı bu oturuma eklendi.'); return true;
}
function clearSession() {
  generation++; results.clear(); drafts.clear(); disarm(); locked = false;
  question.readOnly = false; question.value = ''; answer.value = ''; renderAnswers();
  choose('Codex'); tell('Oturum kapatıldı. Yeni bir soru yazabilirsiniz.');
}
for (const key of Object.keys(providers)) {
  const b = document.createElement('button'); b.textContent = key;
  b.addEventListener('click', () => choose(key)); byId('providers').append(b);
}
byId('copy').onclick = async () => {
  if (!valid()) return;
  const token = generation;
  try {
    await navigator.clipboard.writeText(question.value.trim());
    if (token !== generation) return;
    lockQuestion(); tell('Soru panoya kopyalandı. Seçtiğiniz sohbet alanına yapıştırın.');
  } catch {
    if (token !== generation) return;
    lockQuestion(); question.focus(); question.select();
    tell('Tarayıcı panoya izin vermedi. Seçili soruyu Ctrl+C veya ⌘C ile kopyalayın.');
  }
};
byId('arm').onclick = () => {
  if (!valid()) return; lockQuestion(); armed = active; boundTab = null;
  tell(active + ' için hazır. İlgili sekmenin mesaj alanında sağ tık menüsünü kullanın.');
};
confirmMode.onchange = () => { if (!confirmMode.checked) { armed = null; boundTab = null; } };
byId('save').onclick = () => {
  if (!valid()) return;
  if (!answer.value.trim()) { tell('Önce seçili yanıtı yapıştırın.'); answer.focus(); return; }
  lockQuestion(); collect(active,answer.value);
};
byId('reset').onclick = () => {
  if ((question.value || answer.value || results.size) && !window.confirm('Masadaki soru ve yanıtlar kaldırılsın mı?')) return;
  clearSession(); question.focus();
};
if (ext) chrome.runtime.onMessage.addListener((msg,sender,reply) => {
  if (sender.id !== chrome.runtime.id || sender.tab || !msg || msg.to !== 'board') return;
  if (!armed || msg.provider !== armed || !confirmMode.checked || !locked) { reply({ok:false}); return; }
  if (msg.action === 'request' && (boundTab === null || boundTab === msg.tabId)) {
    boundTab = msg.tabId; reply({ok:true,text:question.value.trim()}); return;
  }
  if (msg.action === 'answer' && boundTab === msg.tabId) {
    reply({ok:collect(armed,msg.text)}); return;
  }
  reply({ok:false});
});
window.addEventListener('pagehide',clearSession);
clearSession(); tell('');