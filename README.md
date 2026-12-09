# Groundswell Signatures – Outlook add-in

Adds the Groundswell email signature (and any active banner) automatically to new emails,
replies and forwards in classic Outlook, new Outlook, Outlook on the web, Mac, iPhone and Android.

## What's in this folder

| File | What it is | Do you edit it? |
|---|---|---|
| `launchevent.js` | Company details, banners and staff list (top of file) + the add-in code | **Yes – this is the only file you normally edit** |
| `manifest.xml` | The file you upload to the Microsoft 365 admin centre | Only once, at setup |
| `commands.html` | Small page Outlook loads | No |
| `assets/logo.png` | Logo shown in the signature | Replace with a sharper file when available (same name) |
| `assets/banners/` | Banner images | Add new banners here |
| `assets/icon-*.png` | Add-in icons | No |

## One-off setup

### 1. Host the files (free, GitHub Pages)
1. Create a free account at github.com (no card needed). Pick a username, e.g. `groundswell-engineers`.
2. Click **+ → New repository**. Name: `signature`. Set it to **Public**. Tick **Add a README**. Create.
3. Click **Add file → Upload files**, drag in **everything in this folder** (including the `assets` folder), then **Commit changes**.
4. Go to **Settings → Pages**. Under *Branch* choose `main` and `/ (root)`, then **Save**.
5. After a minute the site is live at `https://USERNAME.github.io/signature/`
   Check that `https://USERNAME.github.io/signature/assets/logo.png` shows the logo.

### 2. Point the add-in at your hosting
In **both** `manifest.xml` and `launchevent.js`, replace every `REPLACE-ME` with your GitHub username
(on GitHub: open the file → pencil icon → edit → Commit changes).
Then download the updated `manifest.xml` to your computer.

### 3. Deploy to staff (Microsoft 365 admin centre)
Needs a Global Administrator account.
1. admin.microsoft.com → **Settings → Integrated apps → Upload custom apps**.
2. App type **Office Add-in** → **Upload manifest file (.xml) from device** → choose `manifest.xml`.
3. Assign to **Just me / specific users** first (test with yourself), then later **Entire organisation**.
4. Accept the permissions request and finish.
5. It can take **up to 24 hours** to appear in Outlook. Restarting Outlook helps.

### 4. Turn off old signatures
* Desktop/web: the add-in switches off Outlook's own signature on each email it signs, but ask staff to set
  their Outlook signature to **(none)** to be safe.
* iPhone/Android Outlook app: Settings → (account) → **Signature** → turn off / clear it.

## Everyday changes (all in `launchevent.js`)

* **New starter / change details** – add or edit their block in `STAFF`. Email must be lower case.
* **Hide/show mobile** – `showMobile: true` or `false`.
  Privacy: this file is public, so leave `mobile: ""` blank for anyone who doesn't show it.
* **Sign-off** – `signOff: "Kind regards,"`, `"Cheers,"` or `""`.
* **Banner** – upload the image to `assets/banners`, then copy the example block in `BANNERS`,
  remove the `//` and set the image name and dates. It switches itself on and off by date.

Changes can take a few hours to reach everyone because Outlook caches the add-in.
