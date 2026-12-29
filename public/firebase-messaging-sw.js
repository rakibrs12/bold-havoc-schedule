importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCw70Z3_K6f3Ny4Zs6XSmxo3uP7elOxvBY",
  authDomain: "bold-havoc-schedule.firebaseapp.com",
  projectId: "bold-havoc-schedule",
  storageBucket: "bold-havoc-schedule.firebasestorage.app",
  messagingSenderId: "628122828108",
  appId: "1:628122828108:web:74075737d1330d8b76e3e9"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "BOLD HAVOC";
  const options = {
    body: payload.notification?.body || "নতুন Tournament Update!",
    icon: "/icon.png"
  };

  self.registration.showNotification(title, options);
});

