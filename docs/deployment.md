# 🚀 دليل النشر على GitHub Pages

كيف يعيش هذا الموقع على الإنترنت مجانًا عبر GitHub Pages، وكيف تنشر تحديثاتك بأمان.

---

## 1) الوضع الحالي (كما هو منشور فعلًا)

| البند | القيمة |
| --- | --- |
| المستودع | `Alqudimi/opencode-extensions-hub` |
| الرابط | <https://alqudimi.github.io/opencode-extensions-hub/> |
| الفرع المنشور | `main` |
| المجلد المنشور | `/` (جذر المستودع) |
| نوع البناء | `legacy` (نشر من فرع مباشرة، بلا Actions للـ Pages) |
| HTTPS | مفروض (`https_enforced: true`) |
| ملف `.nojekyll` | موجود — يمنع Jekyll من معالجة الملفات |

لأن الموقع ملفات جاهزة، لا يحتاج أي خطوة بناء: GitHub يقدّم الملفات كما هي. مجرد وصول commit إلى `main` يعيد النشر تلقائيًا خلال دقيقة إلى بضع دقائق.

---

## 2) نشر التحديثات (الطريقة اليومية)

```bash
git add -A
git commit -m "docs: comprehensive documentation pack"
git push
```

ثم راقب النشر:

```bash
# عبر gh CLI:
gh api repos/Alqudimi/opencode-extensions-hub/pages/builds/latest --jq '{status, error: .error.message}'
# status: queued → building → built
```

أو من واجهة GitHub: **Settings ← Pages ← آخر builds**، أو **Actions/Deployments**.

> ⚠️ كاش المتصفح: بعد النشر مباشرة قد ترى نسخة قديمة. حدّث بـ `Ctrl+Shift+R` (أو `Cmd+Shift+R`).

---

## 3) إنشاء Pages لمستودع آخر من الصفر

### الطريقة أ — من الواجهة (الأسهل للمبتدئ)

1. ارفع مشروعك إلى مستودع GitHub عام (Public).
2. **Settings ← Pages**.
3. تحت *Build and deployment*: Source = `Deploy from a branch`، ثم Branch = `main` وFolder = `/ (root)`.
4. **Save**، وانتظر رسالة "Your site is live at …".

### الطريقة ب — عبر gh CLI (ما استُخدم في هذا المستودع)

```bash
# 1) أنشئ المستودع وارفع أول commit
gh repo create <اسم-المستودع> --public --source=. --remote=origin --push

# 2) فعّل Pages من جذر main
printf '%s' '{"source":{"branch":"main","path":"/"}}' \
  | gh api -X POST repos/<المالك>/<اسم-المستودع>/pages --input -

# 3) (اختياري) افرض HTTPS
gh api -X PUT repos/<المالك>/<اسم-المستودع>/pages -f https_enforced=true
```

النتيجة: `https://<المالك>.github.io/<اسم-المستودع>/`.

> لمستودع باسم `<المالك>.github.io` يصبح الرابط الجذر `https://<المالك>.github.io/` مباشرة.

---

## 4) .nojekyll — لماذا؟

GitHub Pages يشغّل Jekyll افتراضيًا على الملفات المنشورة من فرع. Jekyll يتجاهل أي ملف أو مجلد يبدأ بشرطة سفلية `_` وقد يعالج Markdown بطريقته. مشروعنا لا يحتاج Jekyll مطلقًا، ووجود ملف `.nojekyll` فارغ في الجذر يقول لـ Pages: **قدّم الملفات حرفيًا كما هي**. لا تحذفه.

---

## 5) بديل: النشر عبر GitHub Actions

إن أردت مستقبلًا بناء أو فحصًا قبل النشر، يمكن تحويل مصدر Pages إلى Actions:

1. **Settings ← Pages ← Source: GitHub Actions** (أو `build_type: workflow` عبر API).
2. أضف workflow يستخدم `actions/upload-pages-artifact` ثم `actions/deploy-pages`.

الفرق:

| | فرع مباشر (الحالي) | Actions |
| --- | --- | --- |
| بساطة | ✅ لا شيء تقريبًا | يحتاج ملف workflow وصلاحيات |
| فحص قبل النشر | ❌ | ✅ يمكن تشغيل `validate.js` أولًا |
| مناسب لموقع ثابت بلا بناء | ✅ | ✅ لكن زيادة |
| مناسب لموقع يحتاج بناء | ❌ | ✅ |

> ملاحظة: مستودعنا فيه workflow مستقل اسمه `validate.yml` يفحص البيانات والمراجع على كل push/PR فقط — ولا ينشر شيئًا، فلا يلتصق بالمصدرين معًا.

---

## 6) نطاق مخصص (Custom Domain) — اختياري

مثال: `opencode-extensions.example.com`.

1. عند مسجل النطاق أضف سجل `CNAME`:
   - للدومين الفرعي: `opencode-extensions` → `alqudimi.github.io`
   - للجذر: سجلات `A` إلى عناوين GitHub (راجع وثائق GitHub الحالية: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
2. **Settings ← Pages ← Custom domain** ← اكتب النطاق ← Save.
3. انتظر تحقق DNS ثم فعّل **Enforce HTTPS** (قد يتأخر إصدار الشهادة).
4. يعيد GitHub إنشاء ملف `CNAME` في المستودع — لا تحذفه.

---

## 7) التحقق أن الرفع صحيح

### من جهازك

```bash
git log --oneline -3            # آخر 3 commits محلية
git ls-remote origin main     # آخر commit على GitHub (يجب أن يطابق)
git status                    # working tree نظيف؟
```

### من GitHub

```bash
gh repo view Alqudimi/opencode-extensions-hub --json url,visibility,defaultBranchRef
gh api repos/Alqudimi/opencode-extensions-hub/commits/main --jq '{sha: .sha[0:7], msg: .commit.message}'
gh api repos/Alqudimi/opencode-extensions-hub/pages --jq '{url: .html_url, status: .status, source: .source}'
```

### من الموقع

```bash
curl -I https://alqudimi.github.io/opencode-extensions-hub/
curl -I https://alqudimi.github.io/opencode-extensions-hub/assets/css/main.css
```

> إن كانت شبكتك تحجب `github.io` (كما قد يحدث في بعض الشبكات) ستظهر مهلة اتصال رغم أن النشر سليم — تحقق من `pages/builds/latest` من جهة GitHub، وافتح الرابط من متصفح شبكة أخرى.

---

## 8) مشاكل النشر الشائعة

| العَرَض | السبب المحتمل | الحل |
| --- | --- | --- |
| 404 على الرابط | Pages غير مفعل، أو الفرع/المجلد غلط، أو أول build لم يكتمل | تحقق Settings ← Pages وانتظر اكتمال build |
| الصفحة الرئيسية تعمل والملفات الفرعية 404 | مسار base خاطئ— لكن مشروعنا روابط نسبية | تأكد أن الروابط نسبية (`assets/...`) لا مطلقة (`/assets/...`) |
| CSS لا يُطبق | ملف غير مرفوع أو خطأ حالة أحرف (`main.css` ≠ `Main.css` على لينكس) | `git ls-files assets/css` وقارن الأسماء |
| تعديلاتي لا تظهر | كاش المتصفح أو build قديم | `Ctrl+Shift+R` ثم تحقق من `builds/latest` |
| الموقع يعرض Markdown خامًا | Jekyll عالج الملفات | تأكد من وجود `.nojekyll` في الجذر |
| فشل تفعيل HTTPS | شهادة لم تصدر بعد أو DNS غير مكتمل | انتظر حتى 24 ساعة ثم أعد المحاولة |
| زر Pages لا يظهر/لا يُفعّل | المستودع خاص والحساب المجاني | اجعله Public أو ارفع خطة الحساب |

---

## 9) التراجع (Rollback)

Pages ينشر آخر commit على `main`. للتراجع عن تحديث:

```bash
# خيار آمن: revert commit جديد
git revert <sha> && git push

# خيار سريع (يعيد كتابة التاريخ — انتبه):
git reset --hard <sha-جيد> && git push --force-with-lease
```

يفضّل `revert` في المستودعات العامة.
