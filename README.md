# Cash envelopes: standalone app

Files: index.html (the app), config.js (your settings), manifest.json, sw.js, icon-192.png, icon-512.png.
You can edit index.html or config.js in any text editor. Budgets can also be changed inside the app (Tools > Edit budgets).

## Step 1. Put it online (GitHub Pages, free)
1. Create a free account at github.com and make a new public repository, for example `envelopes`.
2. Upload all six files to the repository (Add file > Upload files).
3. Settings > Pages > Source: "Deploy from a branch", Branch: main, folder: / (root). Save.
4. After a minute your app is at https://YOUR-NAME.github.io/envelopes/
   (Netlify Drop at app.netlify.com/drop also works: drag the folder in.)

At this point the app already works, and entries are saved on each phone separately.

## Step 2. Install it on each phone
- iPhone: open the link in Safari > Share > Add to Home Screen.
- Android: open in Chrome > menu > Install app / Add to Home screen.

## Step 3 (optional). Share one list between you and Assel
1. Go to console.firebase.google.com > Add project (any name, turn Analytics off).
2. Build > Firestore Database > Create database > production mode, any region.
3. In Firestore > Rules, paste this and Publish:

   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /boards/{code}/{col}/{id} {
         allow read, write: if true;
       }
     }
   }

   Nobody can list the boards, so the long secret family code acts as the password.
4. Project settings (gear) > General > Your apps > Web (</>) > register app. Copy the firebaseConfig values.
5. Open config.js and paste the values into `firebase: { ... }`. Upload the changed config.js to GitHub.
6. Open the app on each phone, go to Tools > Family code, type the SAME long secret code on both phones and press Save code.
   The code is never put in GitHub. Do not write it in any file in the repository.
7. The first phone can use Tools > "Send waiting entries now" if it shows (entries also send by themselves when you are online).

## Getting data out
Tools > "Download all entries" gives an Excel-readable CSV. Send it to Claude to update the workbook.

## Notes
- Anyone who knows your family code can read and write your entries. Never put it in a file on GitHub. The repository is public, so your budget amounts and Firebase settings are visible to anyone who finds it.
- If you change the app, bump the cache name in sw.js (envelopes-v2 to envelopes-v3) so phones pick up the update.

## Offline
The app opens without internet after the first visit. Entries logged offline are saved on the phone and sent to the shared list automatically when the signal returns. Shared history from earlier visits stays readable offline.
