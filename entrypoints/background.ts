const CONTEXT_MENU_ID = "open-in-render-scope";

export default defineBackground(() => {
    chrome.runtime.onInstalled.addListener(() => {
        chrome.contextMenus.create({
            id: CONTEXT_MENU_ID,
            title: "Open with RenderScope",
            contexts: ["page", "link"],
        });

        chrome.declarativeNetRequest.updateDynamicRules({
            removeRuleIds: [1],
            addRules: [
                {
                    id: 1,
                    priority: 1,
                    action: {
                        type: "modifyHeaders" as chrome.declarativeNetRequest.RuleActionType,
                        responseHeaders: [
                            {
                                header: "X-Frame-Options",
                                operation:
                                    "remove" as chrome.declarativeNetRequest.HeaderOperation,
                            },
                            {
                                header: "Content-Security-Policy",
                                operation:
                                    "remove" as chrome.declarativeNetRequest.HeaderOperation,
                            },
                            {
                                header: "Content-Security-Policy-Report-Only",
                                operation:
                                    "remove" as chrome.declarativeNetRequest.HeaderOperation,
                            },
                        ],
                    },
                    condition: {
                        resourceTypes: [
                            "sub_frame" as chrome.declarativeNetRequest.ResourceType,
                        ],
                    },
                },
            ],
        });
    });

    chrome.contextMenus.onClicked.addListener((info, tab) => {
        if (info.menuItemId === CONTEXT_MENU_ID) {
            const urlToOpen = info.linkUrl || info.pageUrl;
            if (urlToOpen) {
                const viewerUrl = chrome.runtime.getURL(
                    `/render.html?url=${encodeURIComponent(urlToOpen)}`,
                );
                chrome.tabs.create({ url: viewerUrl });
            }
        }
    });
});
