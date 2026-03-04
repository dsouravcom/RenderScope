import { defineConfig } from "wxt";

export default defineConfig({
    modules: ["@wxt-dev/module-react"],
    manifest: {
        name: "RenderScope: SSR vs CSR Viewer",
        description:
            "Compare Client Side and Server Side Rendering in Desktop, Tablet, and Mobile views.",
        permissions: [
            "activeTab",
            "declarativeNetRequest",
            "tabs",
            "contextMenus",
        ],
        host_permissions: ["<all_urls>"],
    },
    zip: {
        excludeSources: ["screenshots/**"],
    },
});
