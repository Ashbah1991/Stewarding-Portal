# Villa Haven - Stewarding System Portal

**Version: v.1**

A comprehensive inventory management and issue request system for Villa Haven's Stewarding operations.

## Features

### 🔐 Authentication
- User login with Username and PIN
- Forgot PIN functionality
- Role-based access control (Admin/User)

### 📊 Dashboard
- Real-time statistics (Total Items, Low Stock Alerts, Pending Requests, Breakage)
- Consumption charts
- Quick stats overview

### 📦 Main Inventory Management
- Add, edit, and remove inventory items
- Search and filter items by category
- Stock level monitoring
- Low stock alerts
- Item categories: Plates, Glasses, Cutlery, Other

### 📥 Goods Receiving (GRN)
- Create Goods Receiving Notes
- Record incoming inventory
- Automatic stock updates
- Track suppliers and receiving details

### 📋 Issue Requests
- Create new issue requests
- Request items for cost centers
- Admin approval workflow
- Dispatch management
- Request history tracking

### 🏢 Cost Center Management (Admin Only)
- Create and manage cost centers
- Assign users to cost centers
- View cost center statistics
- Track requests by cost center

### 👥 User Management (Admin Only)
- Create new users
- Edit user details
- Assign roles (Admin/User)
- Assign cost centers to users
- User status management

### 📄 Reports & Exports
- Inventory reports
- Request history reports
- Consumption reports
- Export to CSV/Excel formats

## Theme Colors

This app includes a **Theme Picker (5 themes)** from the top-right menu (☰ → **Theme**).

- **Navy • Black • Silver** (default)
- **Ocean Cyan**
- **Purple Neon**
- **Emerald Tech**
- **Amber Future**

## Getting Started

### Installation

This is a static HTML/JS app. To use it like an “installed application” (PWA), you must run it from a local web server (localhost) or HTTPS.

#### Option A (Recommended): Python (already included on many PCs)

From the project folder, run:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/index.html`.

#### Option B: Node.js (optional)

Install dependencies:
```bash
npm install
```

Start the server:
```bash
npm start
```

Opening `index.html` directly works, but to install as an “app” (PWA) you must run a local server (step 3).

### Install as an App (PWA)

#### Windows (Edge / Chrome)
- Run `npm start`
- Open the site in Edge/Chrome
- Click the install button in the address bar (or menu → **Install app**)

#### Android (Chrome)
- Run `npm start` (host on your network or a server)
- Open the site
- Menu → **Add to Home screen** / **Install app**

#### iPhone/iPad (Safari)
- Run `npm start` (or host on a server)
- Open the site in Safari
- Share → **Add to Home Screen**

### Default Login Credentials

**Admin Account:**
- Username: `Ashbah`
- PIN: `4453`

### Cloud Auto-Sync (No Pasting on Devices)

To avoid pasting cloud config on every phone/laptop, put your Firebase config into `firebase-config.json` in the site root, then redeploy.
After that, all devices will connect and sync automatically.

## Go Live (Recommended: Netlify or Firebase Hosting)

### Option 1: Netlify (GitHub auto-deploy)
- Upload this folder to a GitHub repo
- In Netlify, connect the repo
- Build command: *(empty)*
- Publish directory: `.`
- This project includes routing fixes so these links work:
  - `/dashboard` → `dashboard.html`
  - `/inventory` → `inventory.html`
  - etc.

### Option 2: Firebase Hosting (HTTPS + PWA friendly)
This project includes `firebase.json` with correct rewrites (friendly URLs) and cache headers.

#### One-time setup (your PC)
1. Install Firebase CLI:

```bash
npm install -g firebase-tools
```

2. Login:

```bash
firebase login
```

3. Set your project id in `.firebaserc` (replace `YOUR_FIREBASE_PROJECT_ID`)
4. Deploy:

```bash
firebase deploy
```

### Option 3: GitHub Pages
This project includes:
- `.nojekyll` (compatibility)
- `404.html` (route fallback so `/dashboard` works on Pages)

In GitHub → Settings → Pages:
- Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

### First Time Setup

1. Login with the admin account
2. Create cost centers (if needed)
3. Create additional users
4. Add inventory items
5. Start using the system!

## System Architecture

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla JS)
- **Storage**: LocalStorage (browser-based)
- **No backend required** - all data stored locally in browser

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari

## Features by Role

### Admin
- Full system access
- User management
- Cost center management
- Request approvals
- All reporting features

### User
- View inventory
- Create issue requests
- View own requests
- Limited reporting

## Data Storage

All data is stored in the browser's LocalStorage. To backup data:
1. Open browser Developer Tools (F12)
2. Go to Application/Storage tab
3. Navigate to Local Storage
4. Copy the data

## Version Information

Current Version: **v.1**

Created by: Ashbah (Chief Steward Plus Safety & Hygiene Manager)

## Support

For issues or questions, please contact the system administrator.

---

**Note**: This is a browser-based application. Data is stored locally and will be cleared if browser data is cleared. For production use, consider implementing a backend database.
powershell
cd "c:\Users\user\Downloads\Inventory 2026"
python -m http.server 8080
