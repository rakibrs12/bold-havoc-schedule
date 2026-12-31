
const { onSchedule } = require("firebase-functions/v2/scheduler");
const admin = require("firebase-admin");

admin.initializeApp();

const db = admin.firestore();

exports.sendTournamentReminders = onSchedule(
  {
    schedule: "every 1 minutes",
    timeZone: "Asia/Kuala_Lumpur"
  },
  async () => {
    const now = Date.now();

    const start = admin.firestore.Timestamp.fromMillis(now);
    const end = admin.firestore.Timestamp.fromMillis(
      now + 10 * 60 * 1000
    );

    const tournaments = await db
      .collection("tournaments")
      .where("reminderSent", "==", false)
      .where("startAt", ">", start)
      .where("startAt", "<=", end)
      .get();

    if (tournaments.empty) return;

    const tokenSnapshot = await db
      .collection("fcmTokens")
      .get();

    const tokens = [
      ...new Set(
        tokenSnapshot.docs
          .map(doc => doc.data().token)
          .filter(Boolean)
      )
    ];

    for (const doc of tournaments.docs) {
      const tournament = doc.data();

      for (let i = 0; i < tokens.length; i += 500) {
        const batch = tokens.slice(i, i + 500);

        if (batch.length) {
          await admin.messaging().sendEachForMulticast({
            tokens: batch,
            notification: {
              title: "BOLD HAVOC Tournament Reminder",
              body: (tournament.name || "Tournament") +
                " starts in about 10 minutes!"
            }
          });
        }
      }

      await doc.ref.update({
        reminderSent: true
      });
    }
  }
);
