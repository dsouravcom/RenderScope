import { useEffect, useState } from "react";
import importIconUrl from "/icon/96.png";
import "./App.css";

function App() {
    const [url, setUrl] = useState("");

    useEffect(() => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (
                tabs[0] &&
                tabs[0].url &&
                !tabs[0].url.startsWith("chrome://")
            ) {
                setUrl(tabs[0].url);
            }
        });

        // Match parent system theme
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        document.documentElement.setAttribute(
            "data-theme",
            mediaQuery.matches ? "dark" : "light",
        );

        const handler = (e: MediaQueryListEvent) => {
            document.documentElement.setAttribute(
                "data-theme",
                e.matches ? "dark" : "light",
            );
        };
        mediaQuery.addEventListener("change", handler);
        return () => mediaQuery.removeEventListener("change", handler);
    }, []);

    const handleAnalyze = () => {
        if (!url) return;
        let finalUrl = url;
        if (
            !finalUrl.startsWith("http://") &&
            !finalUrl.startsWith("https://")
        ) {
            finalUrl = "https://" + finalUrl;
        }
        const renderUrl = chrome.runtime.getURL(
            "/render.html?url=" + encodeURIComponent(finalUrl),
        );
        chrome.tabs.create({ url: renderUrl });
    };

    return (
        <div className="popup-container">
            <div className="card">
                <div className="header">
                    <div className="icon-wrapper">
                        <img
                            src={importIconUrl}
                            alt="RenderScope Icon"
                            width="24"
                            height="24"
                        />
                    </div>
                    <div>
                        <h1 className="title">RenderScope</h1>
                        <p className="subtitle">Launch dual-engine viewer</p>
                    </div>
                </div>

                <div className="content">
                    <div className="input-group">
                        <svg
                            viewBox="0 0 24 24"
                            width="16"
                            height="16"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="input-icon"
                        >
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://example.com"
                            className="url-input"
                        />
                    </div>

                    <button
                        onClick={handleAnalyze}
                        className="analyze-btn"
                        disabled={!url}
                    >
                        Launch Viewer
                        <svg
                            viewBox="0 0 24 24"
                            width="16"
                            height="16"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>

                <div className="footer">
                    <a
                        href="https://github.com/dsouravcom/ssr-csr-viewer-wxt"
                        target="_blank"
                        rel="noreferrer"
                        className="footer-link"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                        GitHub
                    </a>
                    <a
                        href="https://buymeacoffee.com/dsourav"
                        target="_blank"
                        rel="noreferrer"
                        className="footer-link coffee"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                            <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                            <line x1="6" y1="1" x2="6" y2="4"></line>
                            <line x1="10" y1="1" x2="10" y2="4"></line>
                            <line x1="14" y1="1" x2="14" y2="4"></line>
                        </svg>
                        Support
                    </a>
                </div>
            </div>
        </div>
    );
}

export default App;
