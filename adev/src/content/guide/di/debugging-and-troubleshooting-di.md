# تصحيح أخطاء حقن التبعيات واستكشاف أخطائه وإصلاحها

تنشأ مشكلات حقن التبعيات (DI) عادةً من أخطاء في الإعداد، أو مشكلات في النطاق، أو أنماط استخدام غير صحيحة. يساعدك هذا الدليل على تحديد مشكلات حقن التبعيات الشائعة التي يواجهها المطورون وحلّها.

## المزالق الشائعة وحلولها {#common-pitfalls-and-solutions}

### الخدمات غير متاحة حيث تتوقع {#services-not-available-where-expected}

من أكثر مشكلات حقن التبعيات شيوعًا أن تحاول حقن خدمة (service)، لكن Angular لا يستطيع العثور عليها في الحاقن (injector) الحالي أو في أي حاقن أب. يحدث هذا عادةً عندما تُوفَّر الخدمة في نطاق خاطئ أو لا تُوفَّر على الإطلاق.

#### عدم تطابق نطاق المزوّد {#provider-scope-mismatch}

عندما توفّر خدمة في مصفوفة `providers` الخاصة بمكوّن (component)، ينشئ Angular نسخة (instance) في حاقن ذلك المكوّن. هذه النسخة متاحة لذلك المكوّن وأبنائه فقط. لا تستطيع المكوّنات الآباء والمكوّنات الشقيقة الوصول إليها لأنها تستخدم حاقنات مختلفة.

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

يبحث Angular صعودًا في التسلسل الهرمي فقط، ولا يبحث نزولًا أبدًا. لا تستطيع المكوّنات الآباء الوصول إلى الخدمات الموفَّرة في المكوّنات الأبناء.

**الحل:** وفّر الخدمة في مستوى أعلى (التطبيق أو المكوّن الأب).

```ts {prefer}
import {Service} from '@angular/core';

@Service()
export class DataStore {
  // Available everywhere
}
```

TIP: يجعل `@Service` الخدمات متاحة في كل مكان، ويمكّن إزالة الشيفرة غير المستخدمة (tree shaking). إذا لم ترغب في جعل نطاقها التطبيق كله، فحدّد `autoProvided: false`.

#### الخدمات والمسارات ذات التحميل الكسول {#services-and-lazy-loaded-routes}

عندما توفّر خدمة في مصفوفة `providers` لمسار (route) يُحمَّل تحميلًا كسولًا (lazy loading)، ينشئ Angular حاقنًا ابنًا لذلك المسار. لا يصبح هذا الحاقن وخدماته متاحين إلا بعد تحميل المسار. لا تستطيع المكوّنات في الأجزاء المحمَّلة مباشرةً من تطبيقك الوصول إلى هذه الخدمات، لأنها تستخدم حاقنات مختلفة موجودة قبل إنشاء الحاقن المحمَّل كسولًا.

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

تنشئ المسارات ذات التحميل الكسول حاقنات أبناء لا تتاح إلا بعد تحميل المسار.

