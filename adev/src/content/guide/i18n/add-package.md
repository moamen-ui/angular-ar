# إضافة الـ localize package

للاستفادة من ميزات التوطين (localization) في Angular، استخدم [Angular CLI][CliMain] لإضافة الـ package `@angular/localize` إلى مشروعك.

لإضافة الـ package `@angular/localize`، استخدم الأمر التالي لتحديث ملف `package.json` وملفات إعداد TypeScript في مشروعك.

<docs-code language="shell" path="adev/src/content/examples/i18n/doc-files/commands.sh" region="add-localize"/>

يضيف هذا الأمر `types: ["@angular/localize"]` إلى ملفات إعداد TypeScript.
كما يضيف السطر `/// <reference types="@angular/localize" />` في أعلى ملف `main.ts`، وهو المرجع إلى تعريف الأنواع.

HELPFUL: لمزيد من المعلومات عن ملفي `package.json` و`tsconfig.json`، راجع [الـ npm dependencies في الـ workspace][GuideNpmPackages] و[إعداد TypeScript][GuideTsConfig]. وللتعرّف على الـ Triple-slash Directives، زر [دليل TypeScript](https://www.typescriptlang.org/docs/handbook/triple-slash-directives.html#-reference-types-).

إذا لم تكن `@angular/localize` مثبَّتة وحاولت بناء نسخة موطَّنة من مشروعك (مثلًا عند استخدام سمات `i18n` في الـ templates)، فسيُصدر [Angular CLI][CliMain] خطأً يتضمن الخطوات التي يمكنك اتباعها لتفعيل i18n في مشروعك.

## الخيارات {#options}

| الخيار             | الوصف                                                                                                                                                                              | نوع القيمة | القيمة الافتراضية |
| :----------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------- | :---------------- |
| `--project`        | اسم المشروع.                                                                                                                                                                       | `string`   |
| `--use-at-runtime` | عند تعيينه، يمكن استخدام `$localize` في وقت التشغيل (runtime). كما تُدرج `@angular/localize` في قسم `dependencies` من ملف `package.json`، بدلًا من `devDependencies`، وهو الوضع الافتراضي. | `boolean`  | `false`           |

للاطلاع على مزيد من الخيارات المتاحة، راجع `ng add` في [Angular CLI][CliMain].

## ما التالي {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/i18n/locale-id" title="الإشارة إلى اللغات المحلية بالمعرّف"/>
</docs-pill-row>

[CliMain]: cli 'CLI Overview and Command Reference | Angular'
[GuideNpmPackages]: reference/configs/npm-packages 'Workspace npm dependencies | Angular'
[GuideTsConfig]: https://www.typescriptlang.org/docs/handbook/tsconfig-json.html 'TypeScript Configuration'
