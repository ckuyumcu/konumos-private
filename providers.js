'use strict';
const providers = {
  Perplexity: {hosts: ['www.perplexity.ai','perplexity.ai'], url: 'https://www.perplexity.ai/', mode: 'Perplexity’de yeni Incognito oturumu açın. Göndermeden önce “You’re incognito” göstergesini kontrol edin.', check: 'Perplexity ekranında Incognito göstergesini gördüm.'},
  Codex: {hosts: [], url: null, mode: 'Codex komut satırı için paketteki codex_private.py başlatıcısını açın. Kurulu hesabı ve geçici oturum seçeneğini kullanır. Normal masaüstü sohbetleri ayrı çalışır.', check: 'Geçici başlatıcıyı açtım.'},
  Kimi: {hosts: ['www.kimi.com','kimi.com','www.kimi.ai','kimi.ai'], url: 'https://www.kimi.com/', mode: 'Kimi uygulamasında veya web hesabınızda çalışır. Bu sürüm Kimi için doğrulanmış bir geçmişsiz sohbet sunmuyor. Normal sohbet Kimi geçmişinde kalabilir.', check: 'Kimi’de normal sohbet kullanıyorum. Soru geçmişte kalabilir.'},
  Gemini: {hosts: ['gemini.google.com'], url: 'https://gemini.google.com/app', mode: 'Kişisel hesabınızda yeni bir geçici sohbet açın. Geçici sohbet işaretini kontrol edin. Bu seçenek iş veya okul hesabında sunulmayabilir.', check: 'Gemini ekranında geçici sohbetin açık olduğunu gördüm.'},
  Grok: {hosts: ['grok.com'], url: 'https://grok.com/', mode: 'Grok.com üzerinde yeni bir Private Chat açın ve özel sohbet göstergesini kontrol edin.', check: 'Grok ekranında Private Chat göstergesini gördüm.'},
  Claude: {hosts: ['claude.ai'], url: 'https://claude.ai/new', mode: 'Proje dışında yeni bir Incognito chat açın. Claude ekranında gizli sohbet göstergesini kontrol edin.', check: 'Claude ekranında Incognito chat göstergesini gördüm.'},
  ChatGPT: {hosts: ['chatgpt.com'], url: 'https://chatgpt.com/', mode: 'Yeni bir Geçici Sohbet açın. Geçici sohbet göstergesini kontrol edin.', check: 'ChatGPT ekranında Geçici Sohbet göstergesini gördüm.'}
};
function toolForUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' || parsed.port) return null;
    return Object.keys(providers).find(k => providers[k].hosts.includes(parsed.hostname)) || null;
  } catch { return null; }
}
if (typeof module !== 'undefined') module.exports = {providers, toolForUrl};