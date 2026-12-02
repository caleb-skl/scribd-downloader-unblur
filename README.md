# 📄 Scribd Downloader & Unblur

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/Version-1.0-blue.svg)](#)
[![Tampermonkey](https://img.shields.io/badge/Userscript-Tampermonkey%20%7C%20Violentmonkey-orange.svg)](#)

A lightweight userscript that automatically unblurs locked pages, removes advertisements, and adds a one-click **Download PDF** button to Scribd documents, presentations, and embeds.

---

## ✨ Features

* **🔓 Automatic Page Unblurring:** Instantly removes blur overlays, paywall banners, and restores hidden text and high-resolution images as you browse.
* **🚫 Ad-Free Reading:** Strips out promotional popups, trial banners, and between-page advertisements automatically.
* **📥 One-Click PDF Download:** Adds a floating green **Download PDF** button in the bottom-right corner and replaces Scribd's native trial/download buttons.
* **🖨️ Clean Full-Page Export:** Preloads every page and image in the document, removes headers/toolbars, matches the exact page dimensions with zero margins, and opens your browser's Print-to-PDF window ready to save.
* **🌍 Multi-Language Support:** Built-in script metadata translated into 18 languages.
* **🌐 Cross-Browser Compatible:** Works on Chrome, Firefox, Edge, Brave, Opera, and Safari.

---

## 🚀 Installation

### Step 1: Get a Userscript Manager
If you don't already have one installed, add a userscript extension to your browser:
* **Chrome / Edge / Brave / Opera:** [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/)
* **Firefox:** [Tampermonkey](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/) or [Violentmonkey](https://addons.mozilla.org/en-US/firefox/addon/violentmonkey/)
* **Safari:** [Userscripts](https://apps.apple.com/us/app/userscripts/id1463298887)

### Step 2: Install the Script
Click one of the links below—your userscript manager will automatically open and prompt you to click **Install**:

* 👉 **[Install from GitHub (Direct One-Click)](https://github.com/YOUR_GITHUB_USERNAME/scribd-downloader-unblur/raw/main/scribd-downloader.user.js)**
* 👉 **[Install from Greasy Fork](https://greasyfork.org/en/scripts/600844-scribd-downloader-unblur)**

*(Manual option: Open [`scribd-downloader.user.js`](scribd-downloader.user.js), copy all the code, open Tampermonkey -> **Create a new script**, paste it in, and press `Ctrl + S` to save.)*

---

## 📖 How to Use

1. Open any document or presentation on **Scribd** (e.g., `https://www.scribd.com/document/...`).
2. **To Read Online:** Just scroll normally—blurred pages and promo boxes are automatically cleared every second.
3. **To Download as PDF:**
   * Click the floating green **Download PDF** button at the bottom-right of the screen (or click Scribd's main download button at the top).
   * Wait a few seconds while the progress popup loads all pages and high-res images.
   * Your browser's **Print** window will pop up automatically.
   * Change the **Destination / Printer** to **Save as PDF**.
   * Click **Save**.

---

## 🛠️ Troubleshooting

* **Blank pages in the PDF preview?** Make sure you wait for the script's loading popup (`Loading Page X of Y` / `Processing Image X of Y`) to finish completely before printing.
* **White borders around pages?** In your browser's Print dialog, expand **More settings** and make sure **Margins** is set to **None** or **Default** (the script automatically sets exact page sizes).
* **Headers and Footers showing URLs?** In the Print dialog under **More settings**, uncheck **Headers and footers**.

---

## ⚠️ Disclaimer

This userscript is provided for educational and personal archival purposes only. Please respect copyright laws and support original authors and creators.

## 📝 License

Released under the **MIT License**.
