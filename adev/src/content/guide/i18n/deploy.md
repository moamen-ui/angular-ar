# نشر عدة لغات محلية

إذا كان `myapp` هو المجلد الذي يحتوي على الملفات القابلة للتوزيع لمشروعك، فإنك عادةً تتيح نسخًا مختلفة للغات المحلية (locales) المختلفة في مجلدات خاصة بكل لغة محلية.
على سبيل المثال، تقع النسخة الفرنسية في المجلد `myapp/fr` وتقع النسخة الإسبانية في المجلد `myapp/es`.

يحدّد وسم HTML المسمى `base` مع السمة `href` معرّف URI الأساسي، أو URL، للروابط النسبية.
إذا ضبطت الخيار `"localize"` في ملف إعدادات بناء مساحة العمل [`angular.json`][GuideWorkspaceConfig] على `true` أو على مصفوفة من معرّفات اللغات المحلية، فإن CLI يعدّل قيمة `href` الأساسية لكل نسخة من التطبيق.
لتعديل قيمة `href` الأساسية لكل نسخة من التطبيق، يستخدم CLI القيمة `"subPath"` المضبوطة بوصفها مقطع URL للغة المحلية.
إذا لم تضبط `"subPath"`، فقيمته الافتراضية هي معرّف اللغة المحلية.
حدّد `"subPath"` لكل لغة محلية في ملف إعدادات بناء مساحة العمل [`angular.json`][GuideWorkspaceConfig].
يعرض المثال التالي `"subPath"` مضبوطًا على سلسلة فارغة.

<docs-code header="angular.json" path="adev/src/content/examples/i18n/angular.json" region="i18n-subPath"/>

## ضبط الخادم {#configure-a-server}

في النشر المعتاد لعدة لغات، تُقدَّم كل لغة من مجلد فرعي مختلف.
يُعاد توجيه المستخدمين إلى اللغة المفضّلة المحددة في المتصفح باستخدام ترويسة HTTP المسماة `Accept-Language`.
إذا لم يحدّد المستخدم لغة مفضّلة، أو إذا لم تكن اللغة المفضّلة متاحة، فإن الخادم يرجع إلى اللغة الافتراضية.
لتغيير اللغة، غيّر موقعك الحالي إلى مجلد فرعي آخر.
غالبًا ما يحدث تغيير المجلد الفرعي باستخدام قائمة مضمَّنة في التطبيق.

لمزيد من المعلومات حول كيفية نشر التطبيقات على خادم بعيد، راجع [النشر][GuideDeployment].

IMPORTANT: إذا كنت تستخدم [العرض من جهة الخادم](guide/ssr) مع ضبط `outputMode` على `server`، فإن Angular يتعامل تلقائيًا مع إعادة التوجيه ديناميكيًا بناءً على ترويسة HTTP المسماة `Accept-Language`. ويبسّط هذا النشر بإلغاء الحاجة إلى تعديلات يدوية على الخادم أو الإعدادات.

### مثال Nginx {#nginx-example}

يعرض المثال التالي إعدادات Nginx.

<docs-code path="adev/src/content/examples/i18n/doc-files/nginx.conf" language="nginx"/>

### مثال Apache {#apache-example}

يعرض المثال التالي إعدادات Apache.

<docs-code path="adev/src/content/examples/i18n/doc-files/apache2.conf" language="apache"/>

## العرض المسبق {#prerendering}

إذا ضبطت `outputMode` على `static`، فإن CLI يعرض مسبقًا (prerender) المسارات التي تضبطها مسارات الخادم لديك باستخدام `RenderMode.Prerender` لكل لغة محلية في وقت البناء، ولا ينتج خادمًا.
لمزيد من المعلومات، راجع [توليد تطبيق ثابت بالكامل](guide/ssr#generate-a-fully-static-application).
ولأنه لا يوجد خادم يختار اللغة، فإن إعدادات الاستضافة لديك هي التي تتولى إعادة التوجيه وصفحات عدم العثور.

### بنية المخرجات {#output-layout}

يكتب CLI كل لغة محلية في مجلد خاص بها داخل `browser/`.
يحتوي كل مجلد على HTML المعروض مسبقًا، والحزم، ونسخة من ملفات `public/` لتلك اللغة المحلية.
تتطابق السمة `lang` والعنصر `<base href>` في الصفحات المعروضة مسبقًا مع اللغة المحلية.

تفترض البنية التالية أن اللغة المحلية المصدر تُقدَّم من الجذر، كما هو موضّح في القسم التالي.

```text
browser/
├── index.html
├── about/index.html
├── tr/
│   ├── index.html
│   └── about/index.html
└── es/
    ├── index.html
    └── about/index.html
```

تستخدم صفحات الجذر `lang="en"` و`<base href="/">`. وتستخدم صفحات `tr/` القيمتين `lang="tr"` و`<base href="/tr/">`، وتستخدم صفحات `es/` القيمتين `lang="es"` و`<base href="/es/">`.

### تقديم اللغة المحلية المصدر من الجذر {#serve-the-source-locale-from-the-root}

لتقديم اللغة المحلية المصدر من `/` ووضع اللغات المحلية الأخرى تحتها، استخدم صياغة الكائن من `sourceLocale` واضبط `"subPath"` على سلسلة فارغة.

```json
{
  "i18n": {
    "sourceLocale": {
      "code": "en",
      "subPath": ""
    },
    "locales": {
      "tr": "src/locale/messages.tr.xlf",
      "es": "src/locale/messages.es.xlf"
    }
  }
}
```

دون `"subPath"` الفارغ، يضع CLI اللغة المحلية المصدر في مجلد خاص بها يحمل رمز اللغة المحلية، مثل `/en/`.

### إعادة توجيه المستخدمين إلى لغتهم {#redirect-users-to-their-language}

لا تعيد المخرجات الثابتة التوجيه بناءً على ترويسة HTTP المسماة `Accept-Language`.
اضبط المضيف لديك لإعادة التوجيه بناءً على تلك الترويسة.
يفترض مثالا [Nginx](#nginx-example) و[Apache](#apache-example) أن كل لغة محلية، بما فيها الافتراضية، توجد في مجلد فرعي خاص بها.
إذا كنت تقدّم اللغة المحلية المصدر من الجذر، فعدّل المثالين ليعيدا توجيه `/` للغات المحلية الأخرى فقط.

### صفحات عدم العثور {#not-found-pages}

لا يعرض CLI مسبقًا صفحة للمسار الشامل `**`.
للحصول على صفحة عدم العثور، صرّح بمسار محدد مثل `404` وتأكّد من أن مسارات الخادم لديك تعرضه مسبقًا.
عندئذ تحصل كل لغة محلية على صفحتها الخاصة، على سبيل المثال `/404/index.html` و`/tr/404/index.html`.
اضبط المضيف لديك لتقديم الصفحة المطابقة لمسار اللغة المحلية في عنوان URL المفقود، على سبيل المثال باستخدام `error_page` في Nginx أو `ErrorDocument` في Apache.

[CliBuild]: cli/build 'ng build | CLI | Angular'
[GuideDeployment]: tools/cli/deployment 'Deployment | Angular'
[GuideWorkspaceConfig]: reference/configs/workspace-config 'Angular workspace configuration | Angular'
