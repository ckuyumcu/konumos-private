const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {providers,toolForUrl} = require('./providers.js');
test('each web integration is scoped to its own official HTTPS hosts',()=>{
  for (const [name,p] of Object.entries(providers)) {
    for (const host of p.hosts) assert.equal(toolForUrl('https://'+host+'/c/example'),name);
  }
  for (const url of ['https://claude.ai.example.org/','http://grok.com/','https://grok.com:4433/','file:///demo','invalid']) assert.equal(toolForUrl(url),null);
});
test('seven workflows including Perplexity with explicit privacy controls',()=>{
  assert.equal(Object.keys(providers).length,7);
  assert.match(providers.Kimi.check,/normal sohbet/);
  assert.equal(providers.Codex.url,null);
  assert.equal(toolForUrl('https://www.perplexity.ai/'), 'Perplexity');
  assert.match(providers.Perplexity.check,/Incognito/);
});
test('minimal gesture-based extension permissions; no persisted conversation access',()=>{
  const manifest=require('./manifest.json');
  assert.deepEqual(manifest.permissions.sort(),['activeTab','contextMenus','scripting']);
  assert.equal(manifest.host_permissions,undefined);
  assert.equal(manifest.content_scripts,undefined);
  for (const file of ['board.js','worker.js']) assert.doesNotMatch(fs.readFileSync(__dirname+'/'+file,'utf8'),/localStorage|sessionStorage|indexedDB|chrome\.storage|fetch\(|XMLHttpRequest/);
});

test('context-menu transfer rejects unsupported origins and frames and binds the selected provider', async () => {
  const vm = require('node:vm');
  const messages = [], badges = [], injected = [];
  const listen = {addListener() {}};
  let boardCount = 1;
  const chrome = {
    runtime: {
      getURL: name => 'chrome-extension://test/' + name,
      getContexts: async () => Array(boardCount).fill({tabId:7}),
      onInstalled: listen,
      sendMessage: async message => {
        messages.push(message);
        return {ok:true,text:'Synthetic question'};
      }
    },
    contextMenus: {onClicked:listen},
    action: {onClicked:listen,setBadgeText:async value=>badges.push(value.text),
      setTitle:async()=>{},setBadgeBackgroundColor:async()=>{}},
    scripting: {executeScript:async request=>{injected.push(request);return [{result:true}];}}
  };
  const ctx = vm.createContext({importScripts(){}, providers, toolForUrl, URL, chrome});
  vm.runInContext(fs.readFileSync(__dirname+'/worker.js','utf8'),ctx);
  const insert = {menuItemId:'konumos-insert',pageUrl:'https://grok.com/',frameId:0};
  const tab = {id:15};
  await ctx.transfer({...insert,pageUrl:'https://example.org/'},tab);
  await ctx.transfer({...insert,frameId:1},tab);
  assert.equal(messages.length,0);
  await ctx.transfer(insert,tab);
  assert.equal(messages[0].provider,'Grok');
  assert.equal(messages[0].tabId,15);
  assert.deepEqual(Array.from(injected[0].args),['Synthetic question','grok.com']);
  assert.equal(injected[0].target.tabId,15);
  await ctx.transfer({...insert,menuItemId:'konumos-answer',selectionText:'chosen words'},tab);
  assert.equal(messages[1].text,'chosen words');
  assert.equal(injected.length,1);
  boardCount = 2;
  await ctx.transfer(insert,tab);
  assert.equal(messages.length,2);
  assert.deepEqual(badges,['OK','OK','?']);
});
