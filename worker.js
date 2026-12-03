'use strict';
importScripts('providers.js');
const boardUrl = chrome.runtime.getURL('index.html');
const domains = Object.values(providers).flatMap(p => p.hosts.map(host => 'https://' + host + '/*'));
const insertId = 'konumos-insert', answerId = 'konumos-answer';
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({id:insertId,title:'Konumos · soruyu yerleştir',contexts:['editable'],documentUrlPatterns:domains});
    chrome.contextMenus.create({id:answerId,title:'Konumos · seçili yanıtı masaya al',contexts:['selection'],documentUrlPatterns:domains});
  });
});
chrome.action.onClicked.addListener(async () => {
  const tabs = await chrome.runtime.getContexts({contextTypes:['TAB'],documentUrls:[boardUrl]});
  if (tabs.length) {
    await chrome.tabs.update(tabs[0].tabId,{active:true});
    await chrome.windows.update(tabs[0].windowId,{focused:true});
  } else await chrome.tabs.create({url:boardUrl});
});
// Only called for an explicit action in the context menu, in the top frame.
function insertInEditor(text, expectedHost) {
  if (location.hostname !== expectedHost) return false;
  const el = document.activeElement;
  if (el instanceof HTMLTextAreaElement && !el.disabled && !el.readOnly && !el.value.trim()) {
    el.setRangeText(text,0,el.value.length,'end');
    el.dispatchEvent(new Event('input',{bubbles:true}));
    return el.value === text;
  }
  if (!(el instanceof HTMLElement) || !el.isContentEditable || el.innerText.trim()) return false;
  // Native editing events also update the state of React/ProseMirror-based editors.
  const ok = document.execCommand('insertText',false,text);
  return ok && el.innerText.trim().replace(/\r\n/g,'\n') === text.trim().replace(/\r\n/g,'\n');
}
async function badge(id,ok) {
  await chrome.action.setBadgeBackgroundColor({tabId:id,color:ok?'#275944':'#8f471e'});
  await chrome.action.setBadgeText({tabId:id,text:ok?'OK':'?'});
  await chrome.action.setTitle({tabId:id,title:ok?'Konumos · Aktarım başarılı':'Konumos · Masayı açın, tek masa kullanın, oturumu hazırlayın veya elle yapıştırın.'});
}
async function transfer(info,tab) {
  const provider = toolForUrl(info.pageUrl);
  if (!provider || !tab?.id || info.frameId > 0 || ![insertId,answerId].includes(info.menuItemId)) return;
  const boards = await chrome.runtime.getContexts({contextTypes:['TAB'],documentUrls:[boardUrl]});
  if (boards.length !== 1) return badge(tab.id,false);
  const selection = info.menuItemId === answerId;
  if (selection && !info.selectionText?.trim()) return badge(tab.id,false);
  const response = await chrome.runtime.sendMessage({to:'board',action:selection?'answer':'request',
    provider,tabId:tab.id,text:selection?info.selectionText:undefined});
  if (!response?.ok) return badge(tab.id,false);
  if (selection) return badge(tab.id,true);
  const injected = await chrome.scripting.executeScript({target:{tabId:tab.id,frameIds:[0]},
    func:insertInEditor,args:[response.text,new URL(info.pageUrl).hostname]});
  return badge(tab.id,injected[0]?.result === true);
}
chrome.contextMenus.onClicked.addListener((info,tab) => {
  transfer(info,tab).catch(() => { if (tab?.id) badge(tab.id,false).catch(() => {}); });
});