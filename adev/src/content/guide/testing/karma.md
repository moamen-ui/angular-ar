# الاختبار باستخدام Karma وJasmine

مع أن [Vitest](https://vitest.dev) هو مشغّل الاختبارات الافتراضي لمشاريع Angular الجديدة، فإن [Karma](https://karma-runner.github.io) لا يزال مشغّل اختبارات مدعومًا وواسع الاستخدام. يقدّم هذا الدليل تعليمات لاختبار تطبيق Angular باستخدام مشغّل الاختبارات Karma مع إطار الاختبار [Jasmine](https://jasmine.github.io).

## إعداد Karma وJasmine {#setting-up-karma-and-jasmine}

يمكنك إعداد Karma وJasmine لمشروع جديد أو إضافتهما إلى مشروع قائم.

### للمشاريع الجديدة {#for-new-projects}

لإنشاء مشروع جديد مهيأ مسبقًا بـ Karma وJasmine، شغّل الأمر `ng new` مع الخيار `--test-runner=karma`:

```shell
ng new my-karma-app --test-runner=karma
```

### للمشاريع القائمة {#for-existing-projects}

لإضافة Karma وJasmine إلى مشروع قائم، اتبع الخطوات التالية:

1.  **ثبّت الـ packages اللازمة:**

    <docs-code-multifile>
      <docs-code header="npm" language="shell">
        npm install --save-dev karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core @types/jasmine
      </docs-code>
      <docs-code header="yarn" language="shell">
        yarn add --dev karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core @types/jasmine
      </docs-code>
      <docs-code header="pnpm" language="shell">
        pnpm add -D karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core @types/jasmine
      </docs-code>
      <docs-code header="bun" language="shell">
        bun add --dev karma karma-chrome-launcher karma-coverage karma-jasmine karma-jasmine-html-reporter jasmine-core @types/jasmine
      </docs-code>
    </docs-code-multifile>

2.  **اضبط مشغّل الاختبارات في `angular.json`:**

    في ملف `angular.json`، ابحث عن الهدف `test` واضبط الخيار `runner` على `karma`:

    ```json
    {
      // ...
      "projects": {
        "your-project-name": {
          // ...
          "architect": {
            "test": {
              "builder": "@angular/build:unit-test",
              "options": {
                "runner": "karma"
                // ... other options
              }
            }
          }
        }
      }
    }
    ```

3.  **حدّث `tsconfig.spec.json` لأنواع (type) Jasmine:**

    لضمان أن يتعرّف TypeScript على دوال (function) الاختبار العامة مثل `describe` و`it`، أضف `"jasmine"` إلى المصفوفة `types` في ملف `tsconfig.spec.json`:

    ```json
    {
      // ...
      "compilerOptions": {
        // ...
        "types": ["jasmine"]
      }
      // ...
    }
    ```

## تشغيل الاختبارات {#running-tests}

بعد إعداد مشروعك، شغّل الاختبارات باستخدام الأمر [`ng test`](cli/test):

```shell
ng test
```

يبني الأمر `ng test` التطبيق في _وضع المراقبة_ ويشغّل [مشغّل الاختبارات Karma](https://karma-runner.github.io).

وتبدو مخرجات وحدة التحكم (console) على النحو الآتي:

```shell

02 11 2022 09:08:28.605:INFO [karma-server]: Karma v6.4.1 server started at http://localhost:9876/
02 11 2022 09:08:28.607:INFO [launcher]: Launching browsers Chrome with concurrency unlimited
02 11 2022 09:08:28.620:INFO [launcher]: Starting browser Chrome
02 11 2022 09:08:31.312:INFO [Chrome]: Connected on socket -LaEYvD2R7MdcS0-AAAB with id 31534482
Chrome: Executed 3 of 3 SUCCESS (0.193 secs / 0.172 secs)
TOTAL: 3 SUCCESS

```

يُعرض ناتج الاختبار في المتصفح باستخدام [Karma Jasmine HTML Reporter](https://github.com/dfederm/karma-jasmine-html-reporter).

<img alt="مولّد تقارير Jasmine HTML في المتصفح" src="assets/images/guide/testing/initial-jasmine-html-reporter.png">

انقر على صف اختبار لإعادة تشغيل ذلك الاختبار وحده، أو انقر على وصف لإعادة تشغيل الاختبارات في مجموعة الاختبارات المحددة ("test suite").

وفي الأثناء يراقب الأمر `ng test` التغييرات. لترى ذلك عمليًا، أجرِ تغييرًا صغيرًا على ملف مصدري واحفظه. ستُشغَّل الاختبارات من جديد، ويتحدّث المتصفح، وتظهر نتائج الاختبار الجديدة.

## الإعدادات {#configuration}

يتولى Angular CLI إعداد Jasmine وKarma نيابة عنك. فهو يبني الإعدادات الكاملة في الذاكرة، استنادًا إلى الخيارات المحددة في ملف `angular.json`.

### تخصيص إعدادات Karma {#customizing-karma-configuration}

إذا أردت تخصيص Karma، يمكنك إنشاء ملف `karma.conf.js` بتشغيل الأمر التالي:

```shell
ng generate config karma
```

HELPFUL: اقرأ المزيد عن إعداد Karma في [دليل إعدادات Karma](https://karma-runner.github.io/6.4/config/configuration-file.html).

### ضبط مشغّل الاختبارات في `angular.json` {#setting-the-test-runner-in-angularjson}

لتعيين Karma صراحةً مشغّلًا للاختبارات في مشروعك، حدّد موقع الهدف `test` في ملف `angular.json` واضبط الخيار `runner` على `karma`:

```json
{
  // ...
  "projects": {
    "your-project-name": {
      // ...
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "runner": "karma"
            // ... other options
          }
        }
      }
    }
  }
}
```

## فرض حد أدنى لتغطية الشيفرة {#code-coverage-enforcement}

لفرض حد أدنى لمستوى تغطية الشيفرة، يمكنك استخدام الخاصية `check` في قسم `coverageReporter` من ملف `karma.conf.js`.

على سبيل المثال، لاشتراط تغطية لا تقل عن 80%:

```javascript
coverageReporter: {
  dir: require('path').join(__dirname, './coverage/<project-name>'),
  subdir: '.',
  reporters: [
    { type: 'html' },
    { type: 'text-summary' }
  ],
  check: {
    global: {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80
    }
  }
}
```

سيؤدي هذا إلى فشل تشغيل الاختبارات إذا لم تتحقق حدود التغطية المحددة.

## الاختبار في التكامل المستمر {#testing-in-continuous-integration}

لتشغيل اختبارات Karma في بيئة تكامل مستمر (CI)، استخدم الأمر التالي:

```shell
ng test --no-watch --no-progress --browsers=ChromeHeadless
```

NOTE: خيارا سطر الأوامر `--no-watch` و`--no-progress` ضروريان لـ Karma في بيئات CI لضمان أن تُشغَّل الاختبارات مرة واحدة وتنتهي انتهاءً سليمًا. كما أن خيار سطر الأوامر `--browsers=ChromeHeadless` أساسي لتشغيل الاختبارات في بيئة متصفح دون واجهة رسومية.

## تصحيح أخطاء الاختبارات {#debugging-tests}

إذا لم تكن اختباراتك تعمل كما تتوقع، يمكنك فحصها وتصحيح أخطائها في المتصفح.

لتصحيح أخطاء تطبيق باستخدام مشغّل الاختبارات Karma:

1.  أظهِر نافذة متصفح Karma. راجع [الإعداد للاختبار](guide/testing#set-up-for-testing) إذا احتجت إلى مساعدة في هذه الخطوة.
2.  انقر على الزر **DEBUG** لفتح علامة تبويب جديدة في المتصفح وإعادة تشغيل الاختبارات.
3.  افتح **أدوات المطوّر** في المتصفح. في Windows، اضغط `Ctrl-Shift-I`. وفي macOS، اضغط `Command-Option-I`.
4.  اختر قسم **Sources**.
5.  اضغط `Control/Command-P`، ثم ابدأ بكتابة اسم ملف الاختبار لفتحه.
6.  ضع نقطة توقف في الاختبار.
7.  حدّث المتصفح، ولاحظ كيف يتوقف عند نقطة التوقف.

<img alt="تصحيح Karma" src="assets/images/guide/testing/karma-1st-spec-debug.png">