NOTE: افتراضيًا، تبقى حاقنات المسارات وخدماتها قائمة حتى بعد الانتقال بعيدًا عن المسار. ولا تُدمَّر إلا عند إغلاق التطبيق. للتنظيف التلقائي لحاقنات المسارات غير المستخدمة، راجع [تخصيص سلوك المسارات](guide/routing/customizing-route-behavior#automatic-cleanup-of-unused-route-injectors).

**الحل:** استخدم `@Service` للخدمات التي يجب مشاركتها عبر حدود التحميل الكسول.

```ts {prefer, header: 'Provide at root for shared services'}
import {Service} from '@angular/core';

@Service()
export class FeatureClient {
  // Available everywhere, including before lazy load
}
```

إذا كان يجب تحميل الخدمة تحميلًا كسولًا مع بقائها متاحة للمكوّنات المحمَّلة مباشرةً، فاحقنها حيث تلزم فقط واستخدم الحقن الاختياري للتعامل مع توفرها.

### نسخ متعددة بدلًا من نسخة وحيدة {#multiple-instances-instead-of-singletons}

تتوقع نسخة وحيدة (singleton) مشتركة، لكنك تحصل على نسخ منفصلة في مكوّنات مختلفة.

#### التوفير في المكوّن بدلًا من الجذر {#providing-in-component-instead-of-root}

عندما تضيف خدمة إلى مصفوفة `providers` الخاصة بمكوّن، ينشئ Angular نسخة جديدة من تلك الخدمة لكل نسخة من المكوّن. يحصل كل مكوّن على نسخته الخاصة من الخدمة، ما يعني أن التغييرات في مكوّن لا تؤثر في نسخة الخدمة في المكوّنات الأخرى. وكثيرًا ما يكون هذا غير متوقع عندما تريد حالة (state) مشتركة عبر تطبيقك.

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

يحصل كل مكوّن على نسخته الخاصة من `UserClient`. التغييرات في مكوّن لا تؤثر في الآخر.

**الحل:** استخدم `@Service` للنسخ الوحيدة.

```ts {prefer, header: 'Root-level singleton'}
import {Service} from '@angular/core';

@Service()
export class UserClient {
  // Single instance shared across all components
}
```

#### عندما تكون النسخ المتعددة مقصودة {#when-multiple-instances-are-intentional}

أحيانًا تريد نسخًا منفصلة لكل مكوّن من أجل حالة خاصة بالمكوّن.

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
- التخزين المؤقت الخاص بالمكوّن
- البيانات المؤقتة التي لا ينبغي مشاركتها

### استخدام inject() بشكل غير صحيح {#incorrect-inject-usage}

لا تعمل الدالة `inject()` إلا في سياقات محددة أثناء بناء الصنف وتنفيذ دوال المصنع.

#### استخدام inject() في خطّافات دورة الحياة {#using-inject-in-lifecycle-hooks}

عندما تستدعي الدالة `inject()` داخل خطّافات دورة الحياة (lifecycle hooks) مثل `ngOnInit()` أو `ngAfterViewInit()` أو `ngOnDestroy()`، يرمي Angular خطأ لأن هذه الدوال تعمل خارج سياق الحقن. سياق الحقن متاح فقط أثناء التنفيذ المتزامن لبناء الصنف، وهو يحدث قبل استدعاء خطّافات دورة الحياة.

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

**الحل:** التقط التبعيات (dependencies) واشتق القيم في مُهيِّئات الحقول.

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

عندما تحتاج إلى جلب الخدمات خارج سياق الحقن، استخدم `Injector` الملتقَط مباشرةً عبر `injector.get()`:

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

#### استخدام runInInjectionContext لدوال رد النداء {#using-runininjectioncontext-for-callbacks}

استخدم `runInInjectionContext()` عندما تحتاج إلى أن تتيح لـ**شيفرة أخرى** استدعاء `inject()`. يفيد هذا عند قبول دوال رد نداء (callback) قد تستخدم حقن التبعيات:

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

تنشئ الدالة `runInInjectionContext()` سياق حقن مؤقتًا، ما يتيح للشيفرة داخل دالة رد النداء استدعاء `inject()`.

IMPORTANT: التقط التبعيات دائمًا على مستوى الصنف متى أمكن. استخدم `injector.get()` للجلب المؤجل البسيط، و`runInInjectionContext()` فقط عندما تحتاج شيفرة خارجية إلى استدعاء `inject()`.

TIP: استخدم `assertInInjectionContext()` للتأكد من أن شيفرتك تعمل في سياق حقن صالح. يفيد هذا عند إنشاء دوال قابلة لإعادة الاستخدام تستدعي `inject()`. راجع [التحقق من السياق](guide/di/dependency-injection-context#asserts-the-context) للتفاصيل.

### الالتباس بين providers و viewProviders {#providers-vs-viewproviders-confusion}

يؤثر الفرق بين `providers` و`viewProviders` في سيناريوهات إسقاط المحتوى.

#### فهم الفرق {#understanding-the-difference}

**providers:** متاحة لقالب (template) المكوّن ولأي محتوى يُسقَط داخل المكوّن (ng-content).

**viewProviders:** متاحة لقالب المكوّن فقط، وليست متاحة للمحتوى المُسقَط.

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

**عند الإسقاط داخل `app-parent`:** يستطيع المكوّن الابن حقن `ThemeStore` لأن `providers` تجعلها متاحة للمحتوى المُسقَط.

**عند الإسقاط داخل `app-parent-view`:** لا يستطيع المكوّن الابن حقن `ThemeStore` لأن `viewProviders` تقصرها على قالب الأب فقط.

#### الاختيار بين providers و viewProviders {#choosing-between-providers-and-viewproviders}

استخدم `providers` عندما:

- ينبغي أن تكون الخدمة متاحة للمحتوى المُسقَط
- تريد أن يصل أبناء المحتوى إلى الخدمة
- توفّر خدمات عامة الغرض

استخدم `viewProviders` عندما:

- ينبغي أن تكون الخدمة متاحة لقالب مكوّنك فقط
- تريد إخفاء تفاصيل التنفيذ عن المحتوى المُسقَط
- توفّر خدمات داخلية لا ينبغي أن تتسرب إلى الخارج

**التوصية الافتراضية:** استخدم `providers` ما لم يكن لديك سبب محدد لتقييد الوصول باستخدام `viewProviders`.

### مشكلات InjectionToken {#injectiontoken-issues}

عند استخدام `InjectionToken` للتبعيات التي ليست أصنافًا، كثيرًا ما يواجه المطورون مشكلات تتعلق بهوية الرمز، وأمان الأنواع، وإعداد المزوّد (provider). تنشأ هذه المشكلات عادةً من طريقة تعامل JavaScript مع هوية الكائنات وطريقة استنتاج TypeScript للأنواع.

#### الالتباس في هوية الرمز {#token-identity-confusion}

عندما تنشئ نسخة جديدة من `InjectionToken`، تنشئ JavaScript كائنًا فريدًا في الذاكرة. وحتى لو أنشأت `InjectionToken` آخر بنص الوصف نفسه تمامًا، فهو كائن مختلف كليًا. يستخدم Angular هوية كائن الرمز (لا وصفه) لمطابقة المزوّدات مع نقاط الحقن، ولذلك لا تستطيع الرموز ذات الوصف نفسه والهويات المختلفة الوصول إلى قيم بعضها.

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

مع أن الرمزين لهما الوصف `'app config'`، فإنهما كائنان مختلفان. يقارن Angular الرموز بالمرجع، لا بالوصف.

**الحل:** استورد نسخة الرمز نفسها.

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

TIP: صدّر الرموز دائمًا من ملف مشترك واستوردها في كل مكان تلزم فيه. لا تنشئ أبدًا نسخًا متعددة من `InjectionToken` بالوصف نفسه.

#### محاولة حقن الواجهات {#trying-to-inject-interfaces}

عندما تعرّف واجهة (interface) في TypeScript، فإنها لا توجد إلا أثناء الترجمة البرمجية (compile) من أجل فحص الأنواع. تمحو TypeScript جميع تعريفات الواجهات عند ترجمتها إلى JavaScript، لذلك لا يوجد في وقت التشغيل كائن يستخدمه Angular رمزًا للحقن. إذا حاولت حقن نوع واجهة، فلن يكون لدى Angular ما يطابقه مع إعداد المزوّد.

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

يوجد `InjectionToken` في وقت التشغيل ويمكن استخدامه للحقن، بينما توفر الواجهة `UserConfig` أمان الأنواع أثناء التطوير.

### التبعيات الدائرية {#circular-dependencies}

تحدث التبعيات الدائرية عندما تحقن الخدمات بعضها بعضًا، فتتكوّن حلقة لا يستطيع Angular تحليلها. للاطلاع على شروحات مفصلة وأمثلة شيفرة، راجع [NG0200: التبعية الدائرية](errors/NG0200).

**استراتيجيات الحل** (بترتيب الأفضلية):

1. **إعادة الهيكلة** - استخرج المنطق المشترك إلى خدمة ثالثة، فتنكسر الحلقة
2. **استخدام الأحداث** - استخدم التواصل القائم على الأحداث (مثل `Subject`) بدلًا من التبعيات المباشرة
3. **الحقن الكسول** - استخدم `Injector.get()` لتأجيل إحدى التبعيات (الملاذ الأخير)

NOTE: لا تستخدم `forwardRef()` للتبعيات الدائرية بين الخدمات، فهي لا تعالج إلا الاستيرادات الدائرية في إعدادات المكوّنات المستقلة (standalone).

## تصحيح أخطاء تحليل التبعيات {#debugging-dependency-resolution}

### فهم عملية التحليل {#understanding-the-resolution-process}

يحلّل Angular التبعيات بالصعود في التسلسل الهرمي للحاقنات. عندما يحدث `NullInjectorError`، يساعدك فهم ترتيب البحث هذا على تحديد المكان الذي تضيف فيه المزوّد المفقود.

يبحث Angular بهذا الترتيب:

1. **حاقن العنصر** - المكوّن أو الموجّه الحالي
2. **حاقنات العناصر الآباء** - صعودًا في شجرة DOM عبر المكوّنات الآباء
3. **حاقن البيئة** - حاقن المسار أو التطبيق
4. **NullInjector** - يرمي `NullInjectorError` إذا لم يُعثر على شيء

عندما ترى `NullInjectorError`، فإن الخدمة غير موفَّرة في أي مستوى يستطيع المكوّن الوصول إليه. تحقق من أن:

- الخدمة مزيّنة بـ `@Service()` أو
- الخدمة مزيّنة بـ `@Injectable({providedIn: 'root'})`، أو
- الخدمة ضمن مصفوفة `providers` يستطيع المكوّن الوصول إليها

يمكنك تعديل سلوك البحث هذا بمعدِّلات التحليل مثل `self` و`skipSelf` و`host` و`optional`. للتغطية الكاملة لقواعد التحليل ومعدِّلاته، راجع [دليل الحاقنات الهرمية](guide/di/hierarchical-dependency-injection).

### استخدام Angular DevTools {#using-angular-devtools}

تتضمن Angular DevTools مفتشًا لشجرة الحاقنات يعرض التسلسل الهرمي الكامل للحاقنات ويبيّن المزوّدات المتاحة في كل مستوى. للتثبيت والاستخدام العام، راجع [توثيق الحاقنات في Angular DevTools](tools/devtools/injectors).

عند تصحيح مشكلات حقن التبعيات، استخدم DevTools للإجابة عن هذه الأسئلة:

- **هل الخدمة موفَّرة؟** حدد المكوّن الذي يفشل في الحقن وتحقق من ظهور الخدمة في قسم Injector.
- **في أي مستوى؟** اصعد في شجرة المكوّنات لتجد المكان الذي تُوفَّر فيه الخدمة فعلًا (مستوى المكوّن أو المسار أو التطبيق).
- **نسخ متعددة؟** إذا ظهرت خدمة ذات نسخة وحيدة في حاقنات عدة مكوّنات، فالأرجح أنها موفَّرة في مصفوفات `providers` الخاصة بالمكوّنات بدلًا من استخدام `@Service` أو `providedIn: 'root'`.

إذا لم تظهر الخدمة في أي حاقن إطلاقًا، فتأكد من أن عليها المزخرِف (decorator) `@Service` أو أنها مدرجة في مصفوفة `providers`.

### تسجيل الحقن وتتبعه {#logging-and-tracing-injection}

عندما لا تكفي DevTools، استخدم التسجيل لتتبع سلوك الحقن.

#### تسجيل إنشاء الخدمة {#logging-service-creation}

أضف رسائل في وحدة التحكم داخل الدوال البانية (constructors) للخدمات لترى متى تُنشأ الخدمات.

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

عند إنشاء الخدمة، سترى رسالة السجل وتتبع المكدّس الذي يبيّن أين حدث الحقن.

**ما الذي تبحث عنه:**

- كم مرة تُستدعى الدالة البانية؟ (ينبغي أن تكون مرة واحدة للنسخ الوحيدة)
- أين تُحقن في الشيفرة؟ (تحقق من تتبع المكدّس)
- هل تُنشأ في الوقت المتوقع؟ (عند بدء التطبيق أم كسولًا)

#### التحقق من توفر الخدمة {#checking-service-availability}

استخدم الحقن الاختياري مع التسجيل لتحديد ما إذا كانت الخدمة متاحة.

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

يساعدك هذا النمط على التأكد من توفر الخدمة دون أن يتعطل التطبيق.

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

يبيّن لك هذا النسخ المتاحة في مستويات الحاقنات المختلفة.

### سير عمل تصحيح الأخطاء {#debugging-workflow}

عندما يفشل حقن التبعيات، اتبع هذا النهج المنظم:

**الخطوة 1: اقرأ رسالة الخطأ**

- حدد رمز الخطأ (NG0200 أو NG0203 وغيرهما)
- اقرأ مسار التبعيات
- لاحظ الرمز الذي فشل

**الخطوة 2: تحقق من الأساسيات**

- هل الخدمة مزيّنة بـ `@Service` أو `@Injectable()`؟
- إذا كنت تستخدم `@Injectable`، فهل `providedIn` مضبوطة بشكل صحيح؟
- هل الاستيرادات صحيحة؟
- هل الملف مشمول في الترجمة البرمجية؟

**الخطوة 3: تحقق من سياق الحقن**

- هل تُستدعى `inject()` في سياق صالح؟
- تحقق من المشكلات غير المتزامنة (await و setTimeout والوعود)
- تأكد من التوقيت (ليس بعد التدمير)

**الخطوة 4: استخدم أدوات تصحيح الأخطاء**

- افتح Angular DevTools
- تحقق من التسلسل الهرمي للحاقنات
- أضف رسائل في وحدة التحكم داخل الدوال البانية
- استخدم الحقن الاختياري لاختبار التوفر

**الخطوة 5: بسّط واعزل**

- أزل التبعيات واحدة تلو الأخرى
- اختبر في مكوّن مصغّر
- تحقق من كل مستوى حاقن على حدة
- أنشئ حالة لإعادة إنتاج المشكلة

## مرجع أخطاء حقن التبعيات {#di-error-reference}

يقدم هذا القسم معلومات مفصلة عن رموز محددة لأخطاء حقن التبعيات في Angular قد تصادفها. استخدمه مرجعًا عندما ترى هذه الأخطاء في وحدة التحكم.

### NullInjectorError: No provider for [Service]

**رمز الخطأ:** [NG0201](errors/NG0201)

يحدث هذا الخطأ عندما لا يستطيع Angular العثور على مزوّد لرمز في التسلسل الهرمي للحاقنات. تتضمن رسالة الخطأ مسار تبعيات يبيّن أين جرت محاولة الحقن.

```
NG0201: No provider found for `UserClient`. Path: AuthClient -> UserClient.
```

يبيّن مسار التبعيات أن `AuthClient` حاول حقن `UserClient`، لكن لم يُعثر على مزوّد.

#### غياب المزخرِف `@Service ` أو `@Injectable` {#missing-the-service--or-injectable-decorator}

السبب الأكثر شيوعًا هو نسيان المزخرِف `@Service` أو `@Injectable()` على صنف الخدمة.

```ts {avoid, header: 'Missing decorator'}
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

يشترط Angular المزخرِف `@Service()` لتوليد البيانات الوصفية اللازمة لحقن التبعيات.

```ts {prefer, header: 'Include @Service'}
import {Service} from '@angular/core';

@Service()
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

NOTE: يمكن للأصناف التي لا تأخذ دوالها البانية أي معاملات أن تعمل دون `@Service()`، لكن هذا غير مستحسن. أضف المزخرِف دائمًا حفاظًا على الاتساق ولتجنب المشكلات عند إضافة تبعيات لاحقًا.

#### غياب إعداد providedIn {#missing-providedin-configuration}

قد تحمل الخدمة `@Injectable()` دون أن تحدد أين ينبغي توفيرها.

```ts {avoid, header: 'No providedIn specified'}
import {Injectable} from '@angular/core';

@Injectable()
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

استخدم المزخرِف `@Service` لجعل الخدمة متاحة في تطبيقك كله.

```ts {prefer, header: 'Specify providedIn'}
import {Service} from '@angular/core';

@Service()
export class UserClient {
  getUser() {
    return {name: 'Alice'};
  }
}
```

يجعل المزخرِف `@Service` الخدمة متاحة على مستوى التطبيق، ويمكّن إزالة الشيفرة غير المستخدمة (تُزال الخدمة من الحزمة إذا لم تُحقن أبدًا).

#### مكوّن مستقل تنقصه الاستيرادات {#standalone-component-missing-imports}

في Angular v20+ مع المكوّنات المستقلة، يجب أن تستورد التبعيات أو توفّرها صراحةً في كل مكوّن.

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

تأكد من أن الخدمة تستخدم `@Service` أو أضفها إلى مصفوفة `providers` الخاصة بالمكوّن.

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

#### تصحيح الأخطاء بمسار التبعيات {#debugging-with-the-dependency-path}

يبيّن مسار التبعيات في رسالة الخطأ سلسلة عمليات الحقن التي أدت إلى الفشل.

```
NG0201: No provider found for `LoggerStore`. Path: DataStore -> ApiClient -> LoggerStore.
```

يخبرك هذا المسار بما يلي:

1. `DataStore` حقن `ApiClient`
2. `ApiClient` حاول حقن `LoggerStore`
3. لم يُعثر على مزوّد لـ `LoggerStore`

ابدأ تحقيقك من نهاية السلسلة (`LoggerStore`) وتأكد من أن إعداده صحيح.

#### التحقق من توفر المزوّد بالحقن الاختياري {#checking-provider-availability-with-optional-injection}

استخدم الحقن الاختياري للتحقق من وجود مزوّد دون رمي خطأ.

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

يُرجع الحقن الاختياري `null` إذا لم يُعثر على مزوّد، ما يتيح لك التعامل مع الغياب بسلاسة.

### NG0203: inject() must be called from an injection context

**رمز الخطأ:** NG0203

يحدث هذا الخطأ عندما تستدعي `inject()` خارج سياق حقن صالح. يشترط Angular استدعاء `inject()` بشكل متزامن أثناء بناء الصنف أو تنفيذ دالة المصنع.

```
NG0203: The `UserClient` token injection failed. `inject()` function must
be called from an injection context such as a constructor, a factory
function, a field initializer, or a function used with
`runInInjectionContext`.
```

#### سياقات الحقن الصالحة {#valid-injection-contexts}

يسمح Angular باستخدام `inject()` في هذه المواضع:

1. **مُهيِّئات حقول الصنف**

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

2. **الدالة البانية للصنف**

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

3. **دوال المصنع الخاصة بالمزوّدات**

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

تشمل سياقات الحقن الأخرى التي تعمل فيها `inject()` أيضًا:

- [provideAppInitializer](api/core/provideAppInitializer)
- [provideEnvironmentInitializer](api/core/provideEnvironmentInitializer)
- [حرّاس المسارات](guide/routing/route-guards) الوظيفية
- [محلِّلات البيانات](guide/routing/data-resolvers) الوظيفية
- [موارد](guide/routing/data-fetching-with-resources) المسارات

#### متى يحدث هذا الخطأ {#when-this-error-occurs}

يحدث هذا الخطأ عند:

- استدعاء `inject()` في خطّافات دورة الحياة (`ngOnInit` و`ngAfterViewInit` وغيرها)
- استدعاء `inject()` بعد `await` في الدوال غير المتزامنة
- استدعاء `inject()` في دوال رد النداء (`setTimeout` و`Promise.then()` وغيرها)
- استدعاء `inject()` خارج مرحلة بناء الصنف

راجع قسم «استخدام inject() بشكل غير صحيح» للاطلاع على أمثلة وحلول مفصلة.

#### الحلول والبدائل {#solutions-and-workarounds}

**الحل 1:** التقط التبعيات في مُهيِّئات الحقول (الأكثر شيوعًا)

```ts
private userService = inject(UserClient) // Capture at class level
```

**الحل 2:** استخدم `runInInjectionContext()` لدوال رد النداء

```ts
private injector = inject(Injector)

someCallback() {
  runInInjectionContext(this.injector, () => {
    const service = inject(MyClient)
  })
}
```

**الحل 3:** مرّر التبعيات بوصفها معاملات بدلًا من حقنها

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

يحدث هذا الخطأ عندما تعتمد خدمتان أو أكثر على بعضها، فتتكوّن تبعية دائرية لا يستطيع Angular تحليلها.

```
NG0200: Circular dependency detected for `AuthClient`. Path: AuthClient -> UserClient -> AuthClient.
```

يبيّن مسار التبعيات الحلقة: يعتمد `AuthClient` على `UserClient`، الذي يعتمد بدوره على `AuthClient`.

#### فهم الخطأ {#understanding-the-error}

ينشئ Angular نسخ الخدمات باستدعاء دوالها البانية وحقن تبعياتها. عندما تعتمد الخدمات على بعضها بشكل دائري، لا يستطيع Angular تحديد أيها ينشئ أولًا.

#### الأسباب الشائعة {#common-causes}

- تبعية دائرية مباشرة (الخدمة A ← الخدمة B ← الخدمة A)
- تبعية دائرية غير مباشرة (الخدمة A ← الخدمة B ← الخدمة C ← الخدمة A)
- حلقات استيراد في ملفات الوحدات تتضمن أيضًا تبعيات بين الخدمات

#### استراتيجيات الحل {#resolution-strategies}

راجع قسم «التبعيات الدائرية» للاطلاع على أمثلة وحلول مفصلة:

1. **إعادة الهيكلة** - استخرج المنطق المشترك إلى خدمة ثالثة (مستحسن)
2. **استخدام الأحداث** - استخدم التواصل القائم على الأحداث بدلًا من التبعيات المباشرة
3. **الحقن الكسول** - استخدم `Injector.get()` لتأجيل إحدى التبعيات (الملاذ الأخير)

لا تستخدم `forwardRef()` للتبعيات الدائرية بين الخدمات. فهي لا تعالج إلا الاستيرادات الدائرية في إعدادات المكوّنات.

### رموز أخطاء حقن التبعيات الأخرى {#other-di-error-codes}

للاطلاع على شروحات وحلول مفصلة لهذه الأخطاء، راجع [مرجع أخطاء Angular](errors):

| رمز الخطأ               | الوصف                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| [NG0204](errors/NG0204) | تعذّر تحليل جميع المعاملات - المزخرِف `@Injectable()` مفقود                                   |
| [NG0205](errors/NG0205) | الحاقن مدمَّر بالفعل - الوصول إلى الخدمات بعد تدمير المكوّن                                |
| [NG0207](errors/NG0207) | EnvironmentProviders في سياق خاطئ - استخدام `provideHttpClient()` في مزوّدات المكوّن        |

## الخطوات التالية {#next-steps}

عندما تواجه أخطاء حقن التبعيات، تذكّر أن:

1. تقرأ رسالة الخطأ ومسار التبعيات بعناية
2. تتحقق من الإعداد الأساسي (المزخرِفات و`providedIn` والاستيرادات)
3. تفحص سياق الحقن والتوقيت
4. تستخدم DevTools والتسجيل للتقصي
5. تبسّط المشكلة وتعزلها

لفهم أعمق لموضوعات محددة في حقن التبعيات، اطّلع على:

- [فهم حقن التبعيات](guide/di) - مفاهيم حقن التبعيات وأنماطه الأساسية
- [حقن التبعيات الهرمي](guide/di/hierarchical-dependency-injection) - كيف يعمل التسلسل الهرمي للحاقنات
- [الاختبار مع حقن التبعيات](guide/testing) - استخدام TestBed ومحاكاة التبعيات
