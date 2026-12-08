# تغطية قايمة الـ٢٦٥ بند

المرجع: `ui-components-master-list.md` (٢٦٥ بند في ١٥ قسم، مستخرجة من توثيق ٢٤ مكتبة).

## الحكم على أي بند

| الحالة | معناها |
| --- | --- |
| **مبني** | البند شغال كامل بـHTML الأصلي + CSS: صفر جافاسكريبت، صفر كلاس. |
| **شكل + سلوك موصوف** | الشكل مبني بالكامل. السلوك محتاج سكربت من التطبيق، والبند متوثّق كده مش مشال. |
| **مش من شغل الفريم ورك** | مالوش وجود في CSS أصلًا، ومكتوب صريح بدل ما يتساب فراغ. |

## الدفعات

| # | القسم | العدد | الحالة |
| --- | --- | --- | --- |
| ١ | أساس (٢٠) | ٢٠ | **مبني** |
| ٢ | مدخلات ١–١٨ | ١٨ | **مبني** |
| ٣ | مدخلات ١٩–٣٥ | ١٧ | **مبني** |
| ٤ | اختيار ١–١٥ | ١٥ | مخطط |
| ٥ | اختيار ١٦–٣١ | ١٦ | مخطط |
| ٦ | عرض بيانات ١–١٥ | ١٥ | مخطط |
| ٧ | عرض بيانات ١٦–٣٠ | ١٥ | مخطط |
| ٨ | عرض بيانات ٣١–٤٥ | ١٥ | مخطط |
| ٩ | تنقل (٢١) | ٢١ | مخطط |
| ١٠ | تغذية ١–١٥ | ١٥ | مخطط |
| ١١ | تغذية ١٦–٢٩ | ١٤ | مخطط |
| ١٢ | هوية ٧ + محتوى ١٣ + تجارة ٨ | ٢٨ | مخطط |
| ١٣ | لوحة ٧ + ملفات ٦ + بحث ٤ + جوال ٧ | ٢٤ | مخطط |
| ١٤ | وصول ٧ + إضافات ١–١٣ | ٢٠ | مخطط |
| ١٥ | إضافات ١٤–٢٥ | ١٢ | مخطط |
| | **الإجمالي** | **٢٦٥** | |

## ملفان لا ملف

- `packages/css/index.css` — الملف الأساسي: الأساس، المدخلات، الاختيار، التنقل، التغذية الراجعة. سقفه ٢٥ كيلو مضغوط.
- الملف الإضافي — البلوكات والنادر (تجارة، لوحة تحكم، صفحات هوية، مؤثرات). برضه بدون جافاسكريبت.

`packages/css/utilities.css` ملف ثالث **اختياري تمامًا** وليس جزءًا من الوعد: طبقة كلاسات
للاستثناء الواحد (مقاس، لون، مسافة). الصفحة اللي بتستعملها بتعمل لها link تاني.
لو استعملت كلاس في أكتر من مكانين، يبقى النمط ده مكانه الطبقة اللي فوق، كـattribute،
عشان كل الصفحات تاخده.

## البنود اللي محتاجة سكربت — ٤٦ بند بالاسم

الشكل مبني، والسلوك موصوف في الوثائق.

**مدخلات (١١):** Password input · Mask input · Tags / Pills input · Mentions · Clipboard / copy button · JSON input · Signature pad · Image cropper · Validator · Phone input · Money field.
**اختيار (٩):** Combobox · Autocomplete · Cascader · Tree select · Date range picker · Range slider · Angle slider · Compare slider · Color wheel / hue / alpha.
**عرض بيانات (٨):** Data table (sorting/filter/pagination) · Dynamic table · Charts · Sparkline · Rolling / animated number · QR code · Countdown · Timer.
**تنقل (١):** Context menu.
**تغذية راجعة (٩):** Toast · Snackbar · Notification · Modal / Dialog · Alert dialog · Popconfirm · Spotlight · Tour · Loading overlay.
**لوحة (١):** Data table + bulk actions. **ملفات (١):** Upload progress.
**بحث (٢):** Search with suggestions · Command palette. **جوال (١):** Swipe-to-dismiss drawer.
**وصول (١):** Focus trap. **إضافات (٢):** Drag and drop · Cursor effects.

ملاحظة المودال: `<dialog>` بيحبس التركيز فعلًا، لكن فتحه محتاج سطر سكربت. البديل
بدون جافاسكريبت هو `popover` (طبقة عليا + خلفية معتمة + إغلاق بالنقر برّه)، وده اللي
هيتوثّق كشكل بدون حبس تركيز.

## البنود اللي مش من شغل الفريم ورك — ١٠

**مفاهيم تشغيل (٩):** Theme provider / ConfigProvider · Utility/styling props ·
App provider / auth wrapper · NoSSR / ClientOnly · Media query hook · Presence ·
Environment provider · Overlay manager · Accessibility docs per component.

البديل عندنا: `dir` للاتجاه، `@media` لنقاط التوقف، `:root` للتوكنز، طبقة المتصفح
العليا للطبقات، و`data-theme` على `<html>` للسمة. الوثائق بتتكتب هنا، مش في CSS.

**واحد تنسيقي (١):** Number / byte formatter — تنسيق الأرقام مش شغل CSS.

