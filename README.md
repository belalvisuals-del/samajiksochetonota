# সামাজিক সচেতনতা — ডিপ্লয় প্যাকেজ

এটি **সামাজিক সচেতনতা** ওয়েবসাইটের সম্পূর্ণ standalone static project। এতে কোনো build step, server code বা database নেই। Firebase লাগবে না।

লক্ষ্য URL: **https://samajiksochetonota.vercel.app**

> Vercel-এ project name ঠিক `samajiksochetonota` দিলে সাধারণত এই URL-ই পাওয়া যাবে। তবে নামটি আগে থেকে অন্য কারও ব্যবহৃত হলে Vercel অন্য একটি URL সাজেস্ট করতে পারে।

## ফোল্ডারে যা আছে

- `index.html` — পুরো ওয়েবসাইট
- `assets/` — ভিডিও, ছবি, ফন্ট, আইকন ও শেয়ার ছবি
- `README.md` — এই নির্দেশনা

সব local asset relative path-এ আছে, তাই GitHub ও Vercel-এ সরাসরি চলবে। মূল লাল সবুজ, Noto Serif ও Noto Sans ফন্ট প্যাকেজের ভেতরেই আছে; শুধু ঐচ্ছিক “লি আদর নয়ারিট” font option-টি license-এর কারণে CDN থেকে load হয়।

## ১) GitHub-এ আলাদা repository তৈরি

`belalvisuals@gmail.com` দিয়ে GitHub-এ sign in করে:

1. ডানদিকের **+** বাটনে ক্লিক করে **New repository** বেছে নিন।
2. **Repository name** দিন: `samajiksochetonota`
3. চাইলে **Public** রাখুন।
4. **Add a README file**, `.gitignore` ও license—কোনোটাই যোগ করবেন না, কারণ এই প্যাকেজে README already আছে।
5. **Create repository**-তে ক্লিক করুন।
6. নতুন repository পেজে **uploading an existing file** লিংকে ক্লিক করুন।
7. এই ফোল্ডারের **ভেতরের সবকিছু** upload করুন:
   - `index.html`
   - `README.md`
   - পুরো `assets` ফোল্ডার
8. খেয়াল রাখবেন: বাইরের `samajik-sochetonota-deploy` ফোল্ডারটি upload করবেন না। Repository খুললেই যেন সরাসরি `index.html` দেখা যায়।
9. নিচে **Commit changes**-এ ক্লিক করুন।

## ২) Vercel-এ deploy

একই `belalvisuals@gmail.com` account দিয়ে Vercel-এ sign in করে:

1. **Add New… → Project**-এ ক্লিক করুন।
2. GitHub repository তালিকা থেকে `samajiksochetonota` বেছে **Import** করুন।
3. **Project Name** ঠিক এভাবে দিন: `samajiksochetonota`
4. **Framework Preset** হিসেবে **Other** রাখুন।
5. **Root Directory** রাখুন `./`
6. **Build Command** খালি রাখুন / override করবেন না।
7. **Output Directory** খালি রাখুন / override করবেন না।
8. **Install Command** খালি রাখুন / override করবেন না।
9. Environment variable কিছু লাগবে না।
10. **Deploy**-এ ক্লিক করুন।
11. Deploy শেষ হলে Vercel যে domain দেখাবে সেটি খুলে যাচাই করুন। Project name ফাঁকা থাকলে domain হবে: `https://samajiksochetonota.vercel.app`

## পরে update করতে চাইলে

GitHub repository-তে নতুন `index.html` ও পরিবর্তিত asset upload/commit করলেই Vercel সাধারণত নিজে থেকে নতুন deploy শুরু করবে। বড় ভিডিও ফাইল বদলালে সেটিও `assets/` ফোল্ডারের ভেতরে একই নামে replace করতে হবে।

## নিজের কম্পিউটারে preview

এই ফোল্ডারে terminal খুলে চালান:

```bash
python3 -m http.server 8000
```

তারপর browser-এ খুলুন: `http://localhost:8000`

সরাসরি `index.html` double-click করলেও বেশিরভাগ অংশ চলবে, তবে ভিডিও ও font ঠিকমতো যাচাই করতে local server ব্যবহার করাই ভালো।
