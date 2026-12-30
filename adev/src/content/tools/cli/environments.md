# ضبط بيئات التطبيق

يمكنك تعريف إعدادات بناء مختلفة مسمّاة لمشروعك، مثل `development` و`staging`، لكل منها قيم افتراضية مختلفة.

يمكن أن يكون لكل إعداد مسمّى قيم افتراضية لأي من الخيارات التي تنطبق على أهداف الـ builders المختلفة، مثل `build` و`serve` و`test`.
ويمكن بعدها لأوامر [Angular CLI](tools/cli) وهي `build` و`serve` و`test` أن تضع مكان الملفات النسخ المناسبة لبيئتك المستهدفة.

## إعدادات Angular CLI {#angular-cli-configurations}

تدعم الـ builders في Angular CLI الكائن `configurations`، الذي يتيح الكتابة فوق خيارات معينة لـ builder بحسب الإعداد الممرَّر في سطر الأوامر.

```json

{
  "projects": {
    "my-app": {
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            // By default, disable source map generation.
            "sourceMap": false
          },
          "configurations": {
            // For the `debug` configuration, enable source maps.
            "debug": {
              "sourceMap": true
            }
          }
        },
        …
      }
    }
  }
}

```

يمكنك اختيار الإعداد المراد استخدامه بالخيار `--configuration`.

```shell

ng build --configuration debug

```

يمكن تطبيق الإعدادات على أي builder في Angular CLI. ويمكن تحديد عدة إعدادات تفصل بينها فواصل. تُطبَّق الإعدادات بالترتيب، وعند تعارض الخيارات تُستخدم القيمة من الإعداد الأخير.

```shell

ng build --configuration debug,production,customer-facing

```

## ضبط القيم الافتراضية الخاصة بكل بيئة {#configure-environment-specific-defaults}

يدعم `@angular/build:application` استبدال الملفات، وهو خيار لتبديل ملفات المصدر قبل تنفيذ البناء.
واستخدام هذا الخيار مع `--configuration` يوفر آلية لضبط البيانات الخاصة بكل بيئة في تطبيقك.

ابدأ بـ [توليد البيئات](cli/generate/environments) لإنشاء المجلد `src/environments/` وضبط المشروع لاستخدام استبدال الملفات.

```shell

ng generate environments

```

يحتوي مجلد المشروع `src/environments/` على ملف الإعدادات الأساسي، `environment.ts`، الذي يوفر الإعداد الافتراضي لبيئة الإنتاج.
ويمكنك تجاوز القيم الافتراضية للبيئات الإضافية، مثل `development` و`staging`، في ملفات إعدادات خاصة بكل هدف.

على سبيل المثال:

```text

my-app/src/environments
├── environment.development.ts
├── environment.staging.ts
└── environment.ts

```

يحتوي الملف الأساسي `environment.ts` على إعدادات البيئة الافتراضية.
على سبيل المثال:

```ts
export const environment = {
  production: true,
};
```

يستخدم الأمر `build` هذا الملف بوصفه هدف البناء عندما لا تُحدَّد أي بيئة.
ويمكنك إضافة متغيرات (variable) أخرى، إما على شكل خصائص (property) إضافية في كائن (object) البيئة، وإما على شكل كائنات منفصلة.
فمثلًا، يضيف ما يلي قيمة افتراضية لمتغير إلى البيئة الافتراضية:

```ts
export const environment = {
  production: true,
  apiUrl: 'http://my-prod-url',
};
```

CRITICAL: تُحزَّم الملفات الموجودة في `src/environments/` ضمن تطبيقك من جهة العميل (client)، وتكون مرئية لكل من يحمّل الصفحة. لا تخزّن هنا أبدًا أسرارًا مثل مفاتيح API. استخدم بدلًا من ذلك وكيلًا من جهة الخادم (server) أو مدير أسرار.

