# تعريف مزوّدات التبعيات

يوفر Angular طريقتين لإتاحة الخدمات (services) للحقن:

1. **التوفير التلقائي** - باستخدام `providedIn` في المزخرِف (decorator) `@Injectable`، أو المزخرِف [`@Service`](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator)، أو بتمرير دالة مصنع (factory) في إعدادات `InjectionToken`
2. **التوفير اليدوي** - باستخدام مصفوفة `providers` في المكوّنات (components) أو الموجّهات (directives) أو المسارات (routes) أو إعدادات التطبيق

تعلمت في [الدليل السابق](/guide/di/creating-and-using-services) كيفية إنشاء الخدمات باستخدام `providedIn: 'root'`، وهو ما يغطي معظم حالات الاستخدام الشائعة. ويستكشف هذا الدليل أنماطًا إضافية لإعداد المزوّدات (providers) تلقائيًا ويدويًا.

## التوفير التلقائي للتبعيات التي ليست أصنافًا {#automatic-provision-for-non-class-dependencies}

مع أن المزخرِف `@Injectable` مع `providedIn: 'root'` يعمل بشكل ممتاز للخدمات (الأصناف)، قد تحتاج إلى توفير أنواع أخرى من القيم على المستوى العام، مثل كائنات الإعدادات أو الدوال أو القيم الأولية. يوفر Angular لهذا الغرض `InjectionToken`.

### ما هو InjectionToken؟ {#what-is-an-injectiontoken}

`InjectionToken` هو كائن يستخدمه نظام حقن التبعيات (dependency injection) في Angular لتعريف القيم المراد حقنها تعريفًا فريدًا. اعتبره مفتاحًا خاصًا يتيح لك تخزين أي نوع من القيم واسترجاعه في نظام حقن التبعيات في Angular:

```ts
import {InjectionToken} from '@angular/core';

// Create a token for a string value
export const API_URL = new InjectionToken<string>('api.url');

// Create a token for a function
export const LOGGER = new InjectionToken<(msg: string) => void>('logger.function');

// Create a token for a complex type
export interface Config {
  apiUrl: string;
  timeout: number;
}
export const CONFIG_TOKEN = new InjectionToken<Config>('app.config');
```

NOTE: المعامل النصي (مثل `'api.url'`) مجرد وصف لأغراض تصحيح الأخطاء، إذ يتعرف Angular على الرموز (tokens) من خلال مرجع الكائن، لا من خلال هذا النص.

### InjectionToken مع `providedIn: 'root'` {#injectiontoken-with-providedin-root}

عندما يكون لـ `InjectionToken` دالة `factory`، يُطبَّق `providedIn: 'root'` افتراضيًا (ويمكن تجاوز ذلك عبر الخاصية `providedIn`).

```ts {header: "/app/config.token.ts"}
import {InjectionToken, Component, inject} from '@angular/core';

export interface AppConfig {
  apiUrl: string;
  version: string;
  features: Record<string, boolean>;
}

// Globally available configuration using providedIn
export const APP_CONFIG = new InjectionToken<AppConfig>('app.config', {
  providedIn: 'root',
  factory: () => ({
    apiUrl: 'https://api.example.com',
    version: '1.0.0',
    features: {
      darkMode: true,
      analytics: false,
    },
  }),
});

// No need to add to providers array - available everywhere!
@Component({
  selector: 'app-header',
  template: `<h1>Version: {{ config.version }}</h1>`,
})
export class Header {
  config = inject(APP_CONFIG); // Automatically available
}
```

### متى تستخدم InjectionToken مع دوال المصنع {#when-to-use-injectiontoken-with-factory-functions}

يُعد InjectionToken مع دوال المصنع مثاليًا عندما لا يمكنك استخدام صنف لكنك تحتاج إلى توفير التبعيات على المستوى العام:

```ts {header: "/app/logger.token.ts"}
import {InjectionToken, inject} from '@angular/core';
import {APP_CONFIG} from './config.token';

// Logger function type
export type LoggerFn = (level: 'log' | 'warn' | 'error', message: string) => void;

// Global logger function with dependencies
export const LOGGER_FN = new InjectionToken<LoggerFn>('logger.function', {
  providedIn: 'root',
  factory: () => {
    const config = inject(APP_CONFIG);

    return (level: 'log' | 'warn' | 'error', message: string) => {
      if (config.features.logging !== false) {
        console[level](`[${new Date().toISOString()}] ${message}`);
      }
    };
  },
});
```

