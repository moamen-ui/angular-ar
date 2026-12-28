# استيراد الصيغ العامة لبيانات اللغة المحلية

يضمّن [Angular CLI][CliMain] بيانات اللغة المحلية (locale) تلقائيًا إذا شغّلت أمر [`ng build`][CliBuild] مع الخيار `--localize`.

```shell
ng build --localize
```

HELPFUL: يحتوي التثبيت الأولي لـ Angular بالفعل على بيانات اللغة المحلية للإنجليزية في الولايات المتحدة \(`en-US`\).
يضمّن [Angular CLI][CliMain] بيانات اللغة المحلية تلقائيًا ويضبط قيمة `LOCALE_ID` عندما تستخدم الخيار `--localize` مع أمر [`ng build`][CliBuild].

تحتوي الحزمة `@angular/common` على npm على ملفات بيانات اللغات المحلية.
تتوفّر الصيغ العامة (global variants) لبيانات اللغة المحلية في `@angular/common/locales/global`.

## مثال `import` للفرنسية {#import-example-for-french}

على سبيل المثال، يمكنك استيراد الصيغ العامة للفرنسية \(`fr`\) في `main.ts` حيث تُمهّد تشغيل التطبيق (bootstrap).

<docs-code header="src/main.ts (import locale)" path="adev/src/content/examples/i18n/src/main.ts" region="global-locale"/>

HELPFUL: في تطبيق يستخدم `NgModules`، تستورده في `app.module`.

[CliMain]: cli 'CLI Overview and Command Reference | Angular'
[CliBuild]: cli/build 'ng build | CLI | Angular'