## الدفعة ١ — أساس (٢٠/٢٠)

| البند | الملف | ملاحظة |
| --- | --- | --- |
| Design tokens | `theme.css` | توكنز واحدة لكل حاجة |
| Color palette & semantic colors | `theme.css` | طبقة `--c-*` وطبقة `--*` الدلالية |
| Typography / Text | `foundations.css` | طول القراءة، توازن العناوين، أرقام مصفوفة |
| Spacing & layout primitives | `foundations.css` | `data-layout`: stack · cluster · grid · split · center · bleed |
| Grid system | `foundations.css` | `data-columns` ٢–٥، بتنزل لوحدها على الضيق |
| Breakpoints | `theme.css` + `docs` | `--bp-*` موثّقة؛ CSS مش بتقرا متغير جوه @media |
| Elevation & shadow | `theme.css` | `--elevation-1..3` + `data-elevation` |
| Motion & animation tokens | `theme.css` + `foundations.css` | مدد + منحنى + حارس `prefers-reduced-motion` |
| Icon system | `foundations.css` | svg من غير عرض = حجم النص ولونه |
| Dark mode / color scheme | `theme.css` | `light-dark()` + `data-theme` + البوابة بتقيس الوضعين |
| RTL / direction provider | `language.css` | `dir` + خصائص منطقية |
| CSS reset / baseline | `baseline.css` | — |
| Aspect ratio | `foundations.css` | `data-ratio` |
| Divider / Separator | `baseline.css` | `<hr>` |
| Scroll area | `foundations.css` | `data-scroll` |
| Resizable / Splitter | `foundations.css` | `data-resize` |
| Affix / Floating panel | `foundations.css` | `data-affix` |
| Absolute center | `foundations.css` | `data-center` |
| Theme provider | — | مش من شغل الفريم ورك (فوق) |
| Utility/styling props | `utilities.css` | الطبقة الاختيارية بالكلاسات، موثّقة كاستثناء |

## الدفعة ٢ — مدخلات ١–١٨

| البند | الشكل | السلوك |
| --- | --- | --- |
| Button | `baseline.css` + `intent.css` | أصلي |
| Icon button | `foundations.css` | أصلي (`button:has(> svg:only-child)`) |
| Button group | `inputs.css` | أصلي (`data-group="join"`) |
| Split button | `inputs.css` | أصلي (`data-group="split"`) |
| Speed dial | `inputs.css` | أصلي (`details[data-dial="corner"]`) |
| Toggle button | `inputs.css` | أصلي (`aria-pressed`) |
| Toggle group | `inputs.css` | أصلي (`join` + `aria-pressed`) |
| Text input | `baseline.css` | أصلي |
| Textarea | `baseline.css` | أصلي |
| Autosize textarea | `inputs.css` | أصلي (`rows="1"` + `field-sizing`) |
| Number input | `inputs.css` | أصلي (`type="number"`) |
| Password input | `baseline.css` | إظهار/إخفاء: سكربت (موثّق) |
| Email field | `inputs.css` | أصلي (`type="email"`، LTR) |
| URL field | `inputs.css` | أصلي (`type="url"`) |
| Money field | `inputs.css` | تنسيق المبلغ: سكربت (موثّق) |
| Phone input | `inputs.css` | تنسيق الرقم: سكربت (موثّق) |
| Mask input | `baseline.css` | القناع: سكربت (موثّق) |
| PIN / OTP input | `inputs.css` | أصلي (`data-group="otp"`، أرقام LTR) |

## الدفعة ٣ — مدخلات ١٩–٣٥

| البند | الشكل | السلوك |
| --- | --- | --- |
| Input group / addons | `inputs.css` | أصلي (`data-group="addon"`) |
| Label | `baseline.css` | أصلي (`<label for>`) |
| Field / Form field | `baseline.css` | أصلي (تسمية + وصف + خطأ كعناصر) |
| Fieldset / Legend | `baseline.css` | أصلي |
| Form | `baseline.css` | أصلي |
| Helper text / description | `baseline.css` | أصلي (`<small>` تحت الحقل) |
| Color input | `inputs.css` | أصلي (`type="color"`) |
| Editable / inline edit | `inputs.css` | أصلي (`contenteditable`) |
| Menu button | `inputs.css` | أصلي (`popovertarget` + `popover`) |
| Close button | `inputs.css` | أصلي (`data-close`) |
| Tags / Pills input | `inputs.css` | إنشاء الوسم من الكتابة: سكربت (موثّق) |
| Mentions | — | فتح القائمة وتصفية الأسماء: سكربت (موثّق) |
| Clipboard / copy button | — | Clipboard API: سكربت (موثّق) |
| JSON input | — | التحقق من الصيغة: سكربت (موثّق) |
| Signature pad | — | canvas + pointer: سكربت (موثّق) |
| Image cropper | — | canvas + هندسة القص: سكربت (موثّق) |
| Validator | — | قياس قوة الإدخال: سكربت (موثّق) |

الستة الأخيرة معاها شكل في الـCSS، وسلوكها مكتوب هنا: مفيش سطر جافاسكريبت في
الملف الأساسي، والسكربت بتاع التطبيق.
