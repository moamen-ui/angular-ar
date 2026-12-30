# تعريف الـ providers الخاصة بالـ dependencies

يوفر Angular طريقتين لإتاحة الـ services للحقن:

1. **التوفير التلقائي** - باستخدام `providedIn` في الـ decorator `@Injectable`، أو الـ decorator [`@Service`](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator)، أو بتمرير factory في إعدادات `InjectionToken`
2. **التوفير اليدوي** - باستخدام مصفوفة `providers` في الـ components أو الـ directives أو الـ routes أو إعدادات التطبيق

تعلمت في [الدليل السابق](/guide/di/creating-and-using-services) كيفية إنشاء الـ services باستخدام `providedIn: 'root'`، وهو ما يغطي معظم حالات الاستخدام الشائعة. ويستكشف هذا الدليل أنماطًا إضافية لإعداد الـ providers تلقائيًا ويدويًا.

## التوفير التلقائي للـ dependencies التي ليست أصنافًا {#automatic-provision-for-non-class-dependencies}

مع أن الـ decorator `@Injectable` مع `providedIn: 'root'` يعمل بشكل ممتاز للـ services (الأصناف)، قد تحتاج إلى توفير أنواع (type) أخرى من القيم على المستوى العام، مثل كائنات (object) الإعدادات أو الدوال (function) أو القيم الأولية. يوفر Angular لهذا الغرض `InjectionToken`.

### ما هو InjectionToken؟ {#what-is-an-injectiontoken}

يُعد `InjectionToken` كائنًا (object) يستخدمه نظام الـ dependency injection في Angular لتعريف القيم المراد حقنها تعريفًا فريدًا. اعتبره مفتاحًا خاصًا يتيح لك تخزين أي نوع (type) من القيم واسترجاعه في نظام الـ dependency injection في Angular:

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

NOTE: معامل (parameter) السلسلة النصية (string)، مثل `'api.url'`، مجرد وصف لأغراض تصحيح الأخطاء، إذ يتعرف Angular على الـ tokens من خلال مرجع الكائن، لا من خلال هذه السلسلة النصية.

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

### متى تستخدم InjectionToken مع دوال الـ factory {#when-to-use-injectiontoken-with-factory-functions}

يُعد InjectionToken مع دوال (function) الـ factory مثاليًا عندما لا يمكنك استخدام صنف (class) لكنك تحتاج إلى توفير الـ dependencies على المستوى العام:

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

- **لا حاجة إلى إعداد provider يدويًا** - يعمل تمامًا مثل `providedIn: 'root'` للـ services
- **قابل للإزالة بواسطة tree shaking** - لا يُضمَّن إلا إذا استُخدم فعلًا
- **آمن الأنواع (type-safe)** - دعم كامل من TypeScript للقيم التي ليست أصنافًا
- **يمكنه حقن dependencies أخرى** - يمكن لدوال الـ factory استخدام `inject()` للوصول إلى services أخرى

## فهم الإعداد اليدوي للـ providers {#understanding-manual-provider-configuration}

عندما تحتاج إلى تحكم أكبر مما يوفره `providedIn: 'root'`، يمكنك إعداد الـ providers يدويًا. يفيد الإعداد اليدوي عبر مصفوفة `providers` في الحالات التالية:

1. **الـ service لا يحتوي على `providedIn`** - الـ services التي لا تُوفَّر تلقائيًا يجب توفيرها يدويًا
2. **تريد نسخة جديدة** - لإنشاء نسخة منفصلة على مستوى الـ component أو الـ directive بدلًا من استخدام النسخة المشتركة
3. **تحتاج إلى إعداد في وقت التشغيل (runtime)** - عندما يعتمد سلوك الـ service على قيم وقت التشغيل
4. **توفّر قيمًا ليست أصنافًا (class)** - كائنات (object) إعدادات أو دوال (function) أو قيم أولية

### مثال: service بلا `providedIn` {#example-service-without-providedin}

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

### مثال: إنشاء نسخ خاصة بالـ component {#example-creating-component-specific-instances}

يمكن تجاوز الـ services التي تحمل `providedIn: 'root'` على مستوى الـ component. وهذا يربط نسخة الـ service بعمر الـ component. ونتيجة لذلك، عندما يُدمَّر الـ component يُدمَّر الـ service الموفَّر أيضًا.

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

## التسلسل الهرمي للـ injectors في Angular {#injector-hierarchy-in-angular}

