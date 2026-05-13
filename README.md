# Rhinos Studio — هجين

موقع بسيط لعرض الخط الطباعي، تجربة الخط، وتحميل النسخة التجريبية.

## التشغيل محلياً

```bash
npm install
npm run dev
```

## النشر على Vercel عبر GitHub

1. ارفع هذا المشروع في GitHub repository.
2. افتح Vercel واختر Import Project.
3. اختر الـ repository.
4. إعدادات Vercel الافتراضية مناسبة:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. اضغط Deploy.

## الملفات التي تستبدلها لاحقاً

### الشعار
استبدل الملف:

`public/images/logo.png`

بشعارك، ويفضل أن يبقى الاسم نفسه.

### صور الخط
استبدل الملفات:

- `public/images/specimen-01.png`
- `public/images/specimen-02.png`
- `public/images/specimen-03.png`

### ملف الخط المستخدم في التجربة
ضع ملف الخط بهذا الاسم هنا:

`public/fonts/Hajeen-Regular.ttf`

### ملف تحميل الخط
ضع ملف التحميل التجريبي هنا:

`public/downloads/Hajeen-Regular.ttf`

## تعديل التواصل
بيانات التواصل موجودة أعلى ملف:

`src/main.jsx`

```js
const SOCIAL_HANDLE = "imarwanz";
const EMAIL = "marwan.qaid@me.com";
```