```ts {header: "/app/storage.token.ts"}
// Providing browser APIs as tokens
export const LOCAL_STORAGE = new InjectionToken<Storage>('localStorage', {
  // providedIn: 'root' is configured as the default
  factory: () => window.localStorage,
});

export const SESSION_STORAGE = new InjectionToken<Storage>('sessionStorage', {
  providedIn: 'root',
  factory: () => window.sessionStorage,
});
```

```ts {header: "/app/feature-flags.token.ts"}
// Complex configuration with runtime logic
export const FEATURE_FLAGS = new InjectionToken<Map<string, boolean>>('feature.flags', {
  providedIn: 'root',
  factory: () => {
    const flags = new Map<string, boolean>();

    // Parse from environment or URL params
    const urlParams = new URLSearchParams(window.location.search);
    const enableBeta = urlParams.get('beta') === 'true';

    flags.set('betaFeatures', enableBeta);
    flags.set('darkMode', true);
    flags.set('newDashboard', false);

    return flags;
  },
});
```

يقدم هذا النهج عدة مزايا:

- **لا حاجة إلى إعداد مزوّد يدويًا** - يعمل تمامًا مثل `providedIn: 'root'` للخدمات
- **قابل لإزالة الشيفرة غير المستخدمة (tree shaking)** - لا يُضمَّن إلا إذا استُخدم فعلًا
- **آمن الأنواع** - دعم كامل من TypeScript للقيم التي ليست أصنافًا
- **يمكنه حقن تبعيات أخرى** - يمكن لدوال المصنع استخدام `inject()` للوصول إلى خدمات أخرى

## فهم الإعداد اليدوي للمزوّدات {#understanding-manual-provider-configuration}

عندما تحتاج إلى تحكم أكبر مما يوفره `providedIn: 'root'`، يمكنك إعداد المزوّدات يدويًا. يفيد الإعداد اليدوي عبر مصفوفة `providers` في الحالات التالية:

1. **الخدمة لا تحتوي على `providedIn`** - الخدمات التي لا تُوفَّر تلقائيًا يجب توفيرها يدويًا
2. **تريد نسخة جديدة** - لإنشاء نسخة (instance) منفصلة على مستوى المكوّن أو الموجّه بدلًا من استخدام النسخة المشتركة
3. **تحتاج إلى إعداد في وقت التشغيل** - عندما يعتمد سلوك الخدمة على قيم وقت التشغيل
4. **توفّر قيمًا ليست أصنافًا** - كائنات إعدادات أو دوال أو قيم أولية

### مثال: خدمة بلا `providedIn` {#example-service-without-providedin}

```ts
import {Injectable, Component, inject} from '@angular/core';

// Service without providedIn
@Injectable()
export class LocalDataStore {
  private data: string[] = [];

  addData(item: string) {
    this.data.push(item);
  }
}

// Component must provide it
@Component({
  selector: 'app-example',
  // A provider is required here because the `LocalDataStore` service has no providedIn.
  providers: [LocalDataStore],
  template: `...`,
})
export class Example {
  dataStore = inject(LocalDataStore);
}
```

### مثال: إنشاء نسخ خاصة بالمكوّن {#example-creating-component-specific-instances}

يمكن تجاوز الخدمات التي تحمل `providedIn: 'root'` على مستوى المكوّن. وهذا يربط نسخة الخدمة بعمر المكوّن. ونتيجة لذلك، عندما يُدمَّر المكوّن تُدمَّر الخدمة الموفَّرة أيضًا.

```ts
import {Injectable, Component, inject} from '@angular/core';

@Injectable({providedIn: 'root'})
export class DataStore {
  private data: string[] = [];
}

// This component gets its own instance
@Component({
  selector: 'app-isolated',
  // Creates new instance of `DataStore` rather than using the root-provided instance.
  providers: [DataStore],
  template: `...`,
})
export class Isolated {
  dataStore = inject(DataStore); // Component-specific instance
}
```

