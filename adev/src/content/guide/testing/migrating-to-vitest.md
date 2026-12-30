# الانتقال من Karma إلى Vitest

يستخدم Angular CLI [Vitest](https://vitest.dev/) مشغّلًا افتراضيًا لاختبارات الوحدة (unit tests) في المشاريع الجديدة. يقدم هذا الدليل تعليمات للانتقال بمشروع قائم من Karma وJasmine إلى Vitest.

IMPORTANT: يُعد الانتقال بمشروع قائم إلى Vitest أمرًا تجريبيًا (experimental). وتتطلب هذه العملية أيضًا استخدام نظام البناء `application`، وهو الافتراضي لجميع المشاريع المُنشأة حديثًا.

## خطوات الـ migration اليدوية {#manual-migration-steps}

قبل استخدام الـ schematic الخاص بإعادة الهيكلة الآلية، يجب أن تحدّث مشروعك يدويًا ليستخدم مشغّل اختبارات Vitest.

### 1. تثبيت الـ dependencies {#1-install-dependencies}

ثبّت `vitest` ومكتبة لمحاكاة DOM. مع أن الاختبار في المتصفح لا يزال ممكنًا (انظر [الخطوة 5](#5-configure-browser-mode-optional))، يستخدم Vitest افتراضيًا مكتبة لمحاكاة DOM لمحاكاة بيئة المتصفح داخل Node.js من أجل تنفيذ أسرع للاختبارات. يكتشف CLI تلقائيًا `happy-dom` ويستخدمه إذا كان مثبتًا؛ وإلا فيلجأ إلى `jsdom`. يجب أن يكون أحد هذه الـ packages مثبتًا.

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install --save-dev vitest jsdom
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add --dev vitest jsdom
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add -D vitest jsdom
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add --dev vitest jsdom
  </docs-code>
</docs-code-multifile>

### 2. تحديث `angular.json` {#2-update-angularjson}

في ملف `angular.json`، ابحث عن الهدف `test` الخاص بمشروعك وغيّر `builder` إلى `@angular/build:unit-test`.

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test"
        }
      }
    }
  }
}
```

القيم الافتراضية للـ builder `unit-test` هي `"tsConfig": "tsconfig.spec.json"` و`"buildTarget": "::development"`. يمكنك تعيين هذه الخيارات صراحةً إذا كان مشروعك يتطلب قيمًا مختلفة. على سبيل المثال، إذا كان إعداد البناء `development` مفقودًا أو كنت تحتاج إلى خيارات مختلفة للاختبار، فيمكنك إنشاء إعداد بناء باسم `testing` أو باسم مشابه واستخدامها في `buildTarget`.

كان الـ builder `@angular/build:karma` يسمح سابقًا بضبط خيارات البناء (مثل `polyfills` أو `assets` أو `styles`) مباشرةً داخل الهدف `test`. أما الـ builder الجديد `@angular/build:unit-test` فلا يدعم ذلك. إذا كانت خيارات البناء الخاصة بالاختبار تختلف عن إعداد البناء `development` الحالي، فيجب أن تنقلها إلى إعداد هدف بناء مخصص. وإذا كانت خيارات بناء الاختبار تطابق بالفعل إعداد البناء `development`، فلا يلزم أي إجراء.

### 3. التعامل مع إعدادات `karma.conf.js` المخصصة {#3-handle-custom-karmaconfjs-configurations}

لا تنتقل الإعدادات المخصصة في `karma.conf.js` تلقائيًا. قبل حذف ملف `karma.conf.js`، راجعه بحثًا عن أي إعدادات مخصصة تحتاج إلى الانتقال.

لكثير من خيارات Karma مقابلات في Vitest يمكن تعيينها في ملف إعداد Vitest مخصص (مثل `vitest.config.ts`) وربطه بملف `angular.json` عبر الخيار `runnerConfig`.

تشمل مسارات الـ migration الشائعة ما يلي:

- **أدوات التقارير (Reporters)**: يجب أن تحل أدوات تقارير متوافقة مع Vitest محل أدوات تقارير Karma. ويمكن غالبًا تهيئتها مباشرةً في `angular.json` ضمن الخاصية `test.options.reporters`. وللتهيئات الأكثر تقدمًا، استخدم ملف `vitest.config.ts` مخصصًا.
- **الـ Plugins**: قد تكون لـ plugins الخاصة بـ Karma مقابلات في Vitest ستحتاج إلى العثور عليها وتثبيتها. لاحظ أن تغطية الشيفرة (code coverage) ميزة أساسية في Angular CLI ويمكن تفعيلها باستخدام `ng test --coverage`.
- **مشغّلات المتصفحات المخصصة (Custom Browser Launchers)**: يحل محلها الخيار `browsers` في `angular.json` وتثبيت browser provider مثل `@vitest/browser-playwright`.

للإعدادات الأخرى، ارجع إلى [توثيق Vitest](https://vitest.dev/config/) الرسمي.

### 4. إزالة Karma وملفات `test.ts` {#4-remove-karma-and-testts-files}

يمكنك الآن حذف `karma.conf.js` و`src/test.ts` من مشروعك وإلغاء تثبيت الـ packages المتعلقة بـ Karma. تستند الأوامر التالية إلى الـ packages المثبتة في مشروع Angular CLI جديد؛ وقد تكون في مشروعك packages أخرى متعلقة بـ Karma يجب إزالتها.

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm uninstall karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn remove karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm remove karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core
  </docs-code>
  <docs-code header="bun" language="shell">
    bun remove karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core
  </docs-code>
</docs-code-multifile>

### 5. إعداد وضع المتصفح (اختياري) {#5-configure-browser-mode-optional}

إذا احتجت إلى تشغيل الاختبارات في متصفح حقيقي، فيجب أن تثبّت browser provider وتضبط ملف `angular.json`.

**ثبّت browser provider:**

اختر أحد الـ browser providers التالية بحسب احتياجاتك:

- **Playwright**: `@vitest/browser-playwright` لمتصفحات Chromium وFirefox وWebKit.
- **WebdriverIO**: `@vitest/browser-webdriverio` لمتصفحات Chrome وFirefox وSafari وEdge.
- **Preview**: `@vitest/browser-preview` لبيئات WebContainer (مثل StackBlitz).

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install --save-dev @vitest/browser-playwright
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add --dev @vitest/browser-playwright
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add -D @vitest/browser-playwright
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add --dev @vitest/browser-playwright
  </docs-code>
</docs-code-multifile>

**حدّث `angular.json` لوضع المتصفح:**

أضف الخيار `browsers` إلى خيارات الهدف `test`. يعتمد اسم المتصفح على الـ provider الذي ثبّته (مثل `chromium` لـ Playwright، و`chrome` لـ WebdriverIO).

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "browsers": ["chromium"]
          }
        }
      }
    }
  }
}
```

