export default defineContentScript({
    matches: ["<all_urls>"],
    allFrames: true,
    main() {
        if (window.top !== window.self) {
            // Hide scrollbars gracefully when rendered inside RenderScope iframes
            const style = document.createElement("style");
            style.textContent = `
        ::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
        * { scrollbar-width: none !important; }
      `;
            document.documentElement.appendChild(style);
        }
    },
});
