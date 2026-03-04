import { useEffect, useRef, useState } from "react";
import importIconUrl from "/icon/96.png";
import "./style.css";

const DEVICE_MAP = {
    desktop: {
        width: 1440,
        height: 900,
        name: "Desktop",
        icon: (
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
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
        ),
    },
    tablet: {
        width: 768,
        height: 1024,
        name: "Tablet",
        icon: (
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
                <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
        ),
    },
    mobile: {
        width: 414,
        height: 896,
        name: "Mobile",
        icon: (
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
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
        ),
    },
};

type DeviceType = keyof typeof DEVICE_MAP;

function App() {
    const [url, setUrl] = useState("");
    const [device, setDevice] = useState<DeviceType>("desktop");
    const [refreshKey, setRefreshKey] = useState(0);

    const [theme, setTheme] = useState<"light" | "dark">(() => {
        return window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const handleRefresh = () => {
        setRefreshKey((k) => k + 1);
    };

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const targetUrl = params.get("url");
        if (targetUrl) {
            setUrl(targetUrl);
        }
    }, []);

    if (!url) {
        return (
            <div className="empty-state">
                <div className="empty-icon">
                    <img
                        src={importIconUrl}
                        alt="RenderScope Icon"
                        width="48"
                        height="48"
                    />
                </div>
                <h2>No URL Provided</h2>
                <p>
                    Please launch RenderScope from the browser extension popup.
                </p>
            </div>
        );
    }

    return (
        <div className="app-container">
            <header className="floating-header">
                <div className="header-inner">
                    <div className="branding">
                        <img
                            src={importIconUrl}
                            alt="RenderScope Icon"
                            width="24"
                            height="24"
                        />
                        <span className="brand-name">RenderScope</span>
                    </div>

                    <div className="url-capsule">
                        <svg
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="url-icon"
                        >
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                        <input
                            type="text"
                            readOnly
                            value={url}
                            className="url-bar"
                            title={url}
                        />
                    </div>

                    <div className="controls">
                        <div className="device-group">
                            {Object.entries(DEVICE_MAP).map(([key, info]) => (
                                <button
                                    key={key}
                                    className={`icon-btn ${device === key ? "active" : ""}`}
                                    onClick={() => setDevice(key as DeviceType)}
                                    title={info.name}
                                >
                                    {info.icon}
                                </button>
                            ))}
                        </div>

                        <div className="action-group">
                            <button
                                className="icon-btn"
                                onClick={handleRefresh}
                                title="Reload Views"
                            >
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
                                    <polyline points="23 4 23 10 17 10"></polyline>
                                    <polyline points="1 20 1 14 7 14"></polyline>
                                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                                </svg>
                            </button>
                            <button
                                className="icon-btn"
                                onClick={toggleTheme}
                                title="Toggle Theme"
                            >
                                {theme === "light" ? (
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
                                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                                    </svg>
                                ) : (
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
                                        <circle cx="12" cy="12" r="5"></circle>
                                        <line
                                            x1="12"
                                            y1="1"
                                            x2="12"
                                            y2="3"
                                        ></line>
                                        <line
                                            x1="12"
                                            y1="21"
                                            x2="12"
                                            y2="23"
                                        ></line>
                                        <line
                                            x1="4.22"
                                            y1="4.22"
                                            x2="5.64"
                                            y2="5.64"
                                        ></line>
                                        <line
                                            x1="18.36"
                                            y1="18.36"
                                            x2="19.78"
                                            y2="19.78"
                                        ></line>
                                        <line
                                            x1="1"
                                            y1="12"
                                            x2="3"
                                            y2="12"
                                        ></line>
                                        <line
                                            x1="21"
                                            y1="12"
                                            x2="23"
                                            y2="12"
                                        ></line>
                                        <line
                                            x1="4.22"
                                            y1="19.78"
                                            x2="5.64"
                                            y2="18.36"
                                        ></line>
                                        <line
                                            x1="18.36"
                                            y1="5.64"
                                            x2="19.78"
                                            y2="4.22"
                                        ></line>
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="viewer-grid">
                <ViewerPane
                    title="Server-Side Rendering"
                    url={url}
                    device={device}
                    sandbox="allow-same-origin allow-popups allow-forms"
                    badge="JS Disabled"
                    badgeType="danger"
                    refreshKey={refreshKey}
                />
                <ViewerPane
                    title="Client-Side Rendering"
                    url={url}
                    device={device}
                    sandbox="allow-same-origin allow-popups allow-forms allow-scripts"
                    badge="JS Enabled"
                    badgeType="accent"
                    refreshKey={refreshKey}
                />
            </main>
        </div>
    );
}

function ViewerPane({
    title,
    url,
    device,
    sandbox,
    badge,
    badgeType,
    refreshKey,
}: any) {
    const [loading, setLoading] = useState(true);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const [dims, setDims] = useState({
        visualW: 0,
        visualH: 0,
        iframeW: 0,
        iframeH: 0,
        scale: 1,
    });

    useEffect(() => {
        setLoading(true);
    }, [refreshKey, url]);

    useEffect(() => {
        const calculateDims = () => {
            if (!wrapperRef.current) return;

            const PADDINGX = 48; // Space on sides
            const PADDINGY = 48; // Space on top/bottom
            const W = wrapperRef.current.clientWidth - PADDINGX;
            const H = wrapperRef.current.clientHeight - PADDINGY;

            if (W <= 0 || H <= 0) return;

            const dw = DEVICE_MAP[device as DeviceType].width;
            const dh = DEVICE_MAP[device as DeviceType].height;
            const isDesktop = device === "desktop";

            let S = 1;
            let visualW = dw;
            let visualH = dh;

            if (isDesktop) {
                S = W < dw ? W / dw : 1;
                visualW = dw * S;
                visualH = H;
            } else {
                S = Math.min(W / dw, H / dh, 1);
                visualW = dw * S;
                visualH = dh * S;
            }

            setDims({
                visualW,
                visualH,
                iframeW: dw,
                iframeH: visualH / S,
                scale: S,
            });
        };

        calculateDims();
        window.addEventListener("resize", calculateDims);
        const timer = setTimeout(calculateDims, 50);

        return () => {
            window.removeEventListener("resize", calculateDims);
            clearTimeout(timer);
        };
    }, [device]);

    return (
        <div className="viewer-pane">
            <div className="pane-header">
                <div className="pane-title-group">
                    <div className={`status-dot ${badgeType}`}></div>
                    <h2>{title}</h2>
                </div>
                <span className={`pill-badge badge-${badgeType}`}>{badge}</span>
            </div>
            <div className="iframe-wrapper" ref={wrapperRef}>
                {loading && (
                    <div className="loader-backdrop">
                        <div className="spinner"></div>
                    </div>
                )}

                {dims.visualW > 0 && (
                    <div
                        className="device-container"
                        style={{
                            width: dims.visualW + "px",
                            height: dims.visualH + "px",
                        }}
                    >
                        <iframe
                            key={refreshKey}
                            src={url}
                            className="preview-iframe"
                            sandbox={sandbox}
                            onLoad={() => setLoading(false)}
                            title={title}
                            style={{
                                width: dims.iframeW + "px",
                                height: dims.iframeH + "px",
                                transform: `scale(${dims.scale})`,
                                transformOrigin: "top left",
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
