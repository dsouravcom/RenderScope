export default defineBackground(() => {
    chrome.runtime.onInstalled.addListener(() => {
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
});