يُفعَّل وضع headless تلقائيًا إذا كان متغير البيئة `CI` معيّنًا أو إذا تضمّن اسم المتصفح "Headless" (مثل `ChromeHeadless`). وإلا فستعمل الاختبارات في متصفح بواجهة رسومية.

## إعادة هيكلة الاختبارات آليًا باستخدام الـ schematics {#automated-test-refactoring-with-schematics}

IMPORTANT: الـ schematic `refactor-jasmine-vitest` تجريبي (experimental) وقد لا يغطي جميع أنماط الاختبار الممكنة. راجع دائمًا التغييرات التي يجريها الـ schematic.

يوفّر Angular CLI الـ schematic `refactor-jasmine-vitest` لإعادة هيكلة اختبارات Jasmine تلقائيًا بحيث تستخدم Vitest.

### نظرة عامة {#overview}

يؤتمت الـ schematic التحويلات التالية في ملفات الاختبار (`.spec.ts`):

- يحوّل `fit` و`fdescribe` إلى `it.only` و`describe.only`.
- يحوّل `xit` و`xdescribe` إلى `it.skip` و`describe.skip`.
- يحوّل استدعاءات `spyOn` إلى `vi.spyOn` المكافئة.
- يضع `expect.objectContaining` محل `jasmine.objectContaining`.
- يضع `expect.any` محل `jasmine.any`.
- يضع `vi.fn` محل `jasmine.createSpy`.
- يحدّث `beforeAll` و`beforeEach` و`afterAll` و`afterEach` إلى مكافئاتها في Vitest.
- يحوّل `fail()` إلى `expect.fail()` في Vitest.
- يعدّل التوقعات (expectations) لتطابق الـ APIs الخاصة بـ Vitest
- يضيف تعليقات TODO للشيفرة التي لا يمكن تحويلها تلقائيًا

**لا** ينفّذ الـ schematic الإجراءات التالية:

- لا يثبّت `vitest` أو الـ dependencies الأخرى المتعلقة به.
- لا يغيّر `angular.json` لاستخدام الـ builder الخاص بـ Vitest، ولا ينقل أي خيارات بناء (مثل `polyfills` أو `styles`) من الهدف `test`.
- لا يزيل ملفي `karma.conf.js` و`test.ts`.
- لا يتعامل مع سيناريوهات الـ spies المعقدة أو المتداخلة، التي قد تتطلب إعادة هيكلة يدوية.

### تشغيل الـ schematic {#running-the-schematic}

بعد إعداد مشروعك لـ Vitest، يمكنك تشغيل الـ schematic لإعادة هيكلة ملفات الاختبار.

