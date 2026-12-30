<div dir="rtl">

# Angular بالعربية

ترجمة عربية **غير رسمية** لتوثيق Angular المنشور على [angular.dev](https://angular.dev/).

**الموقع:** https://moamen-ui.github.io/angular-ar/

هذا المشروع مستقل، ولا يتبع Google ولا فريق Angular، ولم يعتمده أي منهما.

## عن الترجمة

- تُرجم المحتوى إلى العربية ورُوجع **بأدوات الذكاء الاصطناعي**، فقد تجد فيه أخطاء. عند الشك، ارجع إلى الأصل الإنجليزي.
- النص الأصلي والموقع من إعداد Google والمساهمين في Angular، والترجمة مبنية على الإصدار [`70ea353a`](https://github.com/angular/angular/commit/70ea353a47673476d46724308220a7db1747e77d) من مستودع Angular.
- ما زالت بالإنجليزية: أوصاف مرجع API وأوامر CLI، لأنها تُستخرج من شيفرة Angular نفسها، وخطوات دليل التحديث.
- المصطلحات التقنية مكتوبة بالإنجليزية داخل النص، وكلمات البرمجة العامة بالعربية ومعها الأصل الإنجليزي بين قوسين عند أول ورود في كل قسم. القاعدة كاملة في [TERMS.md](TERMS.md)، ومقابل كل مصطلح ومعناه في صفحة [المصطلحات](https://moamen-ui.github.io/angular-ar/reference/glossary)، وهي من إضافتنا وليست في الأصل.
- طُبّقت هذه القاعدة على كل الصفحات في 30 ديسمبر 2026 بأدوات الذكاء الاصطناعي. فُحصت كل الصفحات آليًا (الشيفرة والروابط والمصطلحات)، وأُعيدت قراءة 97 صفحة كاملةً من أصل 393 في جولة منفصلة بالأدوات نفسها. لم يراجعها إنسان صفحةً صفحة.

## وجدت خطأ؟

افتح [بلاغًا في هذا المستودع](https://github.com/moamen-ui/angular-ar/issues)، واذكر رابط الصفحة والجملة، والصياغة التي تقترحها إن وُجدت.

أما أخطاء النص الإنجليزي الأصلي فمكانها [مستودع Angular](https://github.com/angular/angular/issues).

وتصلنا ملاحظات القرّاء عبر [PinSay](https://pinsay.dev)، ويُرسَل مع الملاحظة نصها وعنوان الصفحة والعنصر المختار ومقاس نافذة الصفحة والمتصفح والمنطقة الزمنية وصورة للصفحة، ولا يُرسَل الاسم ولا البريد الإلكتروني إلا إذا كتبهما القارئ. وإذا اختار القارئ «إبلاغ عن مشكلة» يصل أيضًا ما ظهر في الصفحة من أخطاء وعناوين طلباتها الأخيرة. ويُحمَّل زر PinSay نفسه من خادمها عند كل زيارة، فيصل إليها عنوان جهاز القارئ ونوع المتصفح كما يحدث مع أي سكربت خارجي.

## بناء الموقع

يحتوي هذا المستودع على ملفات موقع التوثيق (المجلد `adev`) بعد ترجمتها وتعديلها، لا على مستودع Angular كاملًا. لبناء الموقع:

1. انسخ مستودع Angular عند الإصدار المذكور أعلاه.
2. استبدل المجلد `adev` فيه بالمجلد `adev` من هذا المستودع.
3. ابنِ الموقع بأداة Bazel.
4. أنشئ فهرس البحث بأداة [Pagefind](https://pagefind.app/).

نفّذ الخطوات كلها، ومنها نسخ الناتج، على **قرص يفرّق بين الأحرف الكبيرة والصغيرة** (مثل Linux). في المرجع صفحات لا تختلف إلا في حالة الأحرف، مثل `Input` و`input`، والقرص المعتاد في macOS وWindows يُبقي واحدة من كل اثنتين.

</div>

```bash
git clone https://github.com/angular/angular.git
git clone https://github.com/moamen-ui/angular-ar.git
cd angular
git checkout 70ea353a47673476d46724308220a7db1747e77d
rm -rf adev
cp -R ../angular-ar/adev adev

pnpm install --frozen-lockfile
pnpm bazel build //adev:build.production

# The build output is read-only and contains links: copy the real files.
cp -RL dist/bin/adev/dist/browser ../site
chmod -R u+w ../site
cp ../site/404/index.html ../site/404.html
touch ../site/.nojekyll
cp ../angular-ar/adev/src/assets/stats.js ../site/assets/stats.js

npx pagefind@1.6.0 --site ../site
```

<div dir="rtl">

الناتج في المجلد `site`، وهو مبني ليعمل من المسار `/angular-ar/`.

## الترخيص

- **التوثيق وترجمته:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). المحتوى الأصلي من Google والمساهمين، والتغيير هو ترجمته إلى العربية.
- **الشيفرة:** [رخصة MIT](LICENSE)، وأصلها من مستودع Angular، مع تعديلات للعربية والاتجاه من اليمين إلى اليسار والبحث.
- **خط ثمانية (Thmanyah Sans):** ملك لـ[ثمانية](https://font.thmanyah.com/) وله ترخيصه الخاص، ونستخدمه هنا بإذن. **لا يشمله ترخيص هذا المستودع**، فلا تأخذ ملفاته من هنا، بل من موقعه الرسمي.
- اسم Angular وشعاره ملك لشركة Google، ويُستخدمان هنا للدلالة على موضوع التوثيق فقط.

من إعداد مشروع [تعريب](https://github.com/moamen-ui/taareeb).

</div>

---

## In English

An **unofficial** Arabic translation of the Angular documentation ([angular.dev](https://angular.dev/)), published at https://moamen-ui.github.io/angular-ar/. It is not affiliated with or endorsed by Google or the Angular team.

- **Translation:** made and checked with AI tools, from upstream commit [`70ea353a`](https://github.com/angular/angular/commit/70ea353a47673476d46724308220a7db1747e77d). API and CLI descriptions and the update guide's steps are still in English.
- **Terms:** technical terms stay in English in the text; general programming words are Arabic with the English in brackets at the first use in each section ([TERMS.md](TERMS.md)). The [glossary page](https://moamen-ui.github.io/angular-ar/reference/glossary) gives the Arabic equivalent of each; it is our addition. The rule was applied to all pages with AI tools on 30 December 2026: every page was checked by script (code, links, terms), and 97 of the 393 changed pages were read again in full by a separate AI run. No person has reviewed them page by page.
- **Licence:** the original is by Google and contributors. The documentation and its translation are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the code is under the [MIT licence](LICENSE).
- **Typeface:** Thmanyah Sans belongs to [Thmanyah](https://font.thmanyah.com/) and has its own licence. It is used here with permission and is **not** covered by this repository's licence. Do not take the font files from here.
- **Build:** the Angular repository at that commit, with its `adev` folder replaced by the one here, then `//adev:build.production` and Pagefind, on a case-sensitive disk (commands above).
- **Mistakes:** please [open an issue](https://github.com/moamen-ui/angular-ar/issues).
- **Feedback:** remarks from readers are received through [PinSay](https://pinsay.dev). A remark comes with its text, the page address, the chosen element, the window size, the browser, the time zone and a picture of the page; the name and email only when the reader writes them. With a bug report, the page's errors and recent request addresses come too. The PinSay button itself is loaded from its server on every visit, so it receives the reader's device address and browser type then, as with any external script.

Made by [Taareeb](https://github.com/moamen-ui/taareeb).
