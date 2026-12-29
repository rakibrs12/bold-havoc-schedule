BOLD HAVOC Schedule App — প্রাথমিক ওয়েব অ্যাপ ফাইল

গুরুত্বপূর্ণ:
- Firebase project config আগে থেকে যুক্ত আছে।
- Google sign-in চালু থাকতে হবে।
- Firestore Rules ফাইলের নিয়ম Firebase Console > Firestore Database > Rules-এ প্রকাশ করতে হবে।
- এই অ্যাপটি মোবাইল-ফ্রেন্ডলি এবং Admin/Member role আলাদা করে।
- শুধু rakibhk528@gmail.com অ্যাডমিন; অন্য Google account সদস্য হিসেবে schedule দেখতে পারবে।

Hosting:
1) Firebase Console > Hosting-এ গিয়ে নির্দেশনা অনুসরণ করে deploy করতে হবে।
2) Firebase Hosting deploy-এর জন্য Firebase CLI বা সমর্থিত build/deploy পরিবেশ দরকার। শুধু মোবাইল browser থেকে সরাসরি ফাইল upload সবসময় সম্ভব নয়।
3) public ফোল্ডারের ভেতরের ফাইলগুলো Hosting public directory-তে দিতে হবে।

Reminder:
- সদস্যের ফোনে browser notification permission নিতে হবে।
- Firebase Console > Project settings > Cloud Messaging > Web Push certificates থেকে VAPID key তৈরি/কপি করে public/index.html-এ ADD_YOUR_FIREBASE_WEB_PUSH_CERTIFICATE_KEY জায়গায় বসাতে হবে।
- সবার ফোনে নির্ভরযোগ্য background reminder পাঠাতে Cloud Functions + Firebase Cloud Messaging server-side scheduler deploy করতে হবে। Cloud Functions/Scheduler-এর জন্য Firebase Blaze billing plan লাগতে পারে। বর্তমান starter app একা background reminder schedule পাঠায় না।
- iPhone-এ web push-এর জন্য iOS 16.4+ এবং Home Screen-এ app install করার মতো শর্ত থাকতে পারে।
- Room password schedule-এ সংরক্ষিত হয়; সদস্যরা দেখতে পারে। সংবেদনশীল তথ্য সেখানে রাখবেন না।

Test:
- Admin Gmail দিয়ে sign in করে tournament add/edit/delete করুন।
- অন্য Google account দিয়ে sign in করে schedule read-only দেখা যায় কি না পরীক্ষা করুন।
