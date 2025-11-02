// backend/firebase.js
const admin = require('firebase-admin');

let serviceAccount;
try {
  serviceAccount = require('./serviceAccountKey.json');
} catch (err) {
  console.error('❌ ERROR: Missing or invalid serviceAccountKey.json');
  console.error('Download it from Firebase Console > Project Settings > Service Accounts');
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
console.log('✅ Connected to Firestore');

module.exports = { db };