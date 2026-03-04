# RenderScope: SSR vs CSR Viewer

RenderScope is a powerful browser extension built for web developers and SEO professionals to seamlessly compare **Server-Side Rendered (SSR)** and **Client-Side Rendered (CSR)** pages side-by-side across various device breakpoints.

## 🚀 Features

- **Side-by-Side Comparison**: Instantly view the raw SSR output (with JavaScript completely disabled) right next to the fully hydrated CSR output.
- **Responsive Device Mockups**: View comparisons accurately across Desktop (1440x900), Tablet (768x1024), and Mobile (414x896) viewport dimensions.
- **Accurate Scaling Engine**: Renders websites at true device dimensions and smart-scales them down to fit your screen perfectly.
- **Dark & Light Mode Integration**: Automatically matches your system theme, or allows manual toggling using a sleek, native UI.
- **Built-in Security Bypass**: Injects dynamic `declarativeNetRequest` rules allowing bypassing of restrictive anti-framing headers (`X-Frame-Options`, `Content-Security-Policy`), ensuring websites can be previewed seamlessly inline.
- **Scrollbar Isolation**: Prevents clunky browser scrollbars from breaking the realistic device frames.

## 🛠️ Technology Stack

This extension was developed for maximum speed, security, and developer experience using:

- **[WXT](https://wxt.dev/)**: Next-generation framework for cross-browser extensions.
- **React.ts**: State-driven UI for the popup and render engine views.
- **TypeScript**: Strict typed development.
- **Vite**: Rapid compilation and tiny bundled file sizes.

## 📦 Installation (Developer Mode)

To run the extension locally or install it manually into Chrome/Firefox:

1. **Clone the repository:**

    ```bash
    git clone https://github.com/dsouravcom/ssr-csr-viewer-wxt.git
    cd ssr-csr-viewer-wxt
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Start the Development Server:**
    ```bash
    npm run dev
    ```
    _WXT will automatically launch a fresh Chrome browser instance with the extension loaded._

## 🏗️ Building for Production

To create the final distribution `.zip` files ready to be uploaded to the Chrome Web Store and Firefox Add-ons:

**For Chrome (Manifest V3):**

```bash
npm run build
npm run zip
```

_(Find the compiled `.zip` inside the `.output/` folder)._

**For Firefox (Manifest V2):**

```bash
npm run build:firefox
npm run zip:firefox
```

_(This produces both `firefox.zip` and the `sources.zip` required by Mozilla reviewers)._

## 👨‍💻 Author

**Sourav Dutta**

- GitHub: [@dsouravcom](https://github.com/dsouravcom)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
