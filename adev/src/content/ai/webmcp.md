# WebMCP

WebMCP هو [معيار ويب مقترح](https://github.com/webmachinelearning/webmcp/) يمكّن تطبيقات الويب من إتاحة أدوات منظَّمة مباشرةً لوكلاء الذكاء الاصطناعي (AI agents) الذين يعملون بشكل أصيل داخل المتصفح. تتيح الأدوات التي يعرّفها التطبيق لمساعدي الذكاء الاصطناعي التفاعل معه مباشرةً، مما يمنح الوكيل قدرات إضافية ويقلل الحاجة إلى التفاعل مع الـ DOM.

فمثلًا، قد يوفر تطبيق لتسجيل مستخدم جديد أداة WebMCP لوكيل الذكاء الاصطناعي في المتصفح ليُنشئ المستخدم مباشرةً، بدلًا من أن يُضطر الوكيل إلى المرور بواجهة معالج (wizard) معقدة عبر التفاعل مع الـ DOM.

يوفر Angular دعمًا تجريبيًا (experimental) لـ WebMCP، مما يتيح لك بسهولة تسجيل أدوات مرتبطة بدورة حياة (lifecycle) الـ dependency injection في تطبيقك، وتحويل Signal Forms لديك تلقائيًا إلى أدوات جاهزة للذكاء الاصطناعي.

IMPORTANT: مواصفة WebMCP في مرحلة مبكرة جدًا من دورة حياتها وتخضع لتغييرات متكررة. ولذلك فإن دعم WebMCP في Angular حاليًا [**تجريبي**](reference/releases#experimental). والـ APIs عرضة للتغيير حتى خارج الإصدارات الرئيسية.

## توفير الأدوات للتطبيق {#provide-tools-for-the-application}

استخدم [`provideExperimentalWebMcpTools`](api/core/provideExperimentalWebMcpTools) في إعدادات تطبيقك لتسجيل أدوات طوال دورة حياة (lifecycle) التطبيق. تُسجَّل الأدوات الموفَّرة بهذه الطريقة تلقائيًا عند تهيئة التطبيق، ويُلغى تسجيلها عند تدمير التطبيق.

يُستدعى الـ callback `execute` في الـ injection context الخاص بـ `Injector` المرتبط، مما يعني أنه يمكنك استخدام [`inject`](api/core/inject) لحقن الـ services مباشرةً.

```ts {header:"main.ts"}
import {Service, inject, provideExperimentalWebMcpTools} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {AppRoot} from './app-root';

@Service()
class Greeter {
  sayHello(): string {
    return 'Hello agent!';
  }
}

bootstrapApplication(AppRoot, {
  providers: [
    provideExperimentalWebMcpTools([
      {
        name: 'greet',
        description: 'Greets the agent.',
        execute: () => {
          const greeter = inject(Greeter);

          return {content: [{type: 'text', text: greeter.sayHello()}]};
        },
      },
    ]),
  ],
});
```

### تعريف معاملات الأداة {#define-tool-parameters}

عندما تتطلب الأداة مدخلات من مساعد الذكاء الاصطناعي، عرّف الوسائط (argument) المتوقعة داخل `inputSchema` باستخدام صياغة (syntax) [JSON Schema](https://json-schema.org/). يستنتج Angular تلقائيًا أنواع (type) المعاملات (parameter) الممررة إلى الـ callback `execute` لديك بناءً على تعريف المخطط.

```ts {header:"main.ts"}
import {provideExperimentalWebMcpTools} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {AppRoot} from './app-root';

const allProducts: string[] = [/* ... */];

bootstrapApplication(AppRoot, {
  providers: [
    provideExperimentalWebMcpTools([
      {
        name: 'searchCatalog',
        description: 'Searches the store catalog for products matching a query.',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'The search keywords.',
            },
            maxResults: {
              type: 'number',
              description: 'Maximum number of results to return.',
            },
          },
          required: ['query'],
          additionalProperties: false,
        },
        outputSchema: {
          type: 'object',
          properties: {
            results: {
              type: 'array',
              items: {type: 'string'},
              description: 'List of matching product names.',
            },
          },
          required: ['results'],
          additionalProperties: false,
        },
        execute: ({query, maxResults}) => {
          // Type of `query` is inferred as `string`.
          // Type of `maxResults` is inferred as `number | undefined`.

          // Consider validating this at runtime, since inputs may not be validated to match the schema.
          if (typeof query !== 'string') throw new Error(`Bad query: ${query}`);
          if (typeof maxResults !== 'number' && maxResults !== undefined)
            throw new Error(`Bad maxResults: ${maxResults}`);

          const limit = maxResults ?? 5;
          const matchingProducts = allProducts
            .filter((product) => product.includes(query))
            .slice(0, limit);

          return {results: matchingProducts};
        },
      },
    ]),
  ],
});
```

TIP: استخدم `required: ['param1', 'param2', ...]` لإزالة `undefined` من أنواع تلك المعاملات، واستخدم `additionalProperties: false` لقصر نوع كائن (object) الوسائط على هذه المعاملات فقط.

## توفير الأدوات للـ route {#provide-tools-for-a-route}

عند بناء تطبيقات معقدة، قد تريد إتاحة أدوات معينة فقط عندما يعرض المستخدم routes محددة. ويمكنك تحقيق ذلك بتوفير الأدوات مباشرةً في تعريفات الـ routes.

```ts {header:"routes.ts"}
import {provideExperimentalWebMcpTools} from '@angular/core';
import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard').then((m) => m.Dashboard),
    providers: [
      provideExperimentalWebMcpTools([
        {
          name: 'exportDashboardReports',
          description: 'Exports the current dashboard analytics.',
          execute: () => ({
            content: [{type: 'text', text: 'Dashboard export successfully triggered.'}],
          }),
        },
      ]),
    ],
  },
];
```

NOTE: عند تسجيل أدوات لـ route معين، فكّر في إعداد الـ router لاستخدام [`withAutoCleanupInjectors`](api/router/withAutoCleanupInjectors) لضمان _إلغاء تسجيل_ الأدوات تلقائيًا عندما ينتقل المستخدم بعيدًا عن الـ route. ومن دون هذا الخيار، ستظل أدوات WebMCP المصرَّح عنها في الـ routes متاحة لوكلاء الذكاء الاصطناعي حتى بعد انتقال المستخدم إلى route مختلف.

```ts {header:"app.config.ts"}
import {ApplicationConfig} from '@angular/core';
import {provideRouter, withAutoCleanupInjectors} from '@angular/router';
import {routes} from './routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withAutoCleanupInjectors())],
};
```

## توفير الأدوات داخل الـ services {#provide-tools-within-services}

في حالات الاستخدام الديناميكية، تسجّل الدالة [`declareExperimentalWebMcpTool`](api/core/declareExperimentalWebMcpTool) أداةً مباشرةً داخل injection context، وتلغي تسجيلها تلقائيًا عند تدمير ذلك الـ injection context.

```ts {header:"counter.ts"}
import {Service, declareExperimentalWebMcpTool, signal, inject} from '@angular/core';

@Service()
export class Counter {
  readonly count = signal(0);

  constructor() {
    declareExperimentalWebMcpTool({
      name: 'getCounter',
      description: 'Reads the global counter.',
      execute: () => ({
        content: [{type: 'text', text: `The count is: ${this.count()}.`}],
      }),
    });
  }
}
```

مع أن `declareExperimentalWebMcpTool` تعمل في أي injection context، احذر من [تعارض الأسماء](#name-collisions) ويُفضَّل استخدامها في الـ root services.

## الأدوات الضمنية في Signal Forms {#implicit-tools-in-signal-forms}

يمكنك إنشاء أداة WebMCP ضمنيًا من [Signal Form](essentials/signal-forms) موجود في Angular بأقل قدر من الإعداد. يحوّل Angular الـ form models لديك إلى أدوات WebMCP غنية، ويدعم بذلك عمليًا النماذج شديدة الديناميكية دون أن تحتاج إلى كتابة مخططات JSON أو معالجات أحداث (event handler) يدويًا.

### تفعيل ميزة نماذج WebMCP {#enable-the-webmcp-forms-feature}

أولًا، أضف [`provideExperimentalWebMcpForms`](api/forms/signals/provideExperimentalWebMcpForms) إلى الـ providers الجذرية لتطبيقك:

```ts {header:"main.ts"}
import {bootstrapApplication} from '@angular/platform-browser';
import {provideExperimentalWebMcpForms} from '@angular/forms/signals';
import {AppRoot} from './app-root';

bootstrapApplication(AppRoot, {
  providers: [provideExperimentalWebMcpForms()],
});
```

### تفعيل الأداة في الـ Signal Form {#opt-in-a-signal-form}

ثانيًا، عند تعريف Signal Form باستخدام [`form`](api/forms/signals/form)، مرّر خيار الإعداد `experimentalWebMcpTool` لتفعيل أداة WebMCP ضمنية. سيفحص Angular نموذج البيانات الخاص بنموذجك ويولّد تلقائيًا مخطط JSON لوكلاء الذكاء الاصطناعي المتصلين.

```ts {header:"user-registration.ts"}
import {Component, signal} from '@angular/core';
import {form, required, minLength} from '@angular/forms/signals';

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.html',
})
export class UserRegistration {
  private readonly model = signal({
    firstName: '',
    lastName: '',
    age: 0,
    hobbies: ['Web Development'],
  });

  readonly userForm = form(
    this.model,
    (f) => {
      required(f.firstName, {message: 'First name is mandatory.'});
      required(f.lastName, {message: 'Last name is mandatory.'});
    },
    {
      // Implicitly registers a WebMCP tool named `registerUser` with parameters derived from `model`.
      experimentalWebMcpTool: {
        name: 'registerUser',
        description: 'Registers a new user.',
      },
      submission: {
        action: async (formValue) => {
          console.log('Submitting user:', formValue().value());
          // ...
        },
      },
    },
  );
}
```

في هذا المثال، يولّد Angular أداة WebMCP بمخطط JSON:

1. يتضمن `firstName` و`lastName` و`age` و`hobbies` بوصفها معاملات (parameter) مستنتجة من القيمة الأولية للـ signal `model`.
2. يعرّف `firstName` و`lastName` حقلين _مطلوبين_ كما يُستنتج من الـ validator [`required`](api/forms/signals/required).
3. يعرّف `hobbies` مصفوفةً (array) من السلاسل النصية، مما يتيح للوكيل تقديم أي عدد من الهوايات.

إضافةً إلى استنتاج مخطط المدخلات، يربط Angular أداة WebMCP أيضًا بمنطق التحقق (validation) في النموذج ومعالج (handler) الإرسال. وهذا يعني أن الوكيل سيلاحظ أي أخطاء تحقق تنتج عن مدخلاته، أو أي إخفاقات تحدث أثناء الإرسال، مما يتيح له تصحيح نفسه وربما إعادة المحاولة.

NOTE: افتراضيًا، لا تمنع الـ validators غير المتزامنة (asynchronous) الإرسال: إذ يُنفَّذ إجراء الإرسال قبل أن تنتهي، فلا تُبلَّغ أخطاؤها إلى الوكيل. عالج عمليات التحقق هذه داخل إجراء الإرسال بدلًا من ذلك.

#### القيود {#constraints}

يستنتج Angular مخطط WebMCP من القيمة الأولية للـ form model لديك. ويتطلب ذلك:

- قيمًا أولية محددة (`''` و`0` و`false`): لا يستطيع Angular استنتاج أنواع البيانات من `null` أو `undefined`.
- مصفوفات (array) غير فارغة (`['Hello!']`): لا يستطيع Angular استنتاج أنواع البيانات من مصفوفة فارغة، ويتطلب قيمة أولية واحدة على الأقل.

## أفضل الممارسات {#best-practices}

ضع أفضل الممارسات التالية في اعتبارك:

### تعارض الأسماء {#name-collisions}

يتطلب WebMCP أن يكون لكل أداة اسم فريد، وسيرمي خطأً إذا سُجِّل اسم الأداة نفسه عدة مرات. وهذا يعني أن استدعاء `declareExperimentalWebMcpTool` أو `provideExperimentalWebMcpTools` في سياق قد تُسجَّل فيه عدة مرات (مثل الـ constructor في الـ component) قد يؤدي إلى أخطاء وقت التشغيل (runtime).

يُفضَّل وضع الأدوات في الـ providers الخاصة بالتطبيق أو بالـ routes، أو في الـ services الموجودة في الـ root حيثما أمكن. وعند وضع الأدوات على component، بما في ذلك [الأدوات الضمنية في Signal Forms](#implicit-tools-in-signal-forms)، تأكد من أن ذلك الـ component لا يُعرض على الصفحة إلا _مرة واحدة_ على الأكثر في أي وقت.

### التحقق من مدخلات الأداة {#validate-tool-inputs}

لا يوفر Angular أي تحقق (validation) ضمني من أن المدخلات التي يقدمها الوكيل تطابق فعلًا مخطط JSON المعرَّف. فكّر في التحقق صراحةً من وسائط (argument) الدالة `execute` قبل استخدامها لضمان الموثوقية.

### تعريف مخططات مخرجات صريحة {#define-explicit-output-schemas}

لجعل تنفيذ الأداة قابلًا للتنبؤ قدر الإمكان بالنسبة إلى وكيل الذكاء الاصطناعي، عرّف `outputSchema` صراحةً وتأكد من أن دالة `execute` لديك تُرجع كائنًا (object) يطابقه بدقة. لا يتحقق Angular تلقائيًا من أن المحتوى المُرجَع يطابق `outputSchema` المعرَّف. تأكد من أن بياناتك تطابق `outputSchema`، أو فكّر في التحقق (validation) منها وقت التشغيل (runtime) لتجنب إرباك الوكيل بمعلومات غير متسقة.

### الاختبار {#testing}

فكّر في استخدام تنفيذ mock لـ WebMCP مثل [`@mcp-b/webmcp-polyfill`](https://www.npmjs.com/package/@mcp-b/webmcp-polyfill) لكتابة اختبارات وحدة (unit test) فعّالة لأدواتك.
