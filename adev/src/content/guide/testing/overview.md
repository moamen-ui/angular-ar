# اختبار الوحدة

يساعدك اختبار تطبيق Angular على التأكد من أنه يعمل كما تتوقع. اختبارات الوحدة (unit tests) أساسية لاكتشاف الأخطاء مبكرًا، وضمان جودة الشيفرة، وتسهيل إعادة الهيكلة بأمان.

NOTE: يغطي هذا الدليل إعداد الاختبار الافتراضي لمشاريع Angular CLI الجديدة، الذي يستخدم Vitest. إذا كنت تنتقل بمشروع قائم من Karma، فراجع [دليل الانتقال من Karma إلى Vitest](guide/testing/migrating-to-vitest). لا يزال Karma مدعومًا؛ لمزيد من المعلومات، راجع [دليل الاختبار باستخدام Karma](guide/testing/karma).

## الإعداد للاختبار {#set-up-for-testing}

ينزّل Angular CLI ويثبّت كل ما تحتاجه لاختبار تطبيق Angular باستخدام [إطار الاختبار (framework) Vitest](https://vitest.dev). تتضمن المشاريع الجديدة `vitest` و`jsdom` افتراضيًا.

يشغّل Vitest اختبارات الوحدة (unit tests) في بيئة Node.js. ولمحاكاة DOM الخاص بالمتصفح، يستخدم Vitest مكتبة تسمى `jsdom`. يتيح ذلك تنفيذًا أسرع للاختبارات بتجنب العبء الإضافي لتشغيل متصفح. يمكنك أن تستعيض عن `jsdom` ببديل مثل `happy-dom` بتثبيته وإلغاء تثبيت `jsdom`. حاليًا، `jsdom` و`happy-dom` هما المكتبتان المدعومتان لمحاكاة DOM.

المشروع الذي تنشئه باستخدام CLI جاهز للاختبار فورًا. شغّل الأمر [`ng test`](cli/test):

```shell
ng test
```

يبني الأمر `ng test` التطبيق في _وضع المراقبة_ ويشغّل [مشغّل اختبارات Vitest](https://vitest.dev).

تبدو مخرجات وحدة التحكم كالتالي:

```shell
 ✓ src/app/app.spec.ts (2)
   ✓ App should create the app
   ✓ App should render title
 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  18:18:01
   Duration  2.46s (transform 615ms, setup 2ms, collect 2.21s, tests 5ms)
```

يراقب الأمر `ng test` أيضًا ملفاتك بحثًا عن التغييرات. إذا عدّلت ملفًا وحفظته، فستُشغَّل الاختبارات مرة أخرى.

## الإعداد {#configuration}

يتولى Angular CLI معظم إعدادات Vitest نيابة عنك. يمكنك تخصيص سلوك الاختبار بتعديل خيارات الهدف `test` في ملف `angular.json`.

### خيارات Angular.json {#angularjson-options}

- `include`: أنماط glob للملفات المطلوب تضمينها في الاختبار. القيمة الافتراضية `['**/*.spec.ts', '**/*.test.ts']`.
- `exclude`: أنماط glob للملفات المطلوب استبعادها من الاختبار.
- `setupFiles`: قائمة بمسارات ملفات الإعداد العامة (مثل polyfills أو الـ mocks العامة) التي تُنفَّذ قبل اختباراتك.
- `providersFile`: مسار ملف يصدّر مصفوفة (array) افتراضية من الـ providers الخاصة بـ Angular لبيئة الاختبار. يفيد ذلك في إعداد providers عامة للاختبار تُحقن في اختباراتك.
- `coverage`: قيمة منطقية (boolean) لتفعيل تقرير تغطية الشيفرة أو تعطيله. القيمة الافتراضية `false`.
- `browsers`: مصفوفة بأسماء المتصفحات لتشغيل الاختبارات في متصفح حقيقي (مثل `["chromium"]`). يتطلب تثبيت browser provider. راجع قسم [تشغيل الاختبارات في متصفح](#running-tests-in-a-browser) لمزيد من التفاصيل.

### إعداد الاختبار العام والـ providers {#global-test-setup-and-providers}

خيارا `setupFiles` و`providersFile` مفيدان بشكل خاص لإدارة إعداد الاختبار العام.

على سبيل المثال، يمكنك إنشاء ملف `src/test-providers.ts` لتوفير `provideHttpClientTesting` لجميع اختباراتك:

```typescript {header: "src/test-providers.ts"}
import {EnvironmentProviders, Provider} from '@angular/core';
import {provideHttpClientTesting} from '@angular/common/http/testing';

const testProviders: (Provider | EnvironmentProviders)[] = [provideHttpClientTesting()];

export default testProviders;
```

ثم تشير إلى هذا الملف في `angular.json`:

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "providersFile": "src/test-providers.ts"
          }
        }
      }
    }
  }
}
```

HELPFUL: عند إنشاء ملفات TypeScript جديدة لإعداد الاختبار أو الـ providers، مثل `src/test-providers.ts`، تأكد من تضمينها في ملف إعداد TypeScript الخاص باختبارات مشروعك (عادةً `tsconfig.spec.json`). يتيح ذلك لمصرِّف (compiler) TypeScript معالجة هذه الملفات بشكل صحيح أثناء الاختبار.

### إعداد Vitest المتقدمة {#advanced-vitest-configuration}

لحالات الاستخدام المتقدمة، يمكنك توفير ملف إعداد Vitest مخصص باستخدام الخيار `runnerConfig` في `angular.json`.

IMPORTANT: مع أن استخدام إعداد مخصص يتيح خيارات متقدمة، لا يقدم فريق Angular دعمًا لمحتويات ملف الإعداد أو لأي plugins من أطراف ثالثة. كما سيتجاوز CLI بعض الخصائص (property) مثل `test.projects` و`test.include` لضمان التكامل الصحيح.

يمكنك إنشاء ملف إعداد Vitest (مثل `vitest-base.config.mts`) والإحالة إليه في `angular.json`:

```json
{
  "projects": {
    "your-project-name": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "runnerConfig": "vitest-base.config.mts"
          }
        }
      }
    }
  }
}
```

يمكنك أيضًا توليد ملف إعداد أساسي باستخدام CLI:

```shell
ng generate config vitest
```

ينشئ هذا ملف `vitest-base.config.mts` يمكنك تخصيصه.

HELPFUL: اقرأ المزيد عن إعداد Vitest في [توثيق Vitest الرسمي](https://vitest.dev/config/).

## تغطية الشيفرة {#code-coverage}

يمكنك توليد تقرير تغطية الشيفرة بإضافة خيار سطر الأوامر `--coverage` إلى الأمر `ng test`. يُولَّد التقرير في المجلد `coverage/`.

لمزيد من المعلومات التفصيلية، راجع [دليل تغطية الشيفرة](guide/testing/code-coverage).

## تشغيل الاختبارات في متصفح {#running-tests-in-a-browser}

مع أن بيئة Node.js الافتراضية أسرع لمعظم اختبارات الوحدة (unit tests)، يمكنك أيضًا تشغيل اختباراتك في متصفح حقيقي. يفيد ذلك في الاختبارات التي تعتمد على الـ APIs الخاصة بالمتصفح (مثل الـ rendering) أو في تصحيح الأخطاء.

لتشغيل الاختبارات في متصفح، يجب أولًا تثبيت browser provider. اقرأ المزيد عن وضع المتصفح في Vitest في [التوثيق الرسمي](https://vitest.dev/guide/browser).

بعد تثبيت الـ provider، يمكنك تشغيل اختباراتك في المتصفح بضبط الخيار `browsers` في `angular.json` أو باستخدام خيار سطر الأوامر `--browsers`. تعمل الاختبارات في متصفح بواجهة رسومية (headed) افتراضيًا. إذا كان متغير البيئة `CI` معيّنًا، فيُستخدم وضع headless بدلًا من ذلك. للتحكم صراحةً في وضع headless، يمكنك إلحاق `Headless` باسم المتصفح (مثل `chromiumHeadless`).

```bash
# Example for Playwright (headed)
ng test --browsers=chromium

