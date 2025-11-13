# 🧹 Site Cleaner Extension

A simple browser extension that completely cleans a website’s stored data — including cookies, cache, localStorage, IndexedDB, history, and service workers — for the current or selected tab.

## 🚀 Features
- Removes all cookies for the active domain (and optionally third-party frames)  
- Clears localStorage, sessionStorage, IndexedDB, CacheStorage  
- Unregisters service workers and unsubscribes from push notifications  
- Deletes browsing history for the site  
- Optionally reloads the page after cleanup  

## ⚙️ Usage
1. Install the extension in Chrome or a Chromium-based browser.  
2. Click the extension icon on a site.  
3. Choose cleanup options (cookies, cache, history, etc.).  
4. Run cleanup — the site data will be wiped instantly.  

## 🧩 Technical Notes
- Uses `chrome.cookies`, `chrome.browsingData`, `chrome.history`, and `chrome.scripting` APIs.  
- Core logic in `background.js` handles all cleanup and messaging.  

## 📜 Permissions
Requires:  
`cookies`, `browsingData`, `tabs`, `history`, `scripting`, `webNavigation`