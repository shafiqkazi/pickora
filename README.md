# Pickora - বাজারের লিস্ট ও হিসাব

## ফাইলগুলো
| ফাইল | কাজ |
|---|---|
| index.html | মূল অ্যাপ |
| manifest.json | ইনস্টল করার তথ্য |
| sw.js | অফলাইনে চালানো |
| icon-192.png, icon-512.png, icon-maskable-512.png | অ্যাপ আইকন |
| logo.png | মূল লোগো |
| database.rules.json | Firebase নিরাপত্তা নিয়ম |
| README.md | এই নির্দেশিকা |

## ১. GitHub-এ আপলোড
1. ZIP ফাইলটি Extract করুন।
2. github.com-এ লগইন করে **New repository** চাপুন। নাম দিন `pickora`, **Public** রাখুন, **Create repository** চাপুন।
3. **uploading an existing file** লিংকে চাপুন।
4. সব ফাইল একসাথে বাছাই করে দিন (ZIP বা ফোল্ডার নয়, ভেতরের ফাইলগুলো)। তারপর **Commit changes**।
5. **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, ফোল্ডার **/(root)** → **Save**।
6. কয়েক মিনিট পর লিংক পাবেন: `https://আপনার-ইউজারনেম.github.io/pickora/`

ফোনে সমস্যা হলে Chrome মেনু থেকে **Desktop site** চালু করুন।

**সতর্কতা:** Public repository ও লিংক যে কেউ দেখতে পারে। index.html-এ আপনার মোবাইল নম্বর, ইমেইল ও ঠিকানা ডিফল্ট হিসেবে আছে। না চাইলে `const DOC={` লাইনে `phone`, `email`, `footAddr` ফাঁকা `''` করে দিন।

## ২. Chrome থেকে ইনস্টল
1. ওপরের লিংকটি Chrome-এ খুলুন (ফাইল থেকে খুললে ইনস্টল হবে না)।
2. মেনু ⋮ → **Install app** অথবা **Add to Home screen → Install**।
3. অফলাইনে ব্যবহারের আগে একবার ইন্টারনেট চালু রেখে অ্যাপটি খুলুন।

## ৩. Firebase সংযোগ
(Firebase Console-এর মেনুর নাম বা অবস্থান কিছুটা বদলাতে পারে।)

1. console.firebase.google.com → **Create a project** → নাম `pickora`।
2. **Authentication → Get started → Sign-in method → Google → Enable → Save**।
3. **Authentication → Settings → Authorized domains → Add domain** → `আপনার-ইউজারনেম.github.io` (https বা /pickora ছাড়া)।
4. **Realtime Database → Create Database** → Location: Singapore → **locked mode**।
5. Database-এর **Rules** ট্যাবে `database.rules.json`-এর লেখা পেস্ট করে **Publish**।
6. **Project settings (⚙️) → General → Your apps → Web (</>)** → অ্যাপ রেজিস্টার করুন। `firebaseConfig` দেখাবে।
7. GitHub-এ `index.html` খুলে ✏️ চাপুন, `const firebaseConfig` খুঁজে এই ৫টি মান বসান:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  databaseURL: "...",
  projectId: "...",
  appId: "..."
};
```
`databaseURL` না দেখালে Realtime Database পেজের ওপরে থাকা লিংকটি দিন।

8. **Commit changes** করুন। কয়েক মিনিট পর অ্যাপ খুলে ডান কোণের **লগইন** বাটনে চাপুন। **সিঙ্ক চালু** দেখালে সংযোগ হয়েছে।

ফাইল অনেক বড় হওয়ায় ফোনে এডিট কঠিন হলে কম্পিউটার ব্যবহার করুন।

## সমস্যা হলে
- `auth/unauthorized-domain`: ধাপ ৩ দেখুন।
- `PERMISSION_DENIED`: ধাপ ৫ দেখুন।
- পুরনো সেটিং দেখালে: **মোট হিসাব → PDF / JPG সাজান → ডিফল্ট** চাপুন।