# Example for Playwright (headless)
ng test --browsers=chromiumHeadless

# Example for WebdriverIO (headed)
ng test --browsers=chrome

# Example for WebdriverIO (headless)
ng test --browsers=chromeHeadless
```

اختر أحد الـ browser providers التالية بحسب احتياجاتك:

### Playwright

[Playwright](https://playwright.dev/) مكتبة لأتمتة المتصفحات تدعم Chromium وFirefox وWebKit.

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install --save-dev @vitest/browser-playwright playwright
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add --dev @vitest/browser-playwright playwright
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add -D @vitest/browser-playwright playwright
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add --dev @vitest/browser-playwright playwright
  </docs-code>
</docs-code-multifile>

### WebdriverIO

[WebdriverIO](https://webdriver.io/) إطار عمل (framework) لأتمتة اختبارات المتصفحات والأجهزة المحمولة يدعم Chrome وFirefox وSafari وEdge.

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install --save-dev @vitest/browser-webdriverio webdriverio
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add --dev @vitest/browser-webdriverio webdriverio
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add -D @vitest/browser-webdriverio webdriverio
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add --dev @vitest/browser-webdriverio webdriverio
  </docs-code>
</docs-code-multifile>

### Preview

صُمم الـ provider `@vitest/browser-preview` لبيئات WebContainer مثل StackBlitz، وليس مخصصًا للاستخدام في CI/CD.

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install --save-dev @vitest/browser-preview
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add --dev @vitest/browser-preview
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add -D @vitest/browser-preview
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add --dev @vitest/browser-preview
  </docs-code>
</docs-code-multifile>

HELPFUL: لمزيد من الإعداد المتقدم الخاص بالمتصفحات، راجع قسم [إعداد Vitest المتقدم](#advanced-vitest-configuration).

## أطر اختبار أخرى {#other-test-frameworks}

يمكنك أيضًا إجراء اختبار الوحدة (unit test) لتطبيق Angular باستخدام مكتبات اختبار ومشغّلات اختبارات أخرى. لكل مكتبة ومشغّل إجراءات تثبيت وإعداد وصياغة (syntax) خاصة به.

## الاختبار في التكامل المستمر {#testing-in-continuous-integration}

تُعد مجموعة الاختبارات المتينة جزءًا أساسيًا من خط التكامل المستمر (CI). تتيح لك خوادم (server) CI أتمتة اختباراتك لتُشغَّل مع كل إيداع (commit) وطلب سحب (pull request).

لاختبار تطبيق Angular على خادم CI، شغّل أمر الاختبار المعتاد:

```shell
ng test
```

تعيّن معظم خوادم CI متغير البيئة `CI=true`، ويكتشفه `ng test`. يضبط ذلك اختباراتك تلقائيًا لتعمل في وضع غير تفاعلي بتشغيل واحد.

إذا لم يعيّن خادم CI لديك هذا المتغير (variable)، أو إذا احتجت إلى فرض وضع التشغيل الواحد يدويًا، يمكنك استخدام خياري سطر الأوامر `--no-watch` و`--no-progress`:

```shell
ng test --no-watch --no-progress
```

## مزيد من المعلومات عن الاختبار {#more-information-on-testing}

بعد إعداد تطبيقك للاختبار، قد تجد أدلة الاختبار التالية مفيدة.

|                                                                    | التفاصيل                                                                           |
| :----------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| [تغطية الشيفرة](guide/testing/code-coverage)                       | مقدار ما تغطيه اختباراتك من تطبيقك وكيفية تحديد النسب المطلوبة. |
| [اختبار الـ services](guide/testing/services)                         | كيفية اختبار الـ services التي يستخدمها تطبيقك.                                   |
| [أساسيات اختبار الـ components](guide/testing/components-basics)    | أساسيات اختبار الـ components في Angular.                                             |
| [سيناريوهات اختبار الـ components](guide/testing/components-scenarios)  | أنواع مختلفة من سيناريوهات اختبار الـ components وحالات استخدامها.                       |
| [اختبار الـ attribute directives](guide/testing/attribute-directives) | كيفية اختبار الـ attribute directives.                                            |
| [اختبار الـ pipes](guide/testing/pipes)                               | كيفية اختبار الـ pipes.                                                                |
| [تصحيح أخطاء الاختبارات](guide/testing/debugging)                         | أخطاء الاختبار الشائعة.                                                              |
| [الـ APIs المساعدة للاختبار](guide/testing/utility-apis)                 | ميزات الاختبار في Angular.                                                         |