نظام الـ dependency injection في Angular هرمي. فعندما يطلب component dependency، يبدأ Angular بالـ injector الخاص بذلك الـ component ويصعد في الشجرة (tree) حتى يجد provider لتلك الـ dependency. يمكن أن يكون لكل component في شجرة تطبيقك injector خاص به، وتشكل هذه الـ injectors تسلسلًا هرميًا يعكس شجرة الـ components.

يتيح هذا التسلسل الهرمي:

- **نسخًا محدودة النطاق**: يمكن أن تمتلك أجزاء مختلفة من تطبيقك نسخًا مختلفة من الـ service نفسه
- **سلوك التجاوز**: يمكن للـ components الأبناء (child) تجاوز الـ providers الخاصة بالـ components الآباء (parent)
- **كفاءة الذاكرة**: لا تُنشأ الـ services إلا حيث تُحتاج

في Angular، يمكن لأي عنصر (element) يحمل component أو directive أن يوفر القيم لجميع العناصر المتفرعة منه.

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

## التصريح عن provider {#declaring-a-provider}

تخيل نظام الـ dependency injection في Angular على أنه جدول تجزئة (hash map) أو قاموس. كل كائن (object) إعداد provider يعرّف زوجًا من مفتاح وقيمة:

- **المفتاح (معرّف الـ provider)**: المعرّف الفريد الذي تستخدمه لطلب (request) الـ dependency
- **القيمة**: ما ينبغي لـ Angular إرجاعه عند طلب ذلك الـ token

عند توفير الـ dependencies يدويًا، ترى عادةً هذه الصياغة (syntax) المختصرة:

```angular-ts
import {Component} from '@angular/core';
import {LocalService} from './local-service';

@Component({
  selector: 'app-example',
  providers: [LocalService], // Service without providedIn
})
export class Example {}
```

وهي في الحقيقة اختصار لإعداد provider أكثر تفصيلًا:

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

### كائن إعداد الـ provider {#provider-configuration-object}

يتكون كل كائن (object) إعداد provider من جزأين أساسيين:

1. **معرّف الـ provider**: المفتاح الفريد الذي يستخدمه Angular للحصول على الـ dependency (يُضبط عبر الخاصية `provide`)
2. **القيمة**: الـ dependency الفعلي الذي تريد من Angular جلبه، ويُضبط بمفاتيح مختلفة بحسب النوع (type) المطلوب:
   - `useClass` - توفر صنف (class) JavaScript
   - `useValue` - توفر قيمة ثابتة
   - `useFactory` - توفر دالة (function) factory تُرجع القيمة
   - `useExisting` - توفر اسمًا بديلًا لـ provider موجود

### معرّفات الـ providers {#provider-identifiers}

تتيح معرّفات الـ providers لنظام الـ dependency injection (DI) في Angular استرجاع dependency عبر معرّف فريد. ويمكنك إنشاء معرّفات الـ providers بطريقتين:

1. [أسماء الأصناف (class)](#class-names)
2. [الـ injection tokens](#injection-tokens)

#### أسماء الأصناف {#class-names}

تستخدم أسماء الأصناف الصنف (class) المستورد مباشرةً بوصفه المعرّف:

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

#### الـ injection tokens {#injection-tokens}

يوفر Angular صنف [`InjectionToken`](api/core/InjectionToken) المدمج الذي ينشئ مرجع كائن (object) فريدًا للقيم القابلة للحقن، أو عندما تريد توفير تنفيذات متعددة للواجهة (interface) نفسها.

```ts {header: "/app/tokens.ts"}
import {InjectionToken} from '@angular/core';
import {DataService} from './data-service.interface';

export const DATA_SERVICE_TOKEN = new InjectionToken<DataService>('DataService');
```

NOTE: السلسلة النصية `'DataService'` وصف يُستخدم فقط لأغراض تصحيح الأخطاء. يتعرف Angular على الـ token من خلال مرجع الكائن، لا من خلال هذه السلسلة النصية.

استخدم الـ token في إعداد الـ provider:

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

لا يمكن استخدام واجهات (interface) TypeScript للحقن لأنها لا توجد وقت التشغيل (runtime):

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

يوفر InjectionToken قيمة موجودة وقت التشغيل يمكن لنظام الـ DI في Angular استخدامها، مع الحفاظ على أمان الأنواع (type safety) عبر معامل النوع (type parameter) الـ generic في TypeScript.

### أنواع قيم الـ provider {#provider-value-types}

#### useClass

توفر `useClass` صنف (class) JavaScript بوصفه dependency. وهذا هو الافتراضي عند استخدام الصياغة (syntax) المختصرة:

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

توفر `useValue` أي نوع (type) من بيانات JavaScript بوصفه قيمة ثابتة:

```ts
providers: [
  {provide: API_URL_TOKEN, useValue: 'https://api.example.com'},
  {provide: MAX_RETRIES_TOKEN, useValue: 3},
  {provide: FEATURE_FLAGS_TOKEN, useValue: {darkMode: true, beta: false}},
];
```

IMPORTANT: لا يمكن أن تكون أنواع TypeScript وواجهاتها (interface) قيمًا للـ dependencies. فهي لا توجد إلا وقت التصريف (compile time).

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

توفر `useFactory` دالة (function) تولّد قيمة جديدة للحقن:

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

يمكنك تحديد الـ dependencies الخاصة بالـ factory على أنها اختيارية:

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

#### مثال عملي: عميل الـ API قائم على الإعدادات {#practical-example-configuration-based-api-client}

إليك مثالًا كاملًا يوضح كيفية استخدام factory لإنشاء service بإعدادات وقت التشغيل (runtime):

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

تنشئ `useExisting` اسمًا بديلًا لـ provider سبق تعريفه. ويُرجع كلا الـ tokens النسخة نفسها:

```ts
providers: [
  NewLogger, // The actual service
  {provide: OldLogger, useExisting: NewLogger}, // The alias
];
```

IMPORTANT: لا تخلط بين `useExisting` و`useClass`. تنشئ `useClass` نسخًا منفصلة، بينما تضمن `useExisting` حصولك على النسخة الوحيدة (singleton) نفسها.

### الـ providers المتعددة {#multiple-providers}

استخدم الخيار `multi: true` عندما تساهم عدة providers بقيم في الـ token نفسه:

```ts
export const INTERCEPTOR_TOKEN = new InjectionToken<Interceptor[]>('interceptors');

providers: [
  {provide: INTERCEPTOR_TOKEN, useClass: AuthInterceptor, multi: true},
  {provide: INTERCEPTOR_TOKEN, useClass: LoggingInterceptor, multi: true},
  {provide: INTERCEPTOR_TOKEN, useClass: RetryInterceptor, multi: true},
];
```

عندما تحقن `INTERCEPTOR_TOKEN`، ستحصل على مصفوفة (array) تحتوي على نسخ الـ interceptors الثلاثة كلها.

## أين يمكنك تحديد الـ providers؟ {#where-can-you-specify-providers}

يقدم Angular عدة مستويات يمكنك تسجيل الـ providers فيها، ولكل منها آثار مختلفة على النطاق ودورة الحياة (lifecycle) والأداء:

- [**الـ bootstrap للتطبيق**](#application-bootstrap) - نسخ وحيدة عامة متاحة في كل مكان
- [**على عنصر (element) (component أو directive)**](#component-or-directive-providers) - نسخ معزولة لأشجار components محددة
- [**الـ route**](#route-providers) - services خاصة بالميزات للـ modules التي تُحمَّل بأسلوب lazy

### الـ bootstrap للتطبيق {#application-bootstrap}

استخدم الـ providers على مستوى التطبيق في `bootstrapApplication` عندما:

- **يُستخدم الـ service في عدة أقسام من الميزات** - services مثل الـ HTTP clients أو التسجيل أو المصادقة التي تحتاجها أجزاء كثيرة من تطبيقك
- **تريد نسخة وحيدة حقيقية** - نسخة واحدة يشترك فيها التطبيق كله
- **لا يملك الـ service إعدادات خاصة بالـ component** - أدوات عامة الغرض تعمل بالطريقة نفسها في كل مكان
- **توفر إعدادات عامة** - نقاط نهاية الـ API أو feature flags أو إعدادات البيئة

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
- إدارة الحالة (state) العامة أسهل

**العيوب:**

- تُضمَّن دائمًا في الـ JavaScript bundle، حتى لو لم تُحقن القيمة قط
- لا يمكن تخصيصها بسهولة لكل ميزة
- يصبح اختبار كل component بمعزل عن غيره أصعب

#### لماذا التوفير أثناء الـ bootstrap بدلًا من استخدام `providedIn: 'root'`؟ {#why-provide-during-bootstrap-instead-of-using-providedin-root}

قد ترغب في توفير provider أثناء الـ bootstrap عندما:

- يكون للـ provider side effects (مثل تثبيت الـ router من جهة العميل (client))
- يتطلب الـ provider إعدادات (مثل الـ routes)
- تستخدم نمط `provideSomething` في Angular (مثل `provideRouter` و`provideHttpClient`)

### الـ providers الخاصة بالـ component أو الـ directive {#component-or-directive-providers}

استخدم الـ providers الخاصة بالـ component أو الـ directive عندما:

- **يملك الـ service حالة (state) خاصة بالـ component** - validators الخاصة بالنماذج، أو caches خاصة بالـ component، أو مديرو حالة الواجهة
- **تحتاج إلى نسخ معزولة** - يحتاج كل component إلى نسخته الخاصة من الـ service
- **لا يستخدم الـ service إلا شجرة (tree) components واحدة** - services متخصصة لا تحتاج إلى وصول عام
- **تنشئ components قابلة لإعادة الاستخدام** - components ينبغي أن تعمل باستقلالية مع الـ services الخاصة بها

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
- اختبار الـ components منفردة أسهل
- يمكن أن تتعايش نسخ متعددة بإعدادات مختلفة

**العيوب:**

- تُنشأ نسخة جديدة لكل component (استهلاك أعلى للذاكرة)
- لا توجد حالة مشتركة بين الـ components
- يجب توفيرها حيثما تُحتاج
- تُضمَّن دائمًا في الـ JavaScript bundle نفسه الذي يضم الـ component أو الـ directive، حتى لو لم تُحقن القيمة قط

NOTE: إذا وفرت عدة directives على العنصر (element) نفسه الـ token نفسه، فسيفوز أحدها، لكن أيها يفوز أمر غير محدد.

### الـ providers الخاصة بالـ route {#route-providers}

استخدم الـ providers على مستوى الـ route من أجل:

- **الـ services الخاصة بالميزات** - services لا تحتاجها إلا routes أو feature modules معينة
- **الـ dependencies الخاصة بالـ modules التي تُحمَّل بأسلوب lazy** - services ينبغي ألا تُحمَّل إلا مع ميزات معينة
- **الإعدادات الخاصة بالـ route** - إعدادات تختلف بحسب منطقة التطبيق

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

الـ services الموفَّرة على مستوى الـ route متاحة لجميع الـ components والـ directives ضمن ذلك الـ route، وكذلك للـ guards والـ resolvers الخاصة به.

ولأن هذه الـ services تُنشأ بصورة مستقلة عن الـ components الخاصة بالـ route، فليس لها وصول مباشر إلى المعلومات الخاصة بالـ route.

## أنماط مؤلفي المكتبات {#library-author-patterns}

عند إنشاء مكتبات Angular، تحتاج غالبًا إلى توفير خيارات إعداد مرنة للمستخدمين مع الحفاظ على الـ APIs نظيفة. وتوضح مكتبات Angular نفسها أنماطًا قوية لتحقيق ذلك.

### نمط `provide` {#the-provide-pattern}

بدلًا من مطالبة المستخدمين بإعداد providers معقدة يدويًا، يمكن لمؤلفي المكتبات تصدير دوال (function) تُرجع إعدادات الـ providers:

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

### أنماط providers متقدمة مع خيارات {#advanced-provider-patterns-with-options}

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

### لماذا تستخدم دوال الـ providers بدلًا من الإعداد المباشر؟ {#why-use-provider-functions-instead-of-direct-configuration}

توفر دوال (function) الـ providers عدة مزايا لمؤلفي المكتبات:

1. **التغليف** - تبقى الـ tokens الداخلية وتفاصيل التنفيذ خاصة
2. **أمان الأنواع (type safety)** - يضمن TypeScript صحة الإعداد وقت التصريف (compile time)
3. **المرونة** - تركيب الميزات بسهولة باستخدام نمط `with*`
4. **الجاهزية للمستقبل** - يمكن تغيير التنفيذ الداخلي دون كسر شيفرة المستخدمين
5. **الاتساق** - يتوافق مع أنماط Angular نفسها (`provideRouter` و`provideHttpClient` وغيرها)

يُستخدم هذا النمط على نطاق واسع في مكتبات Angular نفسها، ويُعد من أفضل الممارسات لمؤلفي المكتبات الذين يحتاجون إلى توفير services قابلة للإعداد.
