# MAANG.in Problem Tracker (Chrome Extension)

A sleek, lightweight Chrome Extension built with Manifest V3 to seamlessly bookmark and track coding challenges directly from **maang.in**. Never lose track of a problem you want to solve, review, or revisit.

---

## 🚀 Features

* **Inline Bookmark Injection:** Dynamically injects a custom bookmark button directly next to problem headers on `maang.in/problems/*` pages using a robust `MutationObserver`.
* **Two-Section Sleek UI:** The extension popup features a gorgeous GitHub/VSCode-inspired dark-mode interface divided into an elongated, overflow-safe text section on the left and compact functional actions on the right.
* **One-Click Redirects:** Hit the play action to immediately launch the problem URL in a clean, newly managed browser tab.
* **Instant Sync Storage Deletion:** Delete tracking metrics straight from the popup view; your underlying storage array updates automatically and cleans the UI in real-time.
* **Dynamic Empty States:** Displays an elegant placeholder dashboard stating *"No problems added yet!"* when your tracker queue is clear.

---

## 🛠️ Architecture & Requirements

### Knowledge Stack
* **HTML5 & CSS3:** Structured layout with CSS custom property implementations and ellipsis safety truncation logic.
* **Vanilla JavaScript (ES6+):** DOM manipulation, conditional API chaining, and isolated async execution blocks.
* **Chrome Extension Architecture:** Uses Chrome Manifest V3 APIs including `chrome.storage.sync` and `chrome.runtime`.

### Project Structure
```text
problem-tracker/
├── manifest.json       # Metadata & security permissions configuration
├── index.html          # Popup dashboard skeleton template
├── style.css           # Custom dark mode stylesheet (comment-free)
├── script.js           # Popup DOM engine and user interface controller
├── content.js          # Webpage parsing script injected into maang.in
└── assets/
    ├── ext-icon.png    # Extension toolbar logo
    ├── bookmark.png    # Interactive in-page button asset
    ├── play.png        # Launch redirect button asset
    └── delete.png      # Action clean removal asset
```

## Requirements
### Knowledge
- HTML
- CSS
- Javascript
- Chrome API
### Tools
- Google Chrome Browser
- IDE or Text Editor of Your Choice

## Setup Instructions
### For Developers
1. Make a clone of this project, unzipped.
2. Open Chrome Browser
3. In a new or blank tab, type in "chrome://extensions/" (without the quotes of course) and click [Enter].
4. At the top right corner of the page, **enable** "Developer Mode"
5. Click the button on the page that says "Load Unpacked"
6. Navigate to your unzipped project folder and select that and hit OK.
7. You are now ready to start working on the extension! Just make sure you reload after each change you make to see the changes take place.

### For End Users
1. Install the Unpacked Folder: Follow the Developer Setup instructions above to side-load the extension into your browser.
2. Bookmark Problems: Navigate to any problem link on maang.in/problems/*. Click the custom bookmark icon loaded next to the problem title.
3. Manage and Track: Click the extension logo in your toolbar to view your curated list, click play to resolve problems, or delete them once completed.

## License
Please refer to LICENSE file.
