# تصحيح أخطاء الـ dependency injection واستكشاف أخطائه وإصلاحها

تنشأ مشكلات الـ dependency injection (DI) عادةً من أخطاء في الإعداد، أو مشكلات في النطاق، أو أنماط استخدام غير صحيحة. يساعدك هذا الدليل على تحديد مشكلات الـ dependency injection الشائعة التي يواجهها المطورون وحلّها.

## المزالق الشائعة وحلولها {#common-pitfalls-and-solutions}

### الـ services غير متاحة حيث تتوقع {#services-not-available-where-expected}

من أكثر مشكلات الـ dependency injection شيوعًا أن تحاول حقن service، لكن Angular لا يستطيع العثور عليه في الـ injector الحالي أو في أي injector أب (parent). يحدث هذا عادةً عندما يُوفَّر الـ service في نطاق خاطئ أو لا يُوفَّر على الإطلاق.

#### عدم تطابق نطاق الـ provider {#provider-scope-mismatch}

عندما توفّر service في مصفوفة `providers` الخاصة بـ component، ينشئ Angular نسخة في الـ injector الخاص بذلك الـ component. هذه النسخة متاحة لذلك الـ component وأبنائه (child) فقط. لا تستطيع الـ components الآباء (parent) والـ components الشقيقة الوصول إليها لأنها تستخدم injectors مختلفة.

```angular-ts {header: 'child-view.ts'}
import {Component} from '@angular/core';
import {DataStore} from './data-store';

@Component({
  selector: 'app-child',
  template: '<p>Child</p>',
  providers: [DataStore], // Only available in this component and its children
})
export class ChildView {}
```

```angular-ts {header: 'parent-view.ts'}
import {Component, inject} from '@angular/core';
import {DataStore} from './data-store';

@Component({
  selector: 'app-parent',
  template: '<app-child />',
})
export class ParentView {
  private dataService = inject(DataStore); // ERROR: Not available to parent
}
```

يبحث Angular صعودًا في التسلسل الهرمي فقط، ولا يبحث نزولًا أبدًا. لا تستطيع الـ components الآباء الوصول إلى الـ services الموفَّرة في الـ components الأبناء.

**الحل:** وفّر الـ service في مستوى أعلى (التطبيق أو الـ component الأب).

```ts {prefer}
import {Service} from '@angular/core';

@Service()
export class DataStore {
  // Available everywhere
}
```

TIP: يجعل `@Service` الـ services متاحة في كل مكان، ويمكّن tree shaking. إذا لم ترغب في جعل نطاقه التطبيق كله، فحدّد `autoProvided: false`.

#### الـ services والـ routes التي تُحمَّل بأسلوب lazy {#services-and-lazy-loaded-routes}

عندما توفّر service في مصفوفة `providers` لـ route يُحمَّل بأسلوب lazy، ينشئ Angular injector ابنًا (child) لذلك الـ route. لا يصبح هذا الـ injector والـ services الخاصة به متاحين إلا بعد تحميل الـ route. لا تستطيع الـ components في الأجزاء المحمَّلة بأسلوب eager من تطبيقك الوصول إلى هذه الـ services، لأنها تستخدم injectors مختلفة موجودة قبل إنشاء الـ injector المحمَّل بأسلوب lazy.

```ts {header: 'feature.routes.ts'}
import {Routes} from '@angular/router';
import {FeatureClient} from './feature-client';

export const featureRoutes: Routes = [
  {
    path: 'feature',
    providers: [FeatureClient],
    loadComponent: () => import('./feature-view'),
  },
];
```

```angular-ts {header: 'eager-view.ts'}
import {Component, inject} from '@angular/core';
import {FeatureClient} from './feature-client';

@Component({
  selector: 'app-eager',
  template: '<p>Eager Component</p>',
})
export class EagerView {
  private featureService = inject(FeatureClient); // ERROR: Not available yet
}
```

تنشئ الـ routes التي تُحمَّل بأسلوب lazy injectors أبناء لا تتاح إلا بعد تحميل الـ route.