## التسلسل الهرمي للحاقنات في Angular {#injector-hierarchy-in-angular}

نظام حقن التبعيات في Angular هرمي. فعندما يطلب مكوّن تبعية، يبدأ Angular بحاقن (injector) ذلك المكوّن ويصعد في الشجرة حتى يجد مزوّدًا لتلك التبعية. يمكن أن يكون لكل مكوّن في شجرة تطبيقك حاقنه الخاص، وتشكل هذه الحاقنات تسلسلًا هرميًا يعكس شجرة المكوّنات.

يتيح هذا التسلسل الهرمي:

- **نسخًا محدودة النطاق**: يمكن أن تمتلك أجزاء مختلفة من تطبيقك نسخًا مختلفة من الخدمة نفسها
- **سلوك التجاوز**: يمكن للمكوّنات الأبناء تجاوز مزوّدات المكوّنات الآباء
- **كفاءة الذاكرة**: لا تُنشأ الخدمات إلا حيث تُحتاج

في Angular، يمكن لأي عنصر يحمل مكوّنًا أو موجّهًا أن يوفر القيم لجميع العناصر المتفرعة منه.

```mermaid
graph TD
    subgraph platform
        subgraph root
            direction TB
            A[SocialApp] --> B[UserProfile]
            A --> C[FriendList]
            C --> D[FriendEntry]
        end
    end
```

في المثال أعلاه:

1. يمكن لـ `SocialApp` توفير القيم لكل من `UserProfile` و`FriendList`
2. يمكن لـ `FriendList` توفير قيم للحقن إلى `FriendEntry`، لكنه لا يستطيع توفير قيم للحقن في `UserProfile` لأنه ليس جزءًا من فرعه في الشجرة

## التصريح عن مزوّد {#declaring-a-provider}

تخيل نظام حقن التبعيات في Angular على أنه جدول تجزئة (hash map) أو قاموس. كل كائن إعداد مزوّد يعرّف زوجًا من مفتاح وقيمة:

- **المفتاح (معرّف المزوّد)**: المعرّف الفريد الذي تستخدمه لطلب التبعية
- **القيمة**: ما ينبغي لـ Angular إرجاعه عند طلب ذلك الرمز

عند توفير التبعيات يدويًا، ترى عادةً هذه الصياغة المختصرة:

```angular-ts
import {Component} from '@angular/core';
import {LocalService} from './local-service';

@Component({
  selector: 'app-example',
  providers: [LocalService], // Service without providedIn
})
export class Example {}
```

وهي في الحقيقة اختصار لإعداد مزوّد أكثر تفصيلًا:

```ts
{
  // This is the shorthand version
  providers: [LocalService],

  // This is the full version
  providers: [
    { provide: LocalService, useClass: LocalService }
  ]
}
```

### كائن إعداد المزوّد {#provider-configuration-object}

يتكون كل كائن إعداد مزوّد من جزأين أساسيين:

1. **معرّف المزوّد**: المفتاح الفريد الذي يستخدمه Angular للحصول على التبعية (يُضبط عبر الخاصية `provide`)
2. **القيمة**: التبعية الفعلية التي تريد من Angular جلبها، وتُضبط بمفاتيح مختلفة بحسب النوع المطلوب:
   - `useClass` - توفر صنف JavaScript
   - `useValue` - توفر قيمة ثابتة
   - `useFactory` - توفر دالة مصنع تُرجع القيمة
   - `useExisting` - توفر اسمًا بديلًا لمزوّد موجود

### معرّفات المزوّدات {#provider-identifiers}

تتيح معرّفات المزوّدات لنظام حقن التبعيات (DI) في Angular استرجاع تبعية عبر معرّف فريد. ويمكنك إنشاء معرّفات المزوّدات بطريقتين:

1. [أسماء الأصناف](#class-names)
2. [رموز الحقن](#injection-tokens)

#### أسماء الأصناف {#class-names}

تستخدم أسماء الأصناف الصنف المستورد مباشرةً بوصفه المعرّف:

```angular-ts
import {Component} from '@angular/core';
import {LocalService} from './local-service';

@Component({
  selector: 'app-example',
  providers: [{provide: LocalService, useClass: LocalService}],
})
export class Example {
  /* ... */
}
```

يعمل الصنف بوصفه المعرّف والتنفيذ معًا، ولهذا يوفر Angular الصياغة المختصرة `providers: [LocalService]`.

#### رموز الحقن {#injection-tokens}

يوفر Angular صنف [`InjectionToken`](api/core/InjectionToken) المدمج الذي ينشئ مرجع كائن فريدًا للقيم القابلة للحقن، أو عندما تريد توفير تنفيذات متعددة للواجهة (interface) نفسها.

```ts {header: "/app/tokens.ts"}
import {InjectionToken} from '@angular/core';
import {DataService} from './data-service.interface';

export const DATA_SERVICE_TOKEN = new InjectionToken<DataService>('DataService');
```

NOTE: النص `'DataService'` وصف يُستخدم فقط لأغراض تصحيح الأخطاء. يتعرف Angular على الرمز من خلال مرجع الكائن، لا من خلال هذا النص.

استخدم الرمز في إعداد المزوّد:

```angular-ts
import {Component, inject} from '@angular/core';
import {LocalDataService} from './local-data-service';
import {DATA_SERVICE_TOKEN} from './tokens';

@Component({
  selector: 'app-example',
  providers: [{provide: DATA_SERVICE_TOKEN, useClass: LocalDataService}],
})
export class Example {
  private dataService = inject(DATA_SERVICE_TOKEN);
}
```

#### هل يمكن أن تكون واجهات TypeScript معرّفات للحقن؟ {#can-typescript-interfaces-be-identifiers-for-injection}

لا يمكن استخدام واجهات TypeScript للحقن لأنها لا توجد وقت التشغيل:

```ts
// ❌ This won't work!
interface DataService {
  getData(): string[];
}

// Interfaces disappear after TypeScript compilation
@Component({
  providers: [
    {provide: DataService, useClass: LocalDataService}, // Error!
  ],
})
export class Example {
  private dataService = inject(DataService); // Error!
}

// ✅ Use InjectionToken instead
export const DATA_SERVICE_TOKEN = new InjectionToken<DataService>('DataService');

@Component({
  providers: [{provide: DATA_SERVICE_TOKEN, useClass: LocalDataService}],
})
export class Example {
  private dataService = inject(DATA_SERVICE_TOKEN); // Works!
}
```

يوفر InjectionToken قيمة موجودة وقت التشغيل يمكن لنظام حقن التبعيات في Angular استخدامها، مع الحفاظ على أمان الأنواع عبر معامل النوع العام (generic) في TypeScript.

### أنواع قيم المزوّد {#provider-value-types}

#### useClass

توفر `useClass` صنف JavaScript بوصفه تبعية. وهذا هو الافتراضي عند استخدام الصياغة المختصرة:

```ts
// Shorthand
providers: [DataService];

// Full syntax
providers: [{provide: DataService, useClass: DataService}];

// Different implementation
providers: [{provide: DataService, useClass: MockDataService}];

// Conditional implementation
providers: [
  {
    provide: StorageService,
    useClass: environment.production ? CloudStorageService : LocalStorageService,
  },
];
```

#### مثال عملي: استبدال أداة التسجيل {#practical-example-logger-substitution}

يمكنك استبدال التنفيذات لتوسيع الوظائف:

```ts
import {Injectable, Component, inject} from '@angular/core';

// Base logger
@Injectable()
export class Logger {
  log(message: string) {
    console.log(message);
  }
}

// Enhanced logger with timestamp
@Injectable()
export class BetterLogger extends Logger {
  override log(message: string) {
    super.log(`[${new Date().toISOString()}] ${message}`);
  }
}

// Logger that includes user context
@Injectable()
export class EvenBetterLogger extends Logger {
  private userService = inject(UserService);

  override log(message: string) {
    const name = this.userService.user.name;
    super.log(`Message to ${name}: ${message}`);
  }
}

// In your component
@Component({
  selector: 'app-example',
  providers: [
    UserService, // EvenBetterLogger needs this
    {provide: Logger, useClass: EvenBetterLogger},
  ],
})
export class Example {
  private logger = inject(Logger); // Gets EvenBetterLogger instance
}
```

#### useValue

توفر `useValue` أي نوع من بيانات JavaScript بوصفه قيمة ثابتة:

```ts
providers: [
  {provide: API_URL_TOKEN, useValue: 'https://api.example.com'},
  {provide: MAX_RETRIES_TOKEN, useValue: 3},
  {provide: FEATURE_FLAGS_TOKEN, useValue: {darkMode: true, beta: false}},
];
```

IMPORTANT: لا يمكن أن تكون أنواع TypeScript وواجهاتها قيمًا للتبعيات. فهي لا توجد إلا وقت التصريف (compile).

#### مثال عملي: إعدادات التطبيق {#practical-example-application-configuration}

من حالات الاستخدام الشائعة لـ `useValue` توفير إعدادات التطبيق:

```ts
// Define configuration interface
export interface AppConfig {
  apiUrl: string;
  appTitle: string;
  features: {
    darkMode: boolean;
    analytics: boolean;
  };
}

// Create injection token
export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

// Define configuration
const appConfig: AppConfig = {
  apiUrl: 'https://api.example.com',
  appTitle: 'My Application',
  features: {
    darkMode: true,
    analytics: false,
  },
};

// Provide in bootstrap
bootstrapApplication(AppComponent, {
  providers: [{provide: APP_CONFIG, useValue: appConfig}],
});

// Use in component
@Component({
  selector: 'app-header',
  template: `<h1>{{ title }}</h1>`,
})
export class Header {
  private config = inject(APP_CONFIG);
  title = this.config.appTitle;
}
```

#### useFactory

توفر `useFactory` دالة تولّد قيمة جديدة للحقن:

```ts
export const loggerFactory = (config: AppConfig) => {
  return new LoggerService(config.logLevel, config.endpoint);
};

providers: [
  {
    provide: LoggerService,
    useFactory: loggerFactory,
    deps: [APP_CONFIG], // Dependencies for the factory function
  },
];
```

يمكنك تحديد تبعيات دالة المصنع على أنها اختيارية:

```ts
import {Optional} from '@angular/core';

providers: [
  {
    provide: MyService,
    useFactory: (required: RequiredService, optional?: OptionalService) => {
      return new MyService(required, optional || new DefaultService());
    },
    deps: [RequiredService, [new Optional(), OptionalService]],
  },
];
```

#### مثال عملي: عميل API قائم على الإعدادات {#practical-example-configuration-based-api-client}

إليك مثالًا كاملًا يوضح كيفية استخدام دالة مصنع لإنشاء خدمة بإعدادات وقت التشغيل:

```ts
// Service that needs runtime configuration
class ApiClient {
  constructor(
    private http: HttpClient,
    private baseUrl: string,
    private rateLimitMs: number,
  ) {}

  async fetchData(endpoint: string) {
    // Apply rate limiting based on user tier
    await this.applyRateLimit();
    return this.http.get(`${this.baseUrl}/${endpoint}`);
  }

  private async applyRateLimit() {
    // Simplified example - real implementation would track request timing
    return new Promise((resolve) => setTimeout(resolve, this.rateLimitMs));
  }
}

// Factory function that configures based on user tier
import {inject, Component} from '@angular/core';
import {HttpClient} from '@angular/common/http';
const apiClientFactory = () => {
  const http = inject(HttpClient);
  const userService = inject(UserService);

  // Assuming userService provides these values
  const baseUrl = userService.getApiBaseUrl();
  const rateLimitMs = userService.getRateLimit();

  return new ApiClient(http, baseUrl, rateLimitMs);
};

// Provider configuration
export const apiClientProvider = {
  provide: ApiClient,
  useFactory: apiClientFactory,
};

// Usage in component
@Component({
  selector: 'app-dashboard',
  providers: [apiClientProvider],
})
export class Dashboard {
  private apiClient = inject(ApiClient);
}
```

#### useExisting

تنشئ `useExisting` اسمًا بديلًا لمزوّد سبق تعريفه. ويُرجع الرمزان النسخة نفسها:

```ts
providers: [
  NewLogger, // The actual service
  {provide: OldLogger, useExisting: NewLogger}, // The alias
];
```

IMPORTANT: لا تخلط بين `useExisting` و`useClass`. تنشئ `useClass` نسخًا منفصلة، بينما تضمن `useExisting` حصولك على النسخة الوحيدة (singleton) نفسها.

### المزوّدات المتعددة {#multiple-providers}

استخدم العلم `multi: true` عندما تساهم عدة مزوّدات بقيم في الرمز نفسه:

```ts
export const INTERCEPTOR_TOKEN = new InjectionToken<Interceptor[]>('interceptors');

providers: [
  {provide: INTERCEPTOR_TOKEN, useClass: AuthInterceptor, multi: true},
  {provide: INTERCEPTOR_TOKEN, useClass: LoggingInterceptor, multi: true},
  {provide: INTERCEPTOR_TOKEN, useClass: RetryInterceptor, multi: true},
];
```

عندما تحقن `INTERCEPTOR_TOKEN`، ستحصل على مصفوفة تحتوي على نسخ المعترِضات (interceptors) الثلاثة كلها.

## أين يمكنك تحديد المزوّدات؟ {#where-can-you-specify-providers}

يقدم Angular عدة مستويات يمكنك تسجيل المزوّدات فيها، ولكل منها آثار مختلفة على النطاق ودورة الحياة والأداء:

- [**إقلاع التطبيق (bootstrap)**](#application-bootstrap) - نسخ وحيدة عامة متاحة في كل مكان
- [**على عنصر (مكوّن أو موجّه)**](#component-or-directive-providers) - نسخ معزولة لأشجار مكوّنات محددة
- [**المسار**](#route-providers) - خدمات خاصة بالميزات للوحدات المحمَّلة كسولًا

### إقلاع التطبيق {#application-bootstrap}

استخدم مزوّدات مستوى التطبيق في `bootstrapApplication` عندما:

- **تُستخدم الخدمة في عدة أقسام من الميزات** - خدمات مثل عملاء HTTP أو التسجيل أو المصادقة التي تحتاجها أجزاء كثيرة من تطبيقك
- **تريد نسخة وحيدة حقيقية** - نسخة واحدة يشترك فيها التطبيق كله
- **لا تملك الخدمة إعدادات خاصة بمكوّن** - أدوات عامة الغرض تعمل بالطريقة نفسها في كل مكان
- **توفر إعدادات عامة** - نقاط نهاية API أو أعلام الميزات أو إعدادات البيئة

```ts {header: "main.ts"}
bootstrapApplication(App, {
  providers: [
    {provide: API_BASE_URL, useValue: 'https://api.example.com'},
    {provide: INTERCEPTOR_TOKEN, useClass: AuthInterceptor, multi: true},
    LoggingService, // Used throughout the app
    {provide: ErrorHandler, useClass: GlobalErrorHandler},
  ],
});
```

**الفوائد:**

- النسخة الواحدة تقلل استهلاك الذاكرة
- متاحة في كل مكان دون إعداد إضافي
- إدارة الحالة العامة أسهل

**العيوب:**

- تُضمَّن دائمًا في حزمة JavaScript، حتى لو لم تُحقن القيمة قط
- لا يمكن تخصيصها بسهولة لكل ميزة
- يصبح اختبار كل مكوّن بمعزل عن غيره أصعب

#### لماذا التوفير أثناء الإقلاع بدلًا من استخدام `providedIn: 'root'`؟ {#why-provide-during-bootstrap-instead-of-using-providedin-root}

قد ترغب في توفير مزوّد أثناء الإقلاع عندما:

- يكون للمزوّد آثار جانبية (مثل تثبيت الموجِّه (Router) من جهة العميل)
- يتطلب المزوّد إعدادات (مثل المسارات)
- تستخدم نمط `provideSomething` في Angular (مثل `provideRouter` و`provideHttpClient`)

### مزوّدات المكوّن أو الموجّه {#component-or-directive-providers}

استخدم مزوّدات المكوّن أو الموجّه عندما:

- **تملك الخدمة حالة خاصة بالمكوّن** - مدقِّقات النماذج، أو ذاكرة تخزين مؤقت خاصة بالمكوّن، أو مديرو حالة الواجهة
- **تحتاج إلى نسخ معزولة** - يحتاج كل مكوّن إلى نسخته الخاصة من الخدمة
- **لا تستخدم الخدمة إلا شجرة مكوّنات واحدة** - خدمات متخصصة لا تحتاج إلى وصول عام
- **تنشئ مكوّنات قابلة لإعادة الاستخدام** - مكوّنات ينبغي أن تعمل باستقلالية مع خدماتها الخاصة

```angular-ts
// Specialized form component with its own validation service
@Component({
  selector: 'app-advanced-form',
  providers: [
    FormValidationService, // Each form gets its own validator
    {provide: FORM_CONFIG, useValue: {strictMode: true}},
  ],
})
export class AdvancedForm {}

// Modal component with isolated state management
@Component({
  selector: 'app-modal',
  providers: [
    ModalStateService, // Each modal manages its own state
  ],
})
export class Modal {}
```

**الفوائد:**

- تغليف وعزل أفضل
- اختبار المكوّنات منفردة أسهل
- يمكن أن تتعايش نسخ متعددة بإعدادات مختلفة

**العيوب:**

- تُنشأ نسخة جديدة لكل مكوّن (استهلاك أعلى للذاكرة)
- لا توجد حالة مشتركة بين المكوّنات
- يجب توفيرها حيثما تُحتاج
- تُضمَّن دائمًا في حزمة JavaScript نفسها التي تضم المكوّن أو الموجّه، حتى لو لم تُحقن القيمة قط

NOTE: إذا وفرت عدة موجّهات على العنصر نفسه الرمز نفسه، فسيفوز أحدها، لكن أيها يفوز أمر غير محدد.

### مزوّدات المسار {#route-providers}

استخدم مزوّدات مستوى المسار من أجل:

- **الخدمات الخاصة بالميزات** - خدمات لا تحتاجها إلا مسارات أو وحدات ميزات معينة
- **تبعيات الوحدات المحمَّلة كسولًا** - خدمات ينبغي ألا تُحمَّل إلا مع ميزات معينة
- **الإعدادات الخاصة بالمسار** - إعدادات تختلف بحسب منطقة التطبيق

```ts {header: "routes.ts"}
export const routes: Routes = [
  {
    path: 'admin',
    providers: [
      AdminService, // Only loaded with admin routes
      {provide: FEATURE_FLAGS, useValue: {adminMode: true}},
    ],
    loadChildren: () => import('./admin/admin.routes'),
  },
  {
    path: 'shop',
    providers: [
      ShoppingCartService, // Isolated shopping state
      PaymentService,
    ],
    loadChildren: () => import('./shop/shop.routes'),
  },
];
```

الخدمات الموفَّرة على مستوى المسار متاحة لجميع المكوّنات والموجّهات ضمن ذلك المسار، وكذلك لحرّاسه (guards) ومحلِّلاته (resolvers).

ولأن هذه الخدمات تُنشأ بصورة مستقلة عن مكوّنات المسار، فليس لها وصول مباشر إلى المعلومات الخاصة بالمسار.

## أنماط مؤلفي المكتبات {#library-author-patterns}

عند إنشاء مكتبات Angular، تحتاج غالبًا إلى توفير خيارات إعداد مرنة للمستخدمين مع الحفاظ على واجهات API نظيفة. وتوضح مكتبات Angular نفسها أنماطًا قوية لتحقيق ذلك.

### نمط `provide` {#the-provide-pattern}

بدلًا من مطالبة المستخدمين بإعداد مزوّدات معقدة يدويًا، يمكن لمؤلفي المكتبات تصدير دوال تُرجع إعدادات المزوّدات:

```ts {header: "/libs/analytics/src/providers.ts"}
import {InjectionToken, Provider, inject} from '@angular/core';

// Configuration interface
export interface AnalyticsConfig {
  trackingId: string;
  enableDebugMode?: boolean;
  anonymizeIp?: boolean;
}

// Internal token for configuration
const ANALYTICS_CONFIG = new InjectionToken<AnalyticsConfig>('analytics.config');

// Main service that uses the configuration
export class AnalyticsService {
  private config = inject(ANALYTICS_CONFIG);

  track(event: string, properties?: any) {
    // Implementation using config
  }
}

// Provider function for consumers
export function provideAnalytics(config: AnalyticsConfig): Provider[] {
  return [{provide: ANALYTICS_CONFIG, useValue: config}, AnalyticsService];
}
```

```ts {header: "main.ts"}
// Usage in consumer app
bootstrapApplication(App, {
  providers: [
    provideAnalytics({
      trackingId: 'GA-12345',
      enableDebugMode: !environment.production,
    }),
  ],
});
```

### أنماط مزوّدات متقدمة مع خيارات {#advanced-provider-patterns-with-options}

في السيناريوهات الأكثر تعقيدًا، يمكنك الجمع بين عدة أساليب للإعداد:

```ts {header: "/libs/http-client/src/provider.ts"}
import {Provider, InjectionToken, inject} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';

// Feature flags for optional functionality
export enum HttpFeatures {
  Interceptors = 'interceptors',
  Caching = 'caching',
  Retry = 'retry',
}

// Configuration interfaces
export interface HttpConfig {
  baseUrl?: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export interface RetryConfig {
  maxAttempts: number;
  delayMs: number;
}

// Internal tokens
const HTTP_CONFIG = new InjectionToken<HttpConfig>('http.config');
const RETRY_CONFIG = new InjectionToken<RetryConfig>('retry.config');
const HTTP_FEATURES = new InjectionToken<Set<HttpFeatures>>('http.features');

// Core service
class HttpClientService {
  private config = inject(HTTP_CONFIG, {optional: true});
  private features = inject(HTTP_FEATURES);

  get(url: string) {
    // Use config and check features
  }
}

// Feature services
class RetryInterceptor {
  private config = inject(RETRY_CONFIG);
  // Retry logic
}

class CacheInterceptor {
  // Caching logic
}

// Main provider function
export function provideHttpClient(config?: HttpConfig, ...features: HttpFeature[]): Provider[] {
  const providers: Provider[] = [
    {provide: HTTP_CONFIG, useValue: config || {}},
    {provide: HTTP_FEATURES, useValue: new Set(features.map((f) => f.kind))},
    HttpClientService,
  ];

  // Add feature-specific providers
  features.forEach((feature) => {
    providers.push(...feature.providers);
  });

  return providers;
}

// Feature configuration functions
export interface HttpFeature {
  kind: HttpFeatures;
  providers: Provider[];
}

export function withInterceptors(...interceptors: any[]): HttpFeature {
  return {
    kind: HttpFeatures.Interceptors,
    providers: interceptors.map((interceptor) => ({
      provide: INTERCEPTOR_TOKEN,
      useClass: interceptor,
      multi: true,
    })),
  };
}

export function withCaching(): HttpFeature {
  return {
    kind: HttpFeatures.Caching,
    providers: [CacheInterceptor],
  };
}

export function withRetry(config: RetryConfig): HttpFeature {
  return {
    kind: HttpFeatures.Retry,
    providers: [{provide: RETRY_CONFIG, useValue: config}, RetryInterceptor],
  };
}

// Consumer usage with multiple features
bootstrapApplication(App, {
  providers: [
    provideHttpClient(
      {baseUrl: 'https://api.example.com'},
      withInterceptors(AuthInterceptor, LoggingInterceptor),
      withCaching(),
      withRetry({maxAttempts: 3, delayMs: 1000}),
    ),
  ],
});
```

### لماذا تستخدم دوال المزوّدات بدلًا من الإعداد المباشر؟ {#why-use-provider-functions-instead-of-direct-configuration}

توفر دوال المزوّدات عدة مزايا لمؤلفي المكتبات:

1. **التغليف** - تبقى الرموز الداخلية وتفاصيل التنفيذ خاصة
2. **أمان الأنواع** - يضمن TypeScript صحة الإعداد وقت التصريف
3. **المرونة** - تركيب الميزات بسهولة باستخدام نمط `with*`
4. **الجاهزية للمستقبل** - يمكن تغيير التنفيذ الداخلي دون كسر شيفرة المستخدمين
5. **الاتساق** - يتوافق مع أنماط Angular نفسها (`provideRouter` و`provideHttpClient` وغيرها)

يُستخدم هذا النمط على نطاق واسع في مكتبات Angular نفسها، ويُعد من أفضل الممارسات لمؤلفي المكتبات الذين يحتاجون إلى توفير خدمات قابلة للإعداد.