لإعادة هيكلة **جميع** ملفات الاختبار في مشروعك الافتراضي، شغّل:

```bash
ng g @schematics/angular:refactor-jasmine-vitest
```

### الخيارات {#options}

يمكنك استخدام الخيارات التالية لتخصيص سلوك الـ schematic:

| الخيار                   | الوصف                                                                                         |
| :----------------------- | :-------------------------------------------------------------------------------------------------- |
| `--project <name>`       | تحديد المشروع المطلوب إعادة هيكلته في workspace متعدد المشاريع. <br> مثال: `--project=my-lib`      |
| `--include <path>`       | إعادة هيكلة ملف أو مجلد محدد فقط. <br> مثال: `--include=src/app/app.component.spec.ts` |
| `--file-suffix <suffix>` | تحديد لاحقة مختلفة لملفات الاختبار. <br> مثال: `--file-suffix=.test.ts`              |
| `--add-imports`          | إضافة استيرادات `vitest` صريحة إذا كنت قد عطّلت المتغيرات العامة (globals) في إعداد Vitest.            |
| `--verbose`              | عرض تسجيل مفصل لجميع التحويلات المطبقة.                                                |
| `--browser-mode`         | إذا كنت تنوي تشغيل الاختبارات في وضع المتصفح.                                                     |

### بعد الانتقال {#after-migrating}

بعد اكتمال الـ schematic، من الممارسات الجيدة أن:

1.  **تشغّل اختباراتك**: نفّذ `ng test` للتأكد من أن جميع الاختبارات لا تزال تنجح بعد إعادة الهيكلة.
2.  **تراجع التغييرات**: اطّلع على التغييرات التي أجراها الـ schematic، مع الانتباه الشديد لأي اختبارات معقدة، خصوصًا تلك التي تتضمن الـ spies أو الـ mocks المتشابكة، لأنها قد تتطلب تعديلات يدوية إضافية.

يبني الأمر `ng test` التطبيق في _وضع المراقبة_ ويشغّل المشغّل المهيأ. يكون وضع المراقبة مفعّلًا افتراضيًا عند استخدام طرفية تفاعلية وعدم التشغيل على CI.

## الإعداد {#configuration}

يتولى Angular CLI ضبط Vitest نيابة عنك، إذ يبني الإعداد الكامل في الذاكرة استنادًا إلى الخيارات في `angular.json`.

### إعداد Vitest المخصص {#custom-vitest-configuration}

IMPORTANT: مع أن استخدام إعداد مخصص يتيح خيارات متقدمة، لا يقدم فريق Angular دعمًا مباشرًا للمحتويات المحددة لملف الإعداد أو لأي plugins من أطراف ثالثة تُستخدم ضمنه. كما سيتجاوز CLI بعض الخصائص (property) مثل `test.projects` و`test.include` لضمان التشغيل الصحيح.

يمكنك توفير ملف إعداد Vitest مخصص لتجاوز الإعدادات الافتراضية. للاطلاع على القائمة الكاملة بالخيارات المتاحة، راجع [توثيق Vitest](https://vitest.dev/config/) الرسمي.

**1. مسار مباشر:**
قدّم مسارًا مباشرًا إلى ملف إعداد Vitest في `angular.json`:

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {"runnerConfig": "vitest.config.ts"}
        }
      }
    }
  }
}
```

**2. البحث التلقائي عن الإعداد الأساسي:**
إذا ضبطت `runnerConfig` على `true`، فسيبحث الـ builder تلقائيًا عن ملف `vitest-base.config.*` مشترك في الـ roots الخاصة بمشروعك وبالـ workspace.

## رقعة `zone.js` لـ Vitest {#zonejs-vitest-patch}

لاستخدام دوال (function) مثل `fakeAsync` أو `flush` أو `waitForAsync`، أو لتمكين اختباراتك الحالية من العمل معها، يمكنك إضافة `zone.js/plugins/vitest-patch` إلى polyfills الخاصة بهدف الاختبار في `angular.json`.

ومع ذلك، نوصي بشدة بأن تبدأ التخطيط لتحويل مجموعات اختباراتك الحالية إلى `async` الأصلية ومؤقتات Vitest الوهمية (fake timers)، لأن هذا هو النهج المعتمد.

انظر [مثالًا هنا](/guide/testing/components-scenarios#async-test-with-a-vitest-fake-timers) على استخدام المؤقتات الوهمية مع Vitest.

## تقارير الأخطاء {#bug-reports}

أبلغ عن المشكلات وقدّم طلبات الميزات على [GitHub](https://github.com/angular/angular-cli/issues).

يرجى تقديم أصغر مثال يعيد إنتاج المشكلة حيثما أمكن، لمساعدة الفريق على معالجة المشكلات.
