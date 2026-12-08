# framework

فريم ورك CSS واحد. صفر جافاسكريبت، صفر كلاسات في الاستخدام العادي، وملف واحد
بيشتغل في أي موقع.

## التركيب

```html
<link rel="stylesheet" href="dist/framework.min.css">
```

بس. مفيش جافاسكريبت، ومفيش كلاس في الماركب، ومفيش خطوة بناء على جهازك.

الطبقة الاختيارية (كلاسات للاستثناء الواحد فقط) ملف تاني، منفصل بالقصد:

```html
<link rel="stylesheet" href="dist/utilities.min.css">
```

## البنية

```
src/                 طبقات المصدر، بترتيب الاستيراد
  fonts.css          الخطوط
  theme.css          التوكنز: ألوان (light-dark للوضعين)، مسافات، طباعة، عمق، حركة
  language.css       اللغة والاتجاه من lang و dir
  baseline.css       HTML دلالي بيبان مخلص لوحده
  foundations.css    طول القراءة، الأيقونات، العمق، الحركة، وأدوات التخطيط
  intent.css         النية: data-intent · data-tone · data-density
  inputs.css         أزرار وحقول: مقاس واحد، مجموعات، أنواع الحقول الأصلية
  selection.css      اختيار: بطاقات اختيار، سويتش، سيجمنتد
  states.css         الحالات من المنصة: disabled · aria-busy · user-invalid · open
  relationship.css   التخطيط من العلاقة بين العناصر، والعدّ بـ :has()
  regions.css        الصفحة بترتب نفسها من مناطقها
  navigation.css     تنقل: فتات خبز، تبويبات، ترقيم، هيدر الموبايل
  print.css          نفس الماركب ورق: تقرير وفاتورة
  utilities.css      اختياري تمامًا، مش مستورد في index.css
dist/                المخرجات الجاهزة للـCDN
scripts/             البوابات والبناء
```

## الأوامر

```bash
npm run verify    # بوابة النية + بوابة التباين
npm run build     # يبني dist/ (وبيشغّل البوابتين الأول)
```

## قاعدة الصفحة

الصفحة لازم يكون فيها `<main>` (و`<header>` و`<footer>` لو حابب). الفريم ورك
بيقرا المناطق دي: منها بتيجي حشوة الصفحة، ومنها بيتحدد عرض القراءة، ومنها
بيترتب عمودين لما تضيف `<aside>`. صفحة من غير `<main>` مش صفحة فريم ورك —
العناصر فيها بتمتد لعرض الشاشة من غير حشوة.

```html
<body>
  <header>…</header>
  <main><section>…</section></main>
  <footer>…</footer>
</body>
```

## الأتربيوتس

| الأتربيوت | القيم | بيعمل إيه |
| --- | --- | --- |
| `data-intent` | `primary` `danger` `quiet` | وزن الإجراء |
| `data-tone` | `ok` `warn` `bad` `info` `accent` `quiet` | معنى المنطقة أو الوسم |
| `data-density` | `compact` `comfortable` `spacious` | ضغط المنطقة |
| `data-state` | `empty` `error` `partial` | حالة المحتوى |
| `data-layout` | `stack` `cluster` `grid` `split` `center` `bleed` | شكل التخطيط |
| `data-columns` | `2` `3` `4` `5` | عدد الأعمدة، بتنزل لوحدها على الضيق |
| `data-center` | `both` `inline` `overlay` | توسيط |
| `data-ratio` | `square` `4/3` `3/2` `16/9` `21/9` | نسبة الأبعاد |
| `data-scroll` | `x` `y` | منطقة تمرير |
| `data-resize` | `inline` `block` | تحجيم من الطرف |
| `data-affix` | `top` `bottom` | تثبيت |
| `data-elevation` | `0` `1` `2` `3` | درجة العمق |
| `data-size` | `sm` `lg` | مقاس التحكم |
| `data-group` | `join` `split` `otp` `addon` `tags` `segment` | كنترولات بتبقى كنترول واحد |
| `data-close` | `button` | زر إغلاق هادي |
| `data-dial` | `corner` | قائمة إجراءات عائمة |
| `data-theme` | `light` `dark` | على `<html>`، بيجبر جهة السمة |

اللغة والاتجاه من `<html lang="ar" dir="rtl">` وبس. الخط والأرقام واتجاه النص
بيتبعوا تلقائيًا، والكلمة الأجنبية جوه سطر عربي (والعكس) بتفضل صح لو معلّمة
بـ`lang`.

## اللي لسه مش موجود

- **الفحص الذاتي البصري** — attribute بيلوّن التباين الضعيف والهدف الصغير
  والصور من غير `alt`. لسه مش في الملف.
- **وضع القراءة / وضع التحرير** — attribute بيقلب نفس الصفحة بين العرض
  والتحرير. لسه مش في الملف.

## البنود اللي سلوكها محتاج سكربت — ٤٦ بند

الشكل مبني في الـCSS، والسلوك بيتكتب في التطبيق. مفيش سطر جافاسكريبت في الملف.

**مدخلات (١١):** Password input · Mask input · Tags / Pills input · Mentions ·
Clipboard / copy button · JSON input · Signature pad · Image cropper · Validator ·
Phone input · Money field.
**اختيار (٩):** Combobox · Autocomplete · Cascader · Tree select · Date range
picker · Range slider · Angle slider · Compare slider · Color wheel / hue / alpha.
**عرض بيانات (٨):** Data table (sorting/filter/pagination) · Dynamic table ·
Charts · Sparkline · Rolling / animated number · QR code · Countdown · Timer.
**تنقل (١):** Context menu.
**تغذية راجعة (٩):** Toast · Snackbar · Notification · Modal / Dialog ·
Alert dialog · Popconfirm · Spotlight · Tour · Loading overlay.
**لوحة (١):** Data table + bulk actions. **ملفات (١):** Upload progress.
**بحث (٢):** Search with suggestions · Command palette. **جوال (١):**
Swipe-to-dismiss drawer. **وصول (١):** Focus trap. **إضافات (٢):**
Drag and drop · Cursor effects.

## البنود اللي مش من شغل الفريم ورك — ١٠

**مفاهيم تشغيل (٩):** Theme provider / ConfigProvider · Utility/styling props ·
App provider / auth wrapper · NoSSR / ClientOnly · Media query hook · Presence ·
Environment provider · Overlay manager · Accessibility docs per component.
البديل عندنا: `dir`، و`@media`، و`:root`، وطبقة المتصفح العليا، و`data-theme`.

**واحد تنسيقي (١):** Number / byte formatter — تنسيق الأرقام مش شغل CSS.

## التباين

كل زوج لون في الملف مقيس في البيلد، في الوضع الفاتح والغامق: ٤٫٥:١ للنص و٣:١
للحدود وحلقة التركيز. لو واحد نزل تحت الحد، البيلد بيقف. وقايمة الأتربيوتس
مقفولة: أي قيمة مش معروفة بتوقف البيلد كمان.
