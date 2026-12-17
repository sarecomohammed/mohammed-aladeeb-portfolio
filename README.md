# my-websit

واجهة ويب ثنائية اللغة (إنجليزي / عربي) مبنية بـ [Vite](https://vitejs.dev/) وReact وTypeScript مع Tailwind CSS.

## التشغيل محليًا

```bash
npm install
npm run dev
```

## الإنتاج

```bash
npm run build
npm run preview
```

لحقن عنوان الموقع في ملفات SEO بعد البناء (مثل سيرفر الإنتاج):

- **متغير بيئة** `VITE_SITE_URL` أو `SITE_URL` — بدون شرطة ختامية، مثل `https://example.com`.
- **متغير بيئة** `VITE_GTM_ID` — معرّف Google Tag Manager (مثل `GTM-N4LRWHFR`). إن تُرك فارغاً لا يُحقَن GTM. انسخ [`.env.example`](.env.example) إلى `.env.local` للتطوير المحلي.

مثال PowerShell قبل البناء:

```powershell
$env:VITE_SITE_URL="https://example.com"; npm run build
```

## GitHub المستهدف

`https://github.com/aladeebx/my-websit`

### إنهاء الدفع من جهازك

المستودع المحلي مهيَّأ بالفعل (`origin` يشير إلى الرابط أعلاه). إذا لم يكتمل `git push` تلقائياً من بيئة التشغيل، نفّذه محلياً بعد تسجيل الدخول إلى GitHub، أو ضبط **SSH** كالتالي:

```powershell
git push -u origin main
```

```powershell
git remote set-url origin git@github.com:aladeebx/my-websit.git
git push -u origin main
```

إذا كان مستودع GitHub غير فارغ (مثل README الافتراضي)، قبل أول دفع يمكن تنفيذ: `git pull origin main --rebase --allow-unrelated-histories` ثم المعالجة اليدوية لأي تعارض.

## النشر على Render

يُستخدم ملف [render.yaml](render.yaml) (Blueprint لموقع ثابت). في لوحة [Render Dashboard](https://dashboard.render.com):

1. **New** → اربط مستودع `aladeebx/my-websit`. إذا اخترت Blueprint، اختر هذا المستودع وملف الإعداد الجذري `render.yaml`.
2. عند الإنشاء اليدوي لموقع ثابت بدون البلوبرينت:  
   **Build Command:** `npm ci && npm run build`  
   **Publish directory:** `dist`  
   تأكّد أن بيئة التشغيل تستخدم إصدار Node المتوافق مع [`.nvmrc`](.nvmrc).
3. في **Environment** أنشِئ المتغير `VITE_SITE_URL` بقيمة عنوان URL العلني للخدمة (**بدون** شرطة `/` بالنهاية)، مثل `https://my-websit.onrender.com`، ثم نفِّذ Deploy جديدًا حتى يُحدَّث `postbuild-seo`.
4. أضِف `VITE_GTM_ID=GTM-N4LRWHFR` (أو معرّف حاويتك) ثم أعد النشر. للتحقق: DevTools → Network → `gtm.js`، أو [GTM Preview](https://tagmanager.google.com/) على URL الإنتاج.

قاعدة **rewrite** المعرّفة في `render.yaml` توجه الطلبات غير الموجودة كملفات إلى `/index.html` دون تعطيل المسارات الحقيقية مثل `/` و`/ar/` (أنظر [توثيق Render](https://render.com/docs/redirects-rewrites)).
