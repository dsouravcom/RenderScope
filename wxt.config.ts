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
        browser_specific_settings: {
            gecko: {
                id: "render-scope@renderscope.com",
                strict_min_version: "140.0",
                // @ts-expect-error: WXT types might not yet support this new Firefox field
                data_collection_permissions: {
                    required: ["none"],
                },
            },
        },
    },
    zip: {
        excludeSources: ["screenshots/**"],
    },
});
