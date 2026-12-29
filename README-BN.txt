BOLD HAVOC SQUAD SCHEDULE APP
============================

ফোল্ডার কাঠামো:
public/
  index.html
  manifest.json
  sw.js
  firebase-messaging-sw.js
functions/
  index.js
  package.json
firestore.rules
firebase.json
.firebaserc

গুরুত্বপূর্ণ:
1) Firebase Console > Firestore Database > Rules-এ firestore.rules-এর লেখা paste করে Publish করতে হবে।
2) Firebase Console > Authentication > Settings > Authorized domains-এ bold-havoc-schedule.web.app থাকতে হবে।
3) public/index.html-এর VAPID_KEY-এ Firebase Project Settings > Cloud Messaging > Web Push certificates থেকে key বসাতে হবে।
4) Background reminder চালাতে Firebase Functions deploy করতে হবে। Scheduled Cloud Functions-এর জন্য Firebase Blaze billing plan লাগতে পারে; খরচ/বিলিং বুঝে অনুমতি ছাড়া upgrade করবেন না।
5) Firebase CLI দিয়ে deploy: firebase deploy
6) শুধু rakibhk528@gmail.com Admin; অন্য Google account signed-in member হিসেবে schedule দেখতে পারবে।
7) Member-দের প্রত্যেককে app খুলে Google login করে "এই ফোনে Reminder চালু করো" চাপতে হবে। শুধু Admin login করলে অন্যদের ফোনে notification যাবে না।
8) Browser notification permission, VAPID key এবং Cloud Function deploy ছাড়া push reminder কাজ করবে না।

Google sign-in popup কিছু মোবাইল browser-এ সীমাবদ্ধ হতে পারে। সমস্যা হলে sign-in redirect flow-তে পরিবর্তন প্রয়োজন হতে পারে।
