FAMILY VAULT v2 - Android / iPhone
==================================
A) Foran istemal (bina store): hosting par upload karein (HTTPS zaroori) -> phone mein kholein ->
   Android Chrome: menu > Install app | iPhone Safari: Share > Add to Home Screen.
   Upload karein: index.html, sw.js, manifest.json, icon*.png, icon.svg. (admin-PRIVATE.html upload NA karein)

B) Asli APK / IPA (Capacitor), apne PC par:
   1. mkdir www && copy index.html sw.js manifest.json icon* www/
   2. npm install
   3. npx cap add android   (iPhone ke liye: npx cap add ios, Mac + Xcode chahiye)
   4. npx cap sync
   5. npx cap open android  -> Android Studio mein Build > Build APK
   Play Store / App Store: dono apni billing (Google Play Billing / Apple In-App Purchase) maangte hain,
   manual JazzCash payment wali app reject ho sakti hai. Direct APK / website se install mein masla nahi.

C) Payment settings: index.html mein CFG (wa, pay, acct, mo, yr, trial) badlein.
D) Activation: customer ki Device ID + payment screenshot aaye to admin-PRIVATE.html kholein, code banayein, WhatsApp par bhej dein.
