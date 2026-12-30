# توليد الشيفرة باستخدام الـ schematics

الـ schematic مولّد شيفرة يعتمد على الـ templates ويدعم المنطق المعقد.
وهو مجموعة من التعليمات لتحويل مشروع برمجي بتوليد الشيفرة أو تعديلها.
تُحزَّم الـ schematics في مجموعات (collection) وتُثبَّت عبر npm.

يمكن أن تكون مجموعة الـ schematics أداة قوية لإنشاء أي مشروع برمجي وتعديله وصيانته، لكنها مفيدة على وجه الخصوص لتخصيص مشاريع Angular بما يلائم الاحتياجات الخاصة بمؤسستك.
فقد تستخدم الـ schematics مثلًا لتوليد أنماط واجهة مستخدم شائعة الاستخدام أو components محددة، باستخدام templates أو تخطيطات معرّفة مسبقًا.
استخدم الـ schematics لفرض القواعد والاصطلاحات المعمارية، بما يجعل مشاريعك متسقة وقابلة للعمل معًا.

## الـ schematics في Angular CLI {#schematics-for-the-angular-cli}

الـ schematics جزء من منظومة Angular.
يستخدم Angular CLI الـ schematics لتطبيق التحويلات على مشروع تطبيق ويب.
ويمكنك تعديل هذه الـ schematics، وتعريف schematics جديدة لأداء أمور مثل تحديث شيفرتك لإصلاح التغييرات الكاسرة (breaking change) في إحدى الـ dependencies مثلًا، أو لإضافة خيار إعداد جديد أو إطار عمل (framework) إلى مشروع موجود.

تُشغَّل الـ schematics المضمَّنة في المجموعة `@schematics/angular` افتراضيًا بواسطة الأمرين `ng generate` و`ng add`.
تحتوي الـ package على schematics مسمّاة تضبط الخيارات المتاحة في الـ CLI للأوامر الفرعية للأمر `ng generate`، مثل `ng generate component` و`ng generate service`.
والأوامر الفرعية للأمر `ng generate` اختصارات للـ schematics المقابلة لها.
لتحديد schematic معين، أو مجموعة (collection) من الـ schematics، وتنفيذه، استخدم الصياغة الطويلة:

```shell

ng generate my-schematic-collection:my-schematic-name

```

### ضبط الـ schematics الخاصة بالـ CLI {#configuring-cli-schematics}

من الـ JSON schema المرتبط بالـ schematic يعرف Angular CLI الخيارات المتاحة للأوامر والأوامر الفرعية، وهو الذي يحدد القيم الافتراضية.
ويمكن تجاوز هذه القيم الافتراضية بتمرير قيمة مختلفة للخيار في سطر الأوامر.
راجع [إعدادات الـ workspace](reference/configs/workspace-config) لمعرفة كيفية تغيير القيم الافتراضية لخيارات التوليد في الـ workspace.

