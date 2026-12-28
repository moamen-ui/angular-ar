# اختبار الوحدة

يساعدك اختبار (test) تطبيق Angular على التأكد من أنه يعمل كما تتوقع. اختبارات الوحدة (unit tests) أساسية لاكتشاف الأخطاء مبكرًا، وضمان جودة الشيفرة (code)، وتسهيل إعادة الهيكلة بأمان.

NOTE: يغطي هذا الدليل إعداد الاختبار الافتراضي لمشاريع Angular CLI الجديدة، الذي يستخدم Vitest. إذا كنت ترحّل مشروعًا قائمًا من Karma، فراجع [دليل الترحيل من Karma إلى Vitest](guide/testing/migrating-to-vitest). لا يزال Karma مدعومًا؛ لمزيد من المعلومات، راجع [دليل الاختبار باستخدام Karma](guide/testing/karma).

## الإعداد للاختبار {#set-up-for-testing}

ينزّل Angular CLI ويثبّت كل ما تحتاجه لاختبار تطبيق Angular باستخدام [إطار الاختبار Vitest](https://vitest.dev). تتضمن المشاريع الجديدة `vitest` و`jsdom` افتراضيًا.

يشغّل Vitest اختبارات الوحدة في بيئة Node.js. ولمحاكاة DOM الخاص بالمتصفح، يستخدم Vitest مكتبة تسمى `jsdom`. يتيح ذلك تنفيذًا أسرع للاختبارات بتجنب العبء الإضافي لتشغيل متصفح. يمكنك أن تستعيض عن `jsdom` ببديل مثل `happy-dom` بتثبيته وإلغاء تثبيت `jsdom`. حاليًا، `jsdom` و`happy-dom` هما المكتبتان المدعومتان لمحاكاة DOM.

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
- `setupFiles`: قائمة بمسارات ملفات الإعداد العامة (مثل polyfills أو المحاكاة العامة) التي تُنفَّذ قبل اختباراتك.
- `providersFile`: مسار ملف يصدّر مصفوفة افتراضية من مزوّدي Angular لبيئة الاختبار. يفيد ذلك في إعداد مزوّدي اختبار عامين يُحقنون في اختباراتك.
- `coverage`: قيمة منطقية لتفعيل تقرير تغطية الشيفرة أو تعطيله. القيمة الافتراضية `false`.
- `browsers`: مصفوفة بأسماء المتصفحات لتشغيل الاختبارات في متصفح حقيقي (مثل `["chromium"]`). يتطلب تثبيت مزوّد متصفح. راجع قسم [تشغيل الاختبارات في متصفح](#running-tests-in-a-browser) لمزيد من التفاصيل.

### إعداد الاختبار العام والمزوّدون {#global-test-setup-and-providers}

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

HELPFUL: عند إنشاء ملفات TypeScript جديدة لإعداد الاختبار أو المزوّدات، مثل `src/test-providers.ts`، تأكد من تضمينها في ملف إعداد TypeScript الخاص باختبارات مشروعك (عادةً `tsconfig.spec.json`). يتيح ذلك لمصرِّف TypeScript معالجة هذه الملفات بشكل صحيح أثناء الاختبار.

### إعداد Vitest المتقدمة {#advanced-vitest-configuration}

لحالات الاستخدام المتقدمة، يمكنك توفير ملف إعداد Vitest مخصص باستخدام الخيار `runnerConfig` في `angular.json`.

IMPORTANT: مع أن استخدام إعداد مخصص يتيح خيارات متقدمة، لا يقدم فريق Angular دعمًا لمحتويات ملف الإعداد أو لأي إضافات من أطراف ثالثة. كما سيتجاوز CLI بعض الخصائص (`test.projects` و`test.include`) لضمان التكامل الصحيح.

يمكنك إنشاء ملف إعداد Vitest (مثل `vitest-base.config.mts`) والإشارة إليه في `angular.json`:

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

يمكنك توليد تقرير تغطية الشيفرة بإضافة الخيار `--coverage` إلى الأمر `ng test`. يُولَّد التقرير في المجلد `coverage/`.

لمزيد من المعلومات التفصيلية، راجع [دليل تغطية الشيفرة](guide/testing/code-coverage).

## تشغيل الاختبارات في متصفح {#running-tests-in-a-browser}

مع أن بيئة Node.js الافتراضية أسرع لمعظم اختبارات الوحدة، يمكنك أيضًا تشغيل اختباراتك في متصفح حقيقي. يفيد ذلك في الاختبارات التي تعتمد على واجهات برمجية خاصة بالمتصفح (مثل العرض (rendering)) أو في تصحيح الأخطاء (debugging).

لتشغيل الاختبارات في متصفح، يجب أولًا تثبيت مزوّد متصفح. اقرأ المزيد عن وضع المتصفح في Vitest في [التوثيق الرسمي](https://vitest.dev/guide/browser).

بعد تثبيت المزوّد، يمكنك تشغيل اختباراتك في المتصفح بضبط الخيار `browsers` في `angular.json` أو باستخدام خيار CLI `--browsers`. تعمل الاختبارات في متصفح بواجهة رسومية (headed) افتراضيًا. إذا كان متغير البيئة `CI` معيّنًا، فيُستخدم الوضع بلا واجهة (headless) بدلًا من ذلك. للتحكم صراحةً في الوضع بلا واجهة، يمكنك إلحاق `Headless` باسم المتصفح (مثل `chromiumHeadless`).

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

اختر أحد مزوّدي المتصفحات التاليين بحسب احتياجاتك:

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

[WebdriverIO](https://webdriver.io/) إطار عمل لأتمتة اختبارات المتصفحات والأجهزة المحمولة يدعم Chrome وFirefox وSafari وEdge.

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

صُمم المزوّد `@vitest/browser-preview` لبيئات WebContainer مثل StackBlitz، وليس مخصصًا للاستخدام في CI/CD.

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

يمكنك أيضًا إجراء اختبار الوحدة لتطبيق Angular باستخدام مكتبات اختبار ومشغّلات اختبارات أخرى. لكل مكتبة ومشغّل إجراءات تثبيت وإعداد وصياغة خاصة به.

## الاختبار في التكامل المستمر {#testing-in-continuous-integration}

تُعد مجموعة الاختبارات المتينة جزءًا أساسيًا من خط التكامل المستمر (CI). تتيح لك خوادم CI أتمتة اختباراتك لتُشغَّل مع كل إيداع (commit) وطلب سحب (pull request).

لاختبار تطبيق Angular على خادم CI، شغّل أمر الاختبار المعتاد:

```shell
ng test
```

تعيّن معظم خوادم CI متغير البيئة `CI=true`، ويكتشفه `ng test`. يضبط ذلك اختباراتك تلقائيًا لتعمل في وضع غير تفاعلي بتشغيل واحد.

إذا لم يعيّن خادم CI لديك هذا المتغير، أو إذا احتجت إلى فرض وضع التشغيل الواحد يدويًا، يمكنك استخدام الخيارين `--no-watch` و`--no-progress`:

```shell
ng test --no-watch --no-progress
```

## مزيد من المعلومات عن الاختبار {#more-information-on-testing}

بعد إعداد تطبيقك للاختبار، قد تجد أدلة الاختبار التالية مفيدة.

|                                                                    | التفاصيل                                                                           |
| :----------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| [تغطية الشيفرة](guide/testing/code-coverage)                       | مقدار ما تغطيه اختباراتك من تطبيقك وكيفية تحديد النسب المطلوبة. |
| [اختبار الخدمات](guide/testing/services)                         | كيفية اختبار الخدمات (services) التي يستخدمها تطبيقك.                                   |
| [أساسيات اختبار المكوّنات](guide/testing/components-basics)    | أساسيات اختبار مكوّنات (components) Angular.                                             |
| [سيناريوهات اختبار المكوّنات](guide/testing/components-scenarios)  | أنواع مختلفة من سيناريوهات اختبار المكوّنات وحالات استخدامها.                       |
| [اختبار موجّهات السمة](guide/testing/attribute-directives) | كيفية اختبار موجّهات السمة (attribute directives) الخاصة بك.                                            |
| [اختبار الأنابيب](guide/testing/pipes)                               | كيفية اختبار الأنابيب (pipes).                                                                |
| [تصحيح أخطاء الاختبارات](guide/testing/debugging)                         | أخطاء الاختبار الشائعة.                                                              |
| [واجهات الأدوات المساعدة للاختبار](guide/testing/utility-apis)                 | ميزات الاختبار في Angular.                                                         |