NOTE: افتراضيًا، تبقى الـ route injectors والـ services الخاصة بها قائمة حتى بعد الانتقال بعيدًا عن الـ route. ولا تُدمَّر إلا عند إغلاق التطبيق. للتنظيف التلقائي للـ route injectors غير المستخدمة، راجع [تخصيص سلوك الـ routes](guide/routing/customizing-route-behavior#automatic-cleanup-of-unused-route-injectors).

**الحل:** استخدم `@Service` للـ services التي يجب مشاركتها عبر حدود الـ lazy loading.

```ts {prefer, header: 'Provide at root for shared services'}
import {Service} from '@angular/core';

@Service()
export class FeatureClient {
  // Available everywhere, including before lazy load
}
```

إذا كان يجب تحميل الـ service بأسلوب lazy مع بقائه متاحًا للـ components المحمَّلة بأسلوب eager، فاحقنه حيث يلزم فقط واستخدم الحقن الاختياري للتعامل مع توفره.

### نسخ متعددة بدلًا من نسخة وحيدة {#multiple-instances-instead-of-singletons}

تتوقع نسخة وحيدة (singleton) مشتركة، لكنك تحصل على نسخ منفصلة في components مختلفة.

#### التوفير في الـ component بدلًا من الـ root {#providing-in-component-instead-of-root}

عندما تضيف service إلى مصفوفة `providers` الخاصة بـ component، ينشئ Angular نسخة جديدة من ذلك الـ service لكل نسخة من الـ component. يحصل كل component على نسخته الخاصة من الـ service، ما يعني أن التغييرات في component لا تؤثر في نسخة الـ service في الـ components الأخرى. وكثيرًا ما يكون هذا غير متوقع عندما تريد حالة (state) مشتركة عبر تطبيقك.

```angular-ts {avoid, header: 'Component-level provider creates multiple instances'}
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-profile',
  template: '<p>Profile</p>',
  providers: [UserClient], // Creates new instance per component!
})
export class UserProfile {
  private userService = inject(UserClient);
}

@Component({
  selector: 'app-settings',
  template: '<p>Settings</p>',
  providers: [UserClient], // Different instance!
})
export class UserSettings {
  private userService = inject(UserClient);
}
```

يحصل كل component على نسخته الخاصة من `UserClient`. التغييرات في component لا تؤثر في الآخر.

**الحل:** استخدم `@Service` للنسخ الوحيدة.

```ts {prefer, header: 'Root-level singleton'}
import {Service} from '@angular/core';

@Service()
export class UserClient {
  // Single instance shared across all components
}
```

#### عندما تكون النسخ المتعددة مقصودة {#when-multiple-instances-are-intentional}

أحيانًا تريد نسخًا منفصلة لكل component من أجل حالة (state) خاصة بالـ component.

```angular-ts {header: 'Intentional: Component-scoped state'}
import {Injectable, signal, Component, inject} from '@angular/core';

@Injectable() // No providedIn - must be provided explicitly
export class FormStateStore {
  private formData = signal({});

  setData(data: any) {
    this.formData.set(data);
  }

  getData() {
    return this.formData();
  }
}

@Component({
  selector: 'app-user-form',
  template: '<form>...</form>',
  providers: [FormStateStore], // Each form gets its own state
})
export class UserForm {
  private formState = inject(FormStateStore);
}
```

هذا النمط مفيد في:

- إدارة حالة النموذج (لكل نموذج حالة معزولة)
- الـ caching الخاص بالـ component
- البيانات المؤقتة التي لا ينبغي مشاركتها

### استخدام inject() بشكل غير صحيح {#incorrect-inject-usage}

لا تعمل الدالة `inject()` إلا في سياقات محددة أثناء بناء الصنف (class) وتنفيذ دوال (function) الـ factory.

#### استخدام inject() في الـ lifecycle hooks {#using-inject-in-lifecycle-hooks}

عندما تستدعي الدالة `inject()` داخل الـ lifecycle hooks مثل `ngOnInit()` أو `ngAfterViewInit()` أو `ngOnDestroy()`، يرمي Angular خطأ لأن هذه الـ hooks تعمل خارج الـ injection context. الـ injection context متاح فقط أثناء التنفيذ المتزامن (synchronous) لبناء الصنف (class)، وهو يحدث قبل استدعاء الـ lifecycle hooks.

```angular-ts {avoid, header: 'inject() in ngOnInit'}
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-profile',
  template: '<p>User: {{userName}}</p>',
})
export class UserProfile {
  userName = '';

  ngOnInit() {
    const userService = inject(UserClient); // ERROR: Not an injection context
    this.userName = userService.getUser().name;
  }
}
```

**الحل:** التقط الـ dependencies واشتق القيم في مُهيِّئات الحقول.

```angular-ts {prefer, header: 'Derive values in field initializers'}
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-profile',
  template: '<p>User: {{userName}}</p>',
})
export class UserProfile {
  private userService = inject(UserClient);
  userName = this.userService.getUser().name;
}
```

#### استخدام Injector للحقن المؤجل {#using-the-injector-for-deferred-injection}

عندما تحتاج إلى جلب الـ services خارج الـ injection context، استخدم `Injector` الملتقَط مباشرةً عبر `injector.get()`:

```angular-ts
import {Component, inject, Injector} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-profile',
  template: '<button (click)="delayedLoad()">Load Later</button>',
})
export class UserProfile {
  private injector = inject(Injector);

  delayedLoad() {
    setTimeout(() => {
      const userService = this.injector.get(UserClient);
      console.log(userService.getUser());
    }, 1000);
  }
}
```

#### استخدام runInInjectionContext للـ callbacks {#using-runininjectioncontext-for-callbacks}

استخدم `runInInjectionContext()` عندما تحتاج إلى أن تتيح لـ**شيفرة أخرى** استدعاء `inject()`. يفيد هذا عند قبول callbacks قد تستخدم الـ dependency injection:

```angular-ts
import {Component, inject, Injector, input, runInInjectionContext} from '@angular/core';

@Component({
  selector: 'app-data-loader',
  template: '<button (click)="load()">Load</button>',
})
export class DataLoader {
  private injector = inject(Injector);
  onLoad = input<() => void>();

  load() {
    const callback = this.onLoad();
    if (callback) {
      // Enable the callback to use inject()
      runInInjectionContext(this.injector, callback);
    }
  }
}
```

تنشئ الدالة `runInInjectionContext()` injection context مؤقتًا، ما يتيح للشيفرة داخل الـ callback استدعاء `inject()`.

IMPORTANT: التقط الـ dependencies دائمًا على مستوى الصنف (class) متى أمكن. استخدم `injector.get()` للجلب المؤجل البسيط، و`runInInjectionContext()` فقط عندما تحتاج شيفرة خارجية إلى استدعاء `inject()`.

TIP: استخدم `assertInInjectionContext()` للتأكد من أن شيفرتك تعمل في injection context صالح. يفيد هذا عند إنشاء دوال (function) قابلة لإعادة الاستخدام تستدعي `inject()`. راجع [التحقق من السياق](guide/di/dependency-injection-context#asserts-the-context) للتفاصيل.

### الالتباس بين providers و viewProviders {#providers-vs-viewproviders-confusion}

يؤثر الفرق بين `providers` و`viewProviders` في سيناريوهات الـ content projection.

#### فهم الفرق {#understanding-the-difference}

**providers:** متاحة لـ template الـ component ولأي محتوى يُسقَط داخل الـ component (ng-content).

**viewProviders:** متاحة لـ template الـ component فقط، وليست متاحة للمحتوى المُسقَط.

```angular-ts {header: 'parent-view.ts'}
import {Component, inject} from '@angular/core';
import {ThemeStore} from './theme-store';

@Component({
  selector: 'app-parent',
  template: `
    <div>
      <p>Theme: {{ themeService.theme() }}</p>
      <ng-content />
    </div>
  `,
  providers: [ThemeStore], // Available to content children
})
export class ParentView {
  protected themeService = inject(ThemeStore);
}

@Component({
  selector: 'app-parent-view',
  template: `
    <div>
      <p>Theme: {{ themeService.theme() }}</p>
      <ng-content />
    </div>
  `,
  viewProviders: [ThemeStore], // NOT available to content children
})
export class ParentViewOnly {
  protected themeService = inject(ThemeStore);
}
```

```angular-ts {header: 'child-view.ts'}
import {Component, inject} from '@angular/core';
import {ThemeStore} from './theme-store';

@Component({
  selector: 'app-child',
  template: '<p>Child theme: {{theme()}}</p>',
})
export class ChildView {
  private themeService = inject(ThemeStore, {optional: true});
  theme = () => this.themeService?.theme() ?? 'none';
}
```

```angular-ts {header: 'app.ts'}
@Component({
  selector: 'app-root',
  template: `
    <app-parent>
      <app-child />
      <!-- Can access ThemeStore -->
    </app-parent>

    <app-parent-view>
      <app-child />
      <!-- Cannot access ThemeStore -->
    </app-parent-view>
  `,
})
export class App {}
```

**عند الإسقاط داخل `app-parent`:** يستطيع الـ component الابن (child) حقن `ThemeStore` لأن `providers` تجعله متاحًا للمحتوى المُسقَط.

**عند الإسقاط داخل `app-parent-view`:** لا يستطيع الـ component الابن حقن `ThemeStore` لأن `viewProviders` تقصره على الـ template الخاص بالأب (parent) فقط.

#### الاختيار بين providers و viewProviders {#choosing-between-providers-and-viewproviders}

استخدم `providers` عندما:

- ينبغي أن يكون الـ service متاحًا للمحتوى المُسقَط
- تريد أن يصل أبناء (child) المحتوى إلى الـ service
- توفّر services عامة الغرض

استخدم `viewProviders` عندما:

- ينبغي أن يكون الـ service متاحًا لـ template الـ component فقط
- تريد إخفاء تفاصيل التنفيذ عن المحتوى المُسقَط
- توفّر services داخلية لا ينبغي أن تتسرب إلى الخارج

**التوصية الافتراضية:** استخدم `providers` ما لم يكن لديك سبب محدد لتقييد الوصول باستخدام `viewProviders`.

### مشكلات InjectionToken {#injectiontoken-issues}

عند استخدام `InjectionToken` للـ dependencies التي ليست أصنافًا (class)، كثيرًا ما يواجه المطورون مشكلات تتعلق بهوية الـ token، وأمان الأنواع (type safety)، وإعداد الـ provider. تنشأ هذه المشكلات عادةً من طريقة تعامل JavaScript مع هوية الكائنات (object) وطريقة استنتاج TypeScript للأنواع.

#### الالتباس في هوية الـ token {#token-identity-confusion}

عندما تنشئ نسخة جديدة من `InjectionToken`، تنشئ JavaScript كائنًا (object) فريدًا في الذاكرة. وحتى لو أنشأت `InjectionToken` آخر بنص الوصف نفسه تمامًا، فهو كائن مختلف كليًا. يستخدم Angular هوية كائن الـ token (لا وصفه) لمطابقة الـ providers مع نقاط الحقن، ولذلك لا تستطيع الـ tokens ذات الوصف نفسه والهويات المختلفة الوصول إلى قيم بعضها.

```ts {header: 'config.token.ts'}
import {InjectionToken} from '@angular/core';

export interface AppConfig {
  apiUrl: string;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('app config');
```

```ts {header: 'app.config.ts'}
import {bootstrapApplication} from '@angular/platform-browser';
import {APP_CONFIG} from './config.token';

export const appConfig: AppConfig = {
  apiUrl: 'https://api.example.com',
};

bootstrapApplication(App, {
  providers: [{provide: APP_CONFIG, useValue: appConfig}],
});
```

```angular-ts {avoid, header: 'feature-view.ts'}
// Creating new token with same description
import {InjectionToken, inject, Component} from '@angular/core';
import {AppConfig} from './config.token';

const APP_CONFIG = new InjectionToken<AppConfig>('app config');

@Component({
  selector: 'app-feature',
  template: '<p>Feature</p>',
})
export class FeatureView {
  private config = inject(APP_CONFIG); // ERROR: Different token instance!
}
```

مع أن كلا الـ tokens لهما الوصف `'app config'`، فإنهما كائنان مختلفان. يقارن Angular الـ tokens بالمرجع، لا بالوصف.

**الحل:** استورد نسخة الـ token نفسها.

```angular-ts {prefer, header: 'feature-view.ts'}
import {inject, Component} from '@angular/core';
import {APP_CONFIG, AppConfig} from './config.token';

@Component({
  selector: 'app-feature',
  template: '<p>API: {{config.apiUrl}}</p>',
})
export class FeatureView {
  protected config = inject(APP_CONFIG); // Works: Same token instance
}
```

TIP: صدّر الـ tokens دائمًا من ملف مشترك واستوردها في كل مكان تلزم فيه. لا تنشئ أبدًا نسخًا متعددة من `InjectionToken` بالوصف نفسه.

#### محاولة حقن الواجهات {#trying-to-inject-interfaces}

عندما تعرّف واجهة (interface) في TypeScript، فإنها لا توجد إلا أثناء الترجمة البرمجية (compile) من أجل فحص الأنواع. تمحو TypeScript جميع تعريفات الواجهات عند ترجمتها إلى JavaScript، لذلك لا يوجد في وقت التشغيل (runtime) كائن (object) يستخدمه Angular بوصفه injection token للحقن. إذا حاولت حقن نوع واجهة، فلن يكون لدى Angular ما يطابقه مع إعداد الـ provider.

```angular-ts {avoid, header: "Can't inject interface"}
interface UserConfig {
  name: string;
  email: string;
}

@Component({
  selector: 'app-profile',
  template: '<p>Profile</p>',
})
export class UserProfile {
  // ERROR: Interfaces don't exist at runtime
  constructor(private config: UserConfig) {}
}
```

**الحل:** استخدم `InjectionToken` لأنواع الواجهات.

```angular-ts {prefer, header: 'Use InjectionToken for interfaces'}
import {InjectionToken, inject, Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';

interface UserConfig {
  name: string;
  email: string;
}

export const USER_CONFIG = new InjectionToken<UserConfig>('user configuration');

// Provide the configuration
bootstrapApplication(App, {
  providers: [
    {
      provide: USER_CONFIG,
      useValue: {name: 'Alice', email: 'alice@example.com'},
    },
  ],
});

// Inject using the token
@Component({
  selector: 'app-profile',
  template: '<p>User: {{config.name}}</p>',
})
export class UserProfile {
  protected config = inject(USER_CONFIG);
}
```

يوجد `InjectionToken` في وقت التشغيل ويمكن استخدامه للحقن، بينما توفر الواجهة `UserConfig` أمان الأنواع (type safety) أثناء التطوير.

### الـ dependencies الدائرية {#circular-dependencies}

تحدث الـ dependencies الدائرية عندما تحقن الـ services بعضها بعضًا، فتتكوّن حلقة لا يستطيع Angular تحليلها. للاطلاع على شروحات مفصلة وأمثلة شيفرة، راجع [NG0200: الـ dependency الدائري](errors/NG0200).

**استراتيجيات الحل** (بترتيب الأفضلية):

1. **إعادة الهيكلة** - استخرج المنطق المشترك إلى service ثالث، فتنكسر الحلقة
2. **استخدام الأحداث (event)** - استخدم التواصل القائم على الأحداث (مثل `Subject`) بدلًا من الـ dependencies المباشرة
3. **الـ lazy injection** - استخدم `Injector.get()` لتأجيل إحدى الـ dependencies (الملاذ الأخير)

NOTE: لا تستخدم `forwardRef()` للـ dependencies الدائرية بين الـ services، فهي لا تعالج إلا الاستيرادات الدائرية في إعدادات الـ standalone components.

## تصحيح أخطاء تحليل الـ dependencies {#debugging-dependency-resolution}

### فهم عملية التحليل {#understanding-the-resolution-process}

يحلّل Angular الـ dependencies بالصعود في التسلسل الهرمي للـ injectors. عندما يحدث `NullInjectorError`، يساعدك فهم ترتيب البحث هذا على تحديد المكان الذي تضيف فيه الـ provider المفقود.

يبحث Angular بهذا الترتيب:

1. **الـ element injector** - الـ component أو الـ directive الحالي
2. **الـ element injectors الآباء (parent)** - صعودًا في شجرة DOM عبر الـ components الآباء
3. **الـ environment injector** - الـ injector الخاص بالـ route أو التطبيق
4. **NullInjector** - يرمي `NullInjectorError` إذا لم يُعثر على شيء

عندما ترى `NullInjectorError`، فإن الـ service غير موفَّر في أي مستوى يستطيع الـ component الوصول إليه. تحقق من أن:

- الـ service مزيّن بـ `@Service()` أو
- الـ service مزيّن بـ `@Injectable({providedIn: 'root'})`، أو
- الـ service ضمن مصفوفة `providers` يستطيع الـ component الوصول إليها

يمكنك تعديل سلوك البحث هذا بمعدِّلات التحليل مثل `self` و`skipSelf` و`host` و`optional`. للتغطية الكاملة لقواعد التحليل ومعدِّلاته، راجع [دليل الـ injectors الهرمية](guide/di/hierarchical-dependency-injection).

### استخدام Angular DevTools {#using-angular-devtools}

تتضمن Angular DevTools مفتشًا لشجرة (tree) الـ injectors يعرض التسلسل الهرمي الكامل للـ injectors ويبيّن الـ providers المتاحة في كل مستوى. للتثبيت والاستخدام العام، راجع [توثيق الـ injectors في Angular DevTools](tools/devtools/injectors).

عند تصحيح مشكلات الـ dependency injection، استخدم DevTools للإجابة عن هذه الأسئلة:

- **هل الـ service موفَّر؟** حدد الـ component الذي يفشل في الحقن وتحقق من ظهور الـ service في قسم Injector.
- **في أي مستوى؟** اصعد في شجرة الـ components لتجد المكان الذي يُوفَّر فيه الـ service فعلًا (مستوى الـ component أو الـ route أو التطبيق).
- **نسخ متعددة؟** إذا ظهر service ذو نسخة وحيدة في injectors عدة components، فالأرجح أنه موفَّر في مصفوفات `providers` الخاصة بالـ components بدلًا من استخدام `@Service` أو `providedIn: 'root'`.

إذا لم يظهر الـ service في أي injector إطلاقًا، فتأكد من أن عليه الـ decorator `@Service` أو أنه مدرج في مصفوفة `providers`.

### تسجيل الحقن وتتبعه {#logging-and-tracing-injection}

عندما لا تكفي DevTools، استخدم التسجيل لتتبع سلوك الحقن.

#### تسجيل إنشاء الـ service {#logging-service-creation}

أضف رسائل في وحدة التحكم (console) داخل الـ constructors الخاصة بالـ services لترى متى تُنشأ الـ services.

```ts
import {Service} from '@angular/core';

@Service()
export class UserClient {
  constructor() {
    console.log('UserClient created');
    console.trace(); // Shows call stack
  }

  getUser() {
    return {name: 'Alice'};
  }
}
```

عند إنشاء الـ service، سترى رسالة السجل والـ stack trace الذي يبيّن أين حدث الحقن.

**ما الذي تبحث عنه:**

- كم مرة يُستدعى الـ constructor؟ (ينبغي أن يكون مرة واحدة للنسخ الوحيدة)
- أين يُحقن في الشيفرة؟ (تحقق من الـ stack trace)
- هل يُنشأ في الوقت المتوقع؟ (عند بدء التطبيق أم بأسلوب lazy)

#### التحقق من توفر الـ service {#checking-service-availability}

استخدم الحقن الاختياري مع التسجيل لتحديد ما إذا كان الـ service متاحًا.

```angular-ts
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-debug',
  template: '<p>Debug Component</p>',
})
export class DebugView {
  private userService = inject(UserClient, {optional: true});

  constructor() {
    if (this.userService) {
      console.log('UserClient available:', this.userService);
    } else {
      console.warn('UserClient NOT available');
      console.trace(); // Shows where we tried to inject
    }
  }
}
```

يساعدك هذا النمط على التأكد من توفر الـ service دون أن يتعطل التطبيق.

#### تسجيل معدِّلات التحليل {#logging-resolution-modifiers}

اختبر استراتيجيات التحليل المختلفة باستخدام التسجيل.

```angular-ts
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-debug',
  template: '<p>Debug Component</p>',
  providers: [UserClient],
})
export class DebugView {
  // Try to get local instance
  private localService = inject(UserClient, {self: true, optional: true});

  // Try to get parent instance
  private parentService = inject(UserClient, {
    skipSelf: true,
    optional: true,
  });

  constructor() {
    console.log('Local instance:', this.localService);
    console.log('Parent instance:', this.parentService);
    console.log('Same instance?', this.localService === this.parentService);
  }
}
```

يبيّن لك هذا النسخ المتاحة في مستويات الـ injectors المختلفة.

### سير عمل تصحيح الأخطاء {#debugging-workflow}

عندما يفشل الـ dependency injection، اتبع هذا النهج المنظم:

**الخطوة 1: اقرأ رسالة الخطأ**

- حدد رمز الخطأ (NG0200 أو NG0203 وغيرهما)
- اقرأ مسار الـ dependencies
- لاحظ الـ token الذي فشل

**الخطوة 2: تحقق من الأساسيات**

- هل الـ service مزيّن بـ `@Service` أو `@Injectable()`؟
- إذا كنت تستخدم `@Injectable`، فهل `providedIn` مضبوطة بشكل صحيح؟
- هل الاستيرادات صحيحة؟
- هل الملف مشمول في الترجمة البرمجية؟

**الخطوة 3: تحقق من الـ injection context**

- هل تُستدعى `inject()` في سياق صالح؟
- تحقق من المشكلات غير المتزامنة (await و setTimeout والـ promises)
- تأكد من التوقيت (ليس بعد التدمير)

**الخطوة 4: استخدم أدوات تصحيح الأخطاء**

- افتح Angular DevTools
- تحقق من التسلسل الهرمي للـ injectors
- أضف رسائل في وحدة التحكم (console) داخل الـ constructors
- استخدم الحقن الاختياري لاختبار التوفر

**الخطوة 5: بسّط واعزل**

- أزل الـ dependencies واحدة تلو الأخرى
- اختبر في component مصغّر
- تحقق من كل مستوى injector على حدة
- أنشئ حالة لإعادة إنتاج المشكلة

## مرجع أخطاء الـ dependency injection {#di-error-reference}

يقدم هذا القسم معلومات مفصلة عن رموز محددة لأخطاء الـ dependency injection في Angular قد تصادفها. استخدمه مرجعًا عندما ترى هذه الأخطاء في وحدة التحكم (console).

### NullInjectorError: No provider for [Service]

**رمز الخطأ:** [NG0201](errors/NG0201)

يحدث هذا الخطأ عندما لا يستطيع Angular العثور على provider لـ token في التسلسل الهرمي للـ injectors. تتضمن رسالة الخطأ مسار dependencies يبيّن أين جرت محاولة الحقن.

```
NG0201: No provider found for `UserClient`. Path: AuthClient -> UserClient.
```

يبيّن مسار الـ dependencies أن `AuthClient` حاول حقن `UserClient`، لكن لم يُعثر على provider.

#### غياب الـ decorator `@Service ` أو `@Injectable` {#missing-the-service--or-injectable-decorator}

السبب الأكثر شيوعًا هو نسيان الـ decorator `@Service` أو `@Injectable()` على صنف (class) الـ service.

```ts {avoid, header: 'Missing decorator'}
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

يشترط Angular الـ decorator `@Service()` لتوليد الـ metadata اللازم للـ dependency injection.

```ts {prefer, header: 'Include @Service'}
import {Service} from '@angular/core';

@Service()
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

NOTE: يمكن للأصناف التي لا تأخذ الـ constructors الخاصة بها أي وسائط (argument) أن تعمل دون `@Service()`، لكن هذا غير مستحسن. أضف الـ decorator دائمًا حفاظًا على الاتساق ولتجنب المشكلات عند إضافة dependencies لاحقًا.

#### غياب إعداد providedIn {#missing-providedin-configuration}

قد يحمل الـ service `@Injectable()` دون أن يحدد أين ينبغي توفيره.

```ts {avoid, header: 'No providedIn specified'}
import {Injectable} from '@angular/core';

@Injectable()
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

استخدم الـ decorator `@Service` لجعل الـ service متاحًا في تطبيقك كله.

```ts {prefer, header: 'Specify providedIn'}
import {Service} from '@angular/core';

@Service()
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

يجعل الـ decorator `@Service` الـ service متاحًا على مستوى التطبيق، ويمكّن tree shaking (يُزال الـ service من الـ bundle إذا لم يُحقن أبدًا).

#### الـ standalone component الذي تنقصه الاستيرادات {#standalone-component-missing-imports}

في Angular v20+ مع الـ standalone components، يجب أن تستورد الـ dependencies أو توفّرها صراحةً في كل component.

```angular-ts {avoid, header: 'Missing service import'}
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-profile',
  template: '<p>User: {{user.name}}</p>',
})
export class UserProfile {
  private userService = inject(UserClient); // ERROR: No provider
  user = this.userService.getUser();
}
```

تأكد من أن الـ service يستخدم `@Service` أو أضفه إلى مصفوفة `providers` الخاصة بالـ component.

```angular-ts {prefer, header: 'Service uses providedIn: root'}
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-profile',
  template: '<p>User: {{user.name}}</p>',
})
export class UserProfile {
  private userService = inject(UserClient); // Works: providedIn: 'root'
  user = this.userService.getUser();
}
```

#### تصحيح الأخطاء بمسار الـ dependencies {#debugging-with-the-dependency-path}

يبيّن مسار الـ dependencies في رسالة الخطأ سلسلة عمليات الحقن التي أدت إلى الفشل.

```
NG0201: No provider found for `LoggerStore`. Path: DataStore -> ApiClient -> LoggerStore.
```

يخبرك هذا المسار بما يلي:

1. `DataStore` حقن `ApiClient`
2. `ApiClient` حاول حقن `LoggerStore`
3. لم يُعثر على provider لـ `LoggerStore`

ابدأ تحقيقك من نهاية السلسلة (`LoggerStore`) وتأكد من أن إعداده صحيح.

#### التحقق من توفر الـ provider بالحقن الاختياري {#checking-provider-availability-with-optional-injection}

استخدم الحقن الاختياري للتحقق من وجود provider دون رمي خطأ.

```angular-ts
import {Component, inject} from '@angular/core';
import {UserClient} from './user-client';

@Component({
  selector: 'app-debug',
  template: '<p>Service available: {{serviceAvailable}}</p>',
})
export class DebugView {
  private userService = inject(UserClient, {optional: true});
  serviceAvailable = this.userService !== null;
}
```

يُرجع الحقن الاختياري `null` إذا لم يُعثر على provider، ما يتيح لك التعامل مع الغياب بسلاسة.

### NG0203: inject() must be called from an injection context

**رمز الخطأ:** NG0203

يحدث هذا الخطأ عندما تستدعي `inject()` خارج injection context صالح. يشترط Angular استدعاء `inject()` بشكل متزامن (synchronous) أثناء بناء الصنف (class) أو تنفيذ دالة الـ factory.

```
NG0203: The `UserClient` token injection failed. `inject()` function must
be called from an injection context such as a constructor, a factory
function, a field initializer, or a function used with
`runInInjectionContext`.
```

#### الـ injection contexts الصالحة {#valid-injection-contexts}

يسمح Angular باستخدام `inject()` في هذه المواضع:

1. **مُهيِّئات حقول الصنف (class)**

   ```angular-ts
   import {Component, inject} from '@angular/core';
   import {UserClient} from './user-client';

   @Component({
     selector: 'app-profile',
     template: '<p>User: {{user.name}}</p>',
   })
   export class UserProfile {
     private userService = inject(UserClient); // Valid
     user = this.userService.getUser();
   }
   ```

2. **الـ constructor الخاص بالصنف**

   ```angular-ts
   import {Component, inject} from '@angular/core';
   import {UserClient} from './user-client';

   @Component({
     selector: 'app-profile',
     template: '<p>User: {{user.name}}</p>',
   })
   export class UserProfile {
     private userService: UserClient;
     user: ReturnType<UserClient['getUser']>;

     constructor() {
       this.userService = inject(UserClient); // Valid
       this.user = this.userService.getUser();
     }
   }
   ```

3. **دوال (function) الـ factory الخاصة بالـ providers**

   ```ts
   import {inject, InjectionToken} from '@angular/core';
   import {UserClient} from './user-client';

   export const GREETING = new InjectionToken<string>('greeting', {
     factory() {
       const userService = inject(UserClient); // Valid
       const user = userService.getUser();
       return `Hello, ${user.name}`;
     },
   });
   ```

4. **داخل runInInjectionContext()**

   ```angular-ts
   import {Component, inject, Injector, runInInjectionContext} from '@angular/core';
   import {UserClient} from './user-client';

   @Component({
     selector: 'app-profile',
     template: '<button (click)="loadUser()">Load User</button>',
   })
   export class UserProfile {
     private injector = inject(Injector);

     loadUser() {
       runInInjectionContext(this.injector, () => {
         const userService = inject(UserClient); // Valid
         console.log(userService.getUser());
       });
     }
   }
   ```

تشمل injection contexts الأخرى التي تعمل فيها `inject()` أيضًا:

- [provideAppInitializer](api/core/provideAppInitializer)
- [provideEnvironmentInitializer](api/core/provideEnvironmentInitializer)
- [الـ route guards](guide/routing/route-guards) الوظيفية
- [الـ data resolvers](guide/routing/data-resolvers) الوظيفية
- [الـ resources](guide/routing/data-fetching-with-resources) الخاصة بالـ routes

#### متى يحدث هذا الخطأ {#when-this-error-occurs}

يحدث هذا الخطأ عند:

- استدعاء `inject()` في الـ lifecycle hooks (`ngOnInit` و`ngAfterViewInit` وغيرها)
- استدعاء `inject()` بعد `await` في الدوال (function) غير المتزامنة (asynchronous)
- استدعاء `inject()` في الـ callbacks (`setTimeout` و`Promise.then()` وغيرها)
- استدعاء `inject()` خارج مرحلة بناء الصنف (class)

راجع قسم «استخدام inject() بشكل غير صحيح» للاطلاع على أمثلة وحلول مفصلة.

#### الحلول والبدائل {#solutions-and-workarounds}

**الحل 1:** التقط الـ dependencies في مُهيِّئات الحقول (الأكثر شيوعًا)

```ts
private userService = inject(UserClient) // Capture at class level
```

**الحل 2:** استخدم `runInInjectionContext()` للـ callbacks

```ts
private injector = inject(Injector)

someCallback() {
  runInInjectionContext(this.injector, () => {
    const service = inject(MyClient)
  })
}
```

**الحل 3:** مرّر الـ dependencies بوصفها معاملات (parameter) بدلًا من حقنها

```ts
// Instead of injecting inside a callback
setTimeout(() => {
  const service = inject(MyClient) // ERROR
}, 1000)

// Capture first, then use
private service = inject(MyClient)

setTimeout(() => {
  this.service.doSomething() // Use captured reference
}, 1000)
```

### NG0200: Circular dependency detected

**رمز الخطأ:** NG0200

يحدث هذا الخطأ عندما يعتمد اثنان أو أكثر من الـ services على بعضها، فيتكوّن dependency دائري لا يستطيع Angular تحليله.

```
NG0200: Circular dependency detected for `AuthClient`. Path: AuthClient -> UserClient -> AuthClient.
```

يبيّن مسار الـ dependencies الحلقة: يعتمد `AuthClient` على `UserClient`، الذي يعتمد بدوره على `AuthClient`.

#### فهم الخطأ {#understanding-the-error}

ينشئ Angular نسخ الـ services باستدعاء الـ constructors الخاصة بها وحقن الـ dependencies الخاصة بها. عندما تعتمد الـ services على بعضها بشكل دائري، لا يستطيع Angular تحديد أيها ينشئ أولًا.

#### الأسباب الشائعة {#common-causes}

- الـ dependency الدائري المباشر (الـ service A ← الـ service B ← الـ service A)
- الـ dependency الدائري غير المباشر (الـ service A ← الـ service B ← الـ service C ← الـ service A)
- حلقات استيراد في ملفات الـ modules تتضمن أيضًا dependencies بين الـ services

#### استراتيجيات الحل {#resolution-strategies}

راجع قسم «الـ dependencies الدائرية» للاطلاع على أمثلة وحلول مفصلة:

1. **إعادة الهيكلة** - استخرج المنطق المشترك إلى service ثالث (مستحسن)
2. **استخدام الأحداث (event)** - استخدم التواصل القائم على الأحداث بدلًا من الـ dependencies المباشرة
3. **الـ lazy injection** - استخدم `Injector.get()` لتأجيل إحدى الـ dependencies (الملاذ الأخير)

لا تستخدم `forwardRef()` للـ dependencies الدائرية بين الـ services. فهي لا تعالج إلا الاستيرادات الدائرية في إعدادات الـ components.

### رموز أخطاء الـ dependency injection الأخرى {#other-di-error-codes}

للاطلاع على شروحات وحلول مفصلة لهذه الأخطاء، راجع [مرجع أخطاء Angular](errors):

| رمز الخطأ               | الوصف                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| [NG0204](errors/NG0204) | تعذّر تحليل جميع المعاملات - الـ decorator `@Injectable()` مفقود                              |
| [NG0205](errors/NG0205) | الـ injector مدمَّر بالفعل - الوصول إلى الـ services بعد تدمير الـ component                  |
| [NG0207](errors/NG0207) | EnvironmentProviders في سياق خاطئ - استخدام `provideHttpClient()` في الـ providers الخاصة بالـ component |

## الخطوات التالية {#next-steps}

عندما تواجه أخطاء الـ dependency injection، تذكّر أن:

1. تقرأ رسالة الخطأ ومسار الـ dependencies بعناية
2. تتحقق من الإعداد الأساسي (الـ decorators و`providedIn` والاستيرادات)
3. تفحص سياق الحقن والتوقيت
4. تستخدم DevTools والتسجيل للتقصي
5. تبسّط المشكلة وتعزلها

لفهم أعمق لموضوعات محددة في الـ dependency injection، اطّلع على:

- [فهم الـ dependency injection](guide/di) - مفاهيم الـ dependency injection وأنماطه الأساسية
- [الـ dependency injection الهرمي](guide/di/hierarchical-dependency-injection) - كيف يعمل التسلسل الهرمي للـ injectors
- [الاختبار مع الـ dependency injection](guide/testing) - استخدام TestBed وعمل mock للـ dependencies