تُجمع الـ JSON schemas الخاصة بالـ schematics الافتراضية، التي يستخدمها الـ CLI لتوليد المشاريع وأجزائها، في الـ package [`@schematics/angular`](https://github.com/angular/angular-cli/tree/main/packages/schematics/angular).
ويصف الـ schema الخيارات المتاحة في الـ CLI لكل أمر فرعي من أوامر `ng generate`، كما تظهر في مُخرجات `--help`.

### التنسيق التلقائي {#automatic-formatting}

إذا كان [Prettier](https://prettier.io/) أو [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) مثبّتًا في الـ workspace، ينسّق Angular CLI تلقائيًا أي ملفات تنشئها أو تعدّلها الـ schematics والـ migrations الخاصة بـ `ng update`.
ولا ينسّق الـ CLI إلا الملفات المتأثرة، ويترك جميع الملفات الأخرى دون مساس.

## تطوير الـ schematics للمكتبات {#developing-schematics-for-libraries}

بصفتك مطوّر مكتبة، يمكنك إنشاء مجموعاتك الخاصة (collection) من الـ schematics المخصصة لدمج مكتبتك مع Angular CLI.

- يتيح _add schematic_ للمطورين تثبيت مكتبتك في Angular workspace باستخدام `ng add`
- يمكن لـ _generation schematics_ أن تحدد للأوامر الفرعية للأمر `ng generate` كيفية تعديل المشاريع، وإضافة الإعدادات والسكربتات، وإنشاء هياكل العناصر المعرّفة في مكتبتك
- يمكن لـ _update schematic_ أن يحدد للأمر `ng update` كيفية تحديث الـ dependencies الخاصة بمكتبتك والتكيف مع التغييرات الكاسرة (breaking change) عند إصدارك نسخة جديدة

لمزيد من التفاصيل حول شكل هذه الـ schematics وكيفية إنشائها، راجع:

<docs-pill-row>
  <docs-pill href="tools/cli/schematics-authoring" title="تأليف الـ schematics"/>
  <docs-pill href="tools/cli/schematics-for-libraries" title="الـ schematics للمكتبات"/>
</docs-pill-row>

### الـ add schematics {#add-schematics}

عادةً ما يُقدَّم _add schematic_ مع المكتبة، حتى يمكن إضافتها إلى مشروع موجود باستخدام `ng add`.
يستخدم الأمر `add` الـ package manager لديك لتنزيل الـ dependencies الجديدة، ويستدعي سكربت تثبيت منفَّذًا على شكل schematic.

فمثلًا، يوجّه الـ schematic [`@angular/material`](https://material.angular.dev/guide/schematics) الأمرَ `add` إلى تثبيت Angular Material وإعدادها مع نظام السمات (theming)، وتسجيل components ابتدائية جديدة يمكن إنشاؤها باستخدام `ng generate`.
اطّلع على هذا الـ schematic بوصفه مثالًا ونموذجًا لـ add schematic الخاص بك.

كما تدعم مكتبات الشركاء والجهات الخارجية Angular CLI بـ add schematics.
فمثلًا، يضيف `@ng-bootstrap/schematics` مكتبة [ng-bootstrap](https://ng-bootstrap.github.io) إلى التطبيق، ويثبّت `@clr/angular` مكتبة [Clarity من VMWare](https://clarity.design/documentation/get-started) ويعدّها.

يمكن لـ _add schematic_ أيضًا أن يحدّث المشروع بتغييرات في الإعدادات، أو يضيف dependencies إضافية \(مثل polyfills\)، أو ينشئ شيفرة إعداد خاصة بالـ package.
فمثلًا، يحوّل الـ schematic `@angular/pwa` تطبيقك إلى PWA بإضافة ملف بيان التطبيق (manifest) والـ service worker.

### الـ generation schematics {#generation-schematics}

الـ generation schematics هي تعليمات للأمر `ng generate`.
تستخدم الأوامر الفرعية الموثَّقة الـ generation schematics الافتراضية في Angular، لكن يمكنك تحديد schematic مختلف \(بدلًا من الأمر الفرعي\) لتوليد عنصر معرّف في مكتبتك.

فمثلًا، يوفر Angular Material generation schematics للـ components الخاصة بواجهة المستخدم التي تعرّفها.
يستخدم الأمر التالي إحدى هذه الـ schematics لعرض جدول `<mat-table>` من Angular Material مُعدّ مسبقًا بمصدر بيانات للفرز وتقسيم الصفحات.

```shell

ng generate @angular/material:table <component-name>

```

### الـ update schematics {#update-schematics}

يمكن استخدام الأمر `ng update` لتحديث الـ dependencies الخاصة بالمكتبات في الـ workspace لديك.
إذا لم تمرّر أي خيارات أو استخدمت خيار المساعدة، يفحص الأمر الـ workspace ويقترح المكتبات المراد تحديثها.

```shell

ng update
We analyzed your package.json, there are some packages to update:

    Name                                      Version                     Command to update
    --------------------------------------------------------------------------------
    @angular/cdk                       7.2.2 -> 7.3.1           ng update @angular/cdk
    @angular/cli                       7.2.3 -> 7.3.0           ng update @angular/cli
    @angular/core                      7.2.2 -> 7.2.3           ng update @angular/core
    @angular/material                  7.2.2 -> 7.3.1           ng update @angular/material
    rxjs                                      6.3.3 -> 6.4.0           ng update rxjs

```

إذا مرّرت للأمر مجموعة من المكتبات المراد تحديثها، فإنه يحدّث تلك المكتبات، والـ peer dependencies الخاصة بها، والـ peer dependencies التي تعتمد عليها.

HELPFUL: إذا وُجد تعارض \(على سبيل المثال، إذا تعذرت مطابقة الـ peer dependencies بنطاق [semver](https://semver.org) بسيط\)، فإن الأمر يُصدر خطأً ولا يغيّر شيئًا في الـ workspace.

نوصي بألا تفرض تحديث جميع الـ dependencies بشكل افتراضي.
جرّب أولًا تحديث dependencies محددة.

لمزيد من المعلومات حول آلية عمل الأمر `ng update`، راجع [أمر التحديث](https://github.com/angular/angular-cli/blob/main/docs/specifications/update.md).

إذا أنشأت إصدارًا جديدًا من مكتبتك يتضمن تغييرات قد تكون كاسرة (breaking change)، يمكنك توفير _update schematic_ يمكّن الأمر `ng update` من معالجة أي تغييرات من هذا النوع تلقائيًا في المشروع الذي يجري تحديثه.

على سبيل المثال، لنفترض أنك تريد تحديث مكتبة Angular Material.

```shell
ng update @angular/material
```

يحدّث هذا الأمر كلًّا من `@angular/material` والـ dependency الخاص به `@angular/cdk` في ملف `package.json` الخاص بالـ workspace.
وإذا احتوى أي من الـ packages على update schematic يغطي الـ migration من الإصدار الحالي إلى إصدار جديد، فإن الأمر يشغّل ذلك الـ schematic على الـ workspace.
