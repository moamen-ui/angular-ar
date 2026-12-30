# الإشارة إلى اللغات المحلية بالمعرّف

يستخدم Angular _معرّف اللغة المحلية (locale identifier)_ في Unicode \(Unicode locale ID\) للعثور على بيانات اللغة المحلية الصحيحة لتدويل (internationalization) السلاسل النصية (string).

<docs-callout title="معرّف اللغة المحلية في Unicode">

- يتوافق معرّف اللغة المحلية مع [المواصفة الأساسية لمستودع بيانات اللغات المحلية المشترك في Unicode (CLDR)][UnicodeCldrDevelopmentCoreSpecification].
  لمزيد من المعلومات عن معرّفات اللغات المحلية، راجع [معرّفات اللغة واللغة المحلية في Unicode][UnicodeCldrDevelopmentCoreSpecificationLocaleID].

- يستخدم CLDR وAngular [وسوم BCP 47][RfcEditorInfoBcp47] أساسًا لمعرّف اللغة المحلية

</docs-callout>

يحدد معرّف اللغة المحلية اللغة والبلد، ورمزًا اختياريًا لصيغ أو تقسيمات فرعية إضافية.
يتكون معرّف اللغة المحلية من معرّف اللغة، ثم رمز الشرطة \(`-`\)، ثم امتداد اللغة المحلية.

```html
{language_id}-{locale_extension}
```

HELPFUL: لترجمة مشروع Angular بدقة، عليك أن تقرر اللغات واللغات المحلية التي تستهدفها بالتدويل.

تشترك بلدان كثيرة في اللغة نفسها، لكنها تختلف في استخدامها.
وتشمل هذه الاختلافات قواعد اللغة وعلامات الترقيم وتنسيقات العملات والأعداد العشرية والتواريخ وغيرها.

في أمثلة هذا الدليل، استخدم اللغات واللغات المحلية التالية.

| اللغة      | اللغة المحلية            | معرّف اللغة المحلية في Unicode |
| :--------- | :----------------------- | :----------------------------- |
| الإنجليزية | كندا                     | `en-CA`                        |
| الإنجليزية | الولايات المتحدة الأمريكية | `en-US`                        |
| الفرنسية   | كندا                     | `fr-CA`                        |
| الفرنسية   | فرنسا                    | `fr-FR`                        |

يتضمن [مستودع Angular][GithubAngularAngularTreeMasterPackagesCommonLocales] اللغات المحلية الشائعة.

<docs-callout>
للاطلاع على قائمة برموز اللغات، راجع [ISO 639-2](https://www.loc.gov/standards/iso639-2).
</docs-callout>

## تعيين معرّف اللغة المحلية المصدر {#set-the-source-locale-id}

استخدم Angular CLI لتعيين اللغة المصدر التي تكتب بها الـ template الخاص بالـ component وشيفرته.

يستخدم Angular افتراضيًا `en-US` لغةً محلية مصدرًا لمشروعك.

لتغيير اللغة المحلية المصدر لمشروعك عند البناء، نفّذ الإجراءات التالية.

1. افتح ملف إعداد بناء الـ workspace [`angular.json`][GuideWorkspaceConfig].
2. أضف حقل `sourceLocale` داخل قسم `i18n` أو عدّله:

```json
{
  "projects": {
    "your-project": {
      "i18n": {
        "sourceLocale": "ca" // Use your desired locale code
      }
    }
  }
}
```

## قراءة اللغة المحلية النشطة خارج الـ dependency injection {#read-the-active-locale-outside-dependency-injection}

داخل الـ component أو الـ service، احقن الـ token `LOCALE_ID` للحصول على اللغة المحلية النشطة.

إذا لم تستطع حقن `LOCALE_ID`، كأن تكون في دالة (function) عادية خارج الـ injection context، فاقرأ `$localize.locale`.
يضبط كل بناء موطَّن هذه القيمة، وهي ما يقرؤه الـ factory الافتراضي لـ `LOCALE_ID`.
وإذا كان تطبيقك يوفر `LOCALE_ID` خاصًا به، فلن تعكس `$localize.locale` هذه القيمة.

```ts
declare const $localize: {locale?: string};

export const locale = (typeof $localize !== 'undefined' && $localize.locale) || 'en-US';
```

ضع هذا في ملف يحتوي على `import` أو `export`. وإذا كان مشروعك يتضمن أنواع `@angular/localize` بالفعل، فاحذف سطر `declare`.

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/i18n/format-data-locale" title="تنسيق البيانات حسب اللغة المحلية"/>
</docs-pill-row>

[GuideWorkspaceConfig]: reference/configs/workspace-config 'Angular workspace configuration | Angular'
[GithubAngularAngularTreeMasterPackagesCommonLocales]: https://github.com/angular/angular/tree/main/packages/common/locales 'angular/packages/common/locales | angular/angular | GitHub'
[RfcEditorInfoBcp47]: https://www.rfc-editor.org/info/bcp47 'BCP 47 | RFC Editor'
[UnicodeCldrDevelopmentCoreSpecification]: https://cldr.unicode.org/index/cldr-spec 'Core Specification | Unicode CLDR Project'
[UnicodeCldrDevelopmentCoreSpecificationLocaleID]: https://cldr.unicode.org/index/cldr-spec/picking-the-right-language-code 'Unicode Language and Locale Identifiers - Core Specification | Unicode CLDR Project'