يمكنك إضافة ملفات إعدادات خاصة بكل هدف، مثل `environment.development.ts`.
يضبط المحتوى التالي القيم الافتراضية لهدف بناء بيئة التطوير:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://my-dev-url',
};
```

## استخدام المتغيرات الخاصة بكل بيئة في تطبيقك {#using-environment-specific-variables-in-your-app}

لاستخدام إعدادات البيئات التي عرّفتها، يجب على الـ components استيراد ملف البيئات الأصلي:

```ts
import {environment} from './environments/environment';
```

يضمن هذا أن يتمكن أمرا البناء والتشغيل من العثور على الإعدادات الخاصة بأهداف بناء محددة.

تستخدم الشيفرة التالية في ملف الـ component (`app.ts`) متغير (variable) بيئة معرّفًا في ملفات الإعدادات.

```ts
import {environment} from './../environments/environment';

// Fetches from `http://my-prod-url` in production, `http://my-dev-url` in development.
fetch(environment.apiUrl);
```

يحتوي ملف إعدادات CLI الرئيسي، `angular.json`، على قسم `fileReplacements` في إعدادات كل هدف بناء، يتيح لك استبدال أي ملف في برنامج TypeScript بنسخة من ذلك الملف خاصة بالهدف.
وهذا مفيد لتضمين شيفرة أو متغيرات خاصة بالهدف في بناء يستهدف بيئة معينة، مثل الإنتاج أو بيئة التجهيز (staging).

لا تُستبدل أي ملفات افتراضيًا، لكن الأمر `ng generate environments` يضبط هذا الإعداد تلقائيًا.
ويمكنك تغيير عمليات استبدال الملفات لأهداف بناء محددة أو الإضافة إليها بتعديل إعدادات `angular.json` مباشرةً.

```json

  "configurations": {
    "development": {
      "fileReplacements": [
          {
            "replace": "src/environments/environment.ts",
            "with": "src/environments/environment.development.ts"
          }
        ],
        …

```

وهذا يعني أنك عندما تبني إعداد التطوير باستخدام `ng build --configuration development`، تحلّ محل الملف `src/environments/environment.ts` نسخةُ الملف الخاصة بالهدف، وهي `src/environments/environment.development.ts`.

لإضافة بيئة تجهيز، أنشئ نسخة من `src/environments/environment.ts` باسم `src/environments/environment.staging.ts`، ثم أضف الإعداد `staging` إلى `angular.json`:

```json

  "configurations": {
    "development": { … },
    "production": { … },
    "staging": {
      "fileReplacements": [
        {
          "replace": "src/environments/environment.ts",
          "with": "src/environments/environment.staging.ts"
        }
      ]
    }
  }

```

يمكنك إضافة مزيد من خيارات الإعداد إلى هذه البيئة المستهدفة أيضًا.
ويمكن تجاوز أي خيار يدعمه البناء لديك في إعدادات هدف البناء.

للبناء باستخدام إعداد التجهيز، نفّذ الأمر التالي:

```shell

ng build --configuration staging

```

يتضمن الهدف `build` افتراضيًا إعدادي `production` و`development`، ويستخدم `ng serve` بناء التطوير للتطبيق.
ويمكنك أيضًا ضبط `ng serve` ليستخدم إعداد البناء المستهدف إذا ضبطت الخيار `buildTarget`:

```json

  "serve": {
    "builder": "@angular/build:dev-server",
    "options": { … },
    "configurations": {
      "development": {
        // Use the `development` configuration of the `build` target.
        "buildTarget": "my-app:build:development"
      },
      "production": {
        // Use the `production` configuration of the `build` target.
        "buildTarget": "my-app:build:production"
      }
    },
    "defaultConfiguration": "development"
  },

```

يحدد الخيار `defaultConfiguration` الإعداد المستخدم افتراضيًا.
وعندما لا يُضبط `defaultConfiguration`، تُستخدم `options` مباشرةً دون تعديل.
