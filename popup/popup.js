function isHttpLike(url) {
    return /^https?:\/\//i.test(url);
}

async function getActiveTab() {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    return tabs[0];
}

(async () => {
    const tab = await getActiveTab();
    const domainElement = document.getElementById("domain");

    if (tab && tab.url && isHttpLike(tab.url)) {
        try {
            const u = new URL(tab.url);

            domainElement.textContent = `Current site: ${u.hostname}`;
        } catch (e) {
            domainElement.textContent = "Current site: undefined";
        }
    } else {
        domainElement.textContent = "Open any site with http/https";
    }
})();

document.getElementById("run").addEventListener("click", async () => {
    const btn = document.getElementById("run");
    const resElement = document.getElementById("result");

    const includeThirdParty = document.getElementById("includeThirdParty").checked;
    const removeHistory = document.getElementById("removeHistory").checked;

    const reloadAfter = document.getElementById("reloadAfter").checked;
    const clearHttpCache = document.getElementById("clearHttpCache").checked;

    btn.disabled = true;
    resElement.textContent = "Reseting...";

    const resp = await chrome.runtime.sendMessage({
        type: "CLEAN_SITE",
        options: { includeThirdParty, removeHistory, reloadAfter, clearHttpCache }
    });

    if (!resp || !resp.ok) {
        resElement.textContent = "Error: " + (resp && resp.error ? resp.error : "undefined");
        btn.disabled = false;

        return;
    }

    const lines = [];
    const {
        origins, 
        hosts, 
        cookiesRemovedTotal,
        historyRemoved,
        pageCleanup
    } = resp;

    lines.push(`Finished!`);

    lines.push(`Origins cleared: ${origins.length}`);
    lines.push(`Hosts cleared (cookies): ${hosts.length}`);

    lines.push(`Deleted cookies: ${cookiesRemovedTotal}`);
    lines.push(`Deleted histories (URL): ${historyRemoved || 0}`);
    
    if (pageCleanup) {
        lines.push(`— localStorage cleared: ${pageCleanup.localStorageCleared ? "yes" : "no"}`);
        lines.push(`— sessionStorage cleared: ${pageCleanup.sessionStorageCleared ? "yes" : "no"}`);

        lines.push(`— IndexedDB deleted: ${pageCleanup.idbDeletedCount}`);
        lines.push(`— CacheStorage deleted: ${pageCleanup.cachesDeletedCount}`);

        lines.push(`— SW unregistered: ${pageCleanup.swUnregistered}`);
        lines.push(`— Push unsubscribed: ${pageCleanup.pushUnsubscribed}`);

        lines.push(`— Document cookies cleared: ${pageCleanup.docCookiesCleared}`);

        if (pageCleanup.errors && pageCleanup.errors.length) {
            lines.push(`Errors:`);
            pageCleanup.errors.slice(0, 4).forEach((e) => lines.push("• " + e));
        }
    }

    resElement.textContent = lines.join("\n");
    btn.disabled = false;
});