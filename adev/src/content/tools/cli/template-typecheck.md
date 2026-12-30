# فحص أنواع الـ templates

## نظرة عامة على فحص أنواع الـ templates {#overview-of-template-type-checking}

كما يكتشف TypeScript أخطاء الأنواع في شيفرتك، يفحص Angular التعبيرات (expression) والـ bindings داخل الـ templates في تطبيقك، ويمكنه الإبلاغ عن أي أخطاء أنواع يعثر عليها.
يفحص Angular الـ templates افتراضيًا في الـ strict mode.
وإذا لزم الأمر، يمكنك تعطيله مؤقتًا بضبط الخيار `strictTemplates` في [خيارات مصرِّف Angular (compiler)](reference/configs/angular-compiler-options) على `false`، فيرجع إلى وضع أساسي أقل شمولًا.

### الوضع الأساسي {#basic-mode}

في وضع فحص الأنواع الأساسي، مع ضبط الخيار `strictTemplates` على `false`، يتحقق Angular من تعبيرات (expression) المستوى الأعلى في الـ template فقط.

إذا كتبت `<map [city]="user.address.city">`، فإن المصرِّف (compiler) يتحقق مما يلي:

- أن `user` خاصية (property) في الصنف (class) الخاص بالـ component
- أن `user` كائن (object) يملك خاصية address
- أن `user.address` كائن يملك خاصية city

ولا يتحقق المصرِّف من أن قيمة `user.address.city` قابلة للإسناد إلى الـ input city في الـ component `<map>`.

وللمصرِّف أيضًا بعض القيود الكبيرة في هذا الوضع:

- والأهم أنه لا يفحص الـ embedded views، مثل `@if` و`@for` و`*ngIf` و`*ngFor` أو غيرها من الـ embedded views `<ng-template>`.
- ولا يستنتج أنواع `#refs`، ولا نتائج الـ pipes، ولا نوع `$event` في الـ event bindings.

وفي كثير من الحالات ينتهي الأمر بأن يكون نوع هذه الأشياء `any`، مما قد يؤدي إلى عدم فحص الأجزاء اللاحقة من التعبير.

### الـ strict mode {#strict-mode}

الـ strict mode هو الافتراضي، ويُفعَّل عندما يكون الخيار `strictTemplates` بقيمة `true` أو غير مضبوط.

في الـ strict mode، يقوم Angular بما يلي:

- يفحص الـ embedded views \(مثل تلك الموجودة داخل `@if` أو `@for` أو `*ngIf` أو `*ngFor`\)
- يستنتج نوع الإرجاع الصحيح للـ pipes
- يستنتج النوع الصحيح للمراجع المحلية إلى الـ directives والـ pipes
- يتحقق من أن الـ bindings الخاصة بالـ components/directives قابلة للإسناد إلى `input()` الخاصة بها
- يلتزم بخيار `strictNullChecks` في TypeScript عند التحقق (validation) من الـ input bindings
- يستنتج النوع الصحيح للـ components/directives، بما في ذلك الـ generics
- يستنتج أنواع سياق الـ template حيثما أُعدّت \(مما يتيح مثلًا فحصًا صحيحًا لأنواع `NgFor`\)
- يستنتج النوع الصحيح لـ `$event` في الـ event bindings لأحداث (event) الـ components/directives وأحداث DOM وأحداث الرسوم المتحركة
- يستنتج النوع الصحيح للمراجع المحلية إلى عناصر DOM اعتمادًا على اسم الوسم \(مثلًا، النوع الذي كانت ستُرجعه `document.createElement` لذلك الوسم\)

## فحص `*ngFor` {#checking-of-ngfor}

يتعامل وضعا فحص الأنواع مع الـ embedded views بشكل مختلف.
تأمل المثال التالي.

```ts {header:"User interface"}
interface User {
  name: string;
  address: {
    city: string;
    state: string;
  };
}
```

```html
<div *ngFor="let user of users">
  <h2>{{config.title}}</h2>
  <span>City: {{user.address.city}}</span>
</div>
```

العنصران `<h2>` و`<span>` موجودان في الـ embedded view الخاص بـ `*ngFor`.
في الوضع الأساسي، لا يفحص Angular أيًّا منهما.
أما في الـ strict mode، فيعرف Angular أن `user` في `<span>` من النوع `User`، وأن `address` كائن (object) يملك خاصية `city` من النوع `string`.

## استكشاف أخطاء الـ templates وإصلاحها {#troubleshooting-template-errors}

في الـ strict mode، قد تواجه أخطاء في الـ templates لم تظهر في الوضع الأساسي.
وغالبًا ما تمثل هذه الأخطاء حالات حقيقية من عدم تطابق الأنواع في الـ templates لم تلتقطها الأدوات السابقة.
وإن كان الأمر كذلك، فينبغي أن توضّح رسالة الخطأ موضع المشكلة في الـ template.

وقد تحدث أيضًا إنذارات خاطئة عندما تكون تعريفات أنواع مكتبة Angular ناقصة أو غير صحيحة، أو عندما لا تتوافق تعريفات الأنواع تمامًا مع التوقعات كما في الحالات التالية.

- عندما تكون تعريفات أنواع المكتبة خاطئة أو ناقصة \(مثلًا، غياب `null | undefined` إذا لم تُكتب المكتبة مع مراعاة `strictNullChecks`\)
- عندما تكون أنواع الـ inputs في المكتبة ضيقة أكثر من اللازم، ولم تُضف المكتبة الـ metadata المناسبة ليتمكن Angular من اكتشاف ذلك.
  يحدث هذا عادةً مع الـ input disabled أو الـ inputs المنطقية الشائعة الأخرى المستخدمة على هيئة سمات (attribute)، مثل `<input disabled>`.

- عند استخدام `$event.target` في أحداث (event) DOM \(بسبب احتمال انتشار الأحداث صعودًا (event bubbling)، لا يملك `$event.target` في تعريفات أنواع DOM النوع الذي قد تتوقعه\)

في حال وجود إنذار خاطئ كهذا، تتوفر بعض الخيارات:

- استخدم دالة تحويل النوع `$any()` في سياقات معيّنة لاستثناء جزء من التعبير (expression) من فحص الأنواع
- عطّل الفحوصات الصارمة بالكامل بضبط `strictTemplates: false` في ملف إعدادات TypeScript الخاص بالتطبيق، `tsconfig.json`
- عطّل عمليات فحص أنواع معيّنة كلًّا على حدة، مع الإبقاء على الصرامة في الجوانب الأخرى، بضبط _خيار صرامة_ على `false`
- إذا أردت استخدام `strictTemplates` و`strictNullChecks` معًا، فعطّل فحص null الصارم للـ input bindings تحديدًا باستخدام `strictNullInputTypes`

يُضبط كل خيار من الخيارات التالية على قيمة `strictTemplates` \(أي `true` عندما يكون `strictTemplates` بقيمة `true`، والعكس بالعكس\):

| خيار الصرامة                | التأثير                                                                                                                                                                                                                                  |
| :-------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `strictInputTypes`          | هل تُفحص قابلية إسناد تعبير الـ binding إلى الحقل `@Input()`. ويؤثر أيضًا في استنتاج أنواع الـ generics للـ directives.                                                                                                                                  |
| `strictNullInputTypes`      | هل يُلتزم بـ `strictNullChecks` عند فحص الـ bindings الخاصة بـ `@Input()` \(وفقًا لـ `strictInputTypes`\). قد يكون تعطيل هذا الخيار مفيدًا عند استخدام مكتبة لم تُبنَ مع مراعاة `strictNullChecks`.                                                             |
| `strictAttributeTypes`      | هل تُفحص الـ bindings الخاصة بـ `@Input()` المنجزة باستخدام سمات نصية. مثلًا، `<input matInput disabled="true">` \(ضبط الخاصية `disabled` على السلسلة النصية `'true'`\) مقابل `<input matInput [disabled]="true">` \(ضبط الخاصية `disabled` على القيمة المنطقية `true`\). |
| `strictSafeNavigationTypes` | هل يُستنتج نوع إرجاع عمليات التنقل الآمن \(مثلًا، سيُستنتج `user?.name` استنتاجًا صحيحًا بناءً على نوع `user`\). إذا عُطّل، يكون نوع `user?.name` هو `any`.                                                                                 |
| `strictDomLocalRefTypes`    | هل تملك المراجع المحلية إلى عناصر DOM النوع الصحيح. إذا عُطّل، يكون `ref` من النوع `any` في `<input #ref>`.                                                                                                                               |
| `strictOutputEventTypes`    | هل يملك `$event` النوع الصحيح في الـ event bindings المرتبطة بـ `@Output()` الخاص بـ component/directive، أو بأحداث الرسوم المتحركة. إذا عُطّل، يكون النوع `any`.                                                                                                              |
| `strictDomEventTypes`       | هل يملك `$event` النوع الصحيح في الـ event bindings المرتبطة بأحداث DOM. إذا عُطّل، يكون النوع `any`.                                                                                                                                                      |
| `strictContextGenerics`     | هل تُستنتج معاملات (parameter) الأنواع للـ generic components استنتاجًا صحيحًا \(بما في ذلك أي قيود على الـ generics\). إذا عُطّل، تكون أي معاملات أنواع `any`.                                                                                             |
| `strictLiteralTypes`        | هل تُستنتج أنواع الكائنات (object) والمصفوفات (array) الحرفية المعرَّفة في الـ template. إذا عُطّل، يكون نوع هذه القيم الحرفية `any`.                                                                                                                              |

خيارات أخرى (مستقلة عن `strictTemplates`):

| خيار الصرامة                 | التأثير                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :--------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `strictInputAccessModifiers` | هل يُلتزم بمعدِّلات الوصول (access modifiers) مثل `private`/`protected`/`readonly` عند إسناد تعبير الـ binding إلى `@Input()` أو `input()`. إذا عُطّل، تُتجاهل معدِّلات وصول الـ input، ويُفحص النوع فقط. ملاحظة: ينطبق هذا الفحص على الـ inputs فقط، لا الـ outputs.                                                                                                                                                                                                                                                                                                                                   |
| `strictUnclaimedEventNames`  | هل يُبلَّغ عن الـ event bindings التي لا يطابق اسمها أي output لـ directive مطبَّق على العنصر ولا أي حدث DOM أصيل معروف — وهي الأحداث التي تصفها `GlobalEventHandlersEventMap` في TypeScript، مع المقارنة دون اعتبار لحالة الأحرف — وهو ما يدل عادةً على خطأ إملائي في اسم الـ output. لا تُفحص إلا الأسماء المكوّنة من معرّف واحد بصيغة camelCase؛ أما الأسماء المفصولة بشرطات \(مثل `my-event`\)، التي تستخدمها عادةً الأحداث المخصصة التي تعمل العناصر المتفرعة dispatch لها، فمستثناة، وكذلك العناصر التي لا تطابق أي component عند استخدام `CUSTOM_ELEMENTS_SCHEMA`. قيمة هذا الخيار `false` افتراضيًا، حتى مع ضبط `strictTemplates` على `true`. |
| `strictUnknownElements`      | هل يُبلَّغ عن عنصر غير معروف، مثل component غائب عن `imports`، حتى عندما يطابقه attribute directive. إذا عُطّل، يُفترض أن العنصر الذي يطابقه أي directive معروف، فلا يُبلَّغ عن `<app-uploader appTooltip>`. قيمة هذا الخيار `false` افتراضيًا، حتى مع ضبط `strictTemplates` على `true`.                                                                                                                                                                                                                                                                                                  |

إذا استمرت لديك المشكلات بعد استكشاف الأخطاء باستخدام هذه الخيارات، فإن الملاذ الأخير هو الرجوع إلى الوضع الأساسي بتعطيل `strictTemplates`.

قد يكون خطأ فحص الأنواع الذي لا تستطيع حله بأي من الطرق الموصى بها ناتجًا عن خلل في فاحص أنواع الـ templates نفسه.
وإذا ظهرت لك أخطاء تتطلب الرجوع إلى الوضع الأساسي، فمن المرجح أنها خلل من هذا النوع.
وإذا حدث ذلك، [فأبلغ عن مشكلة](https://github.com/angular/angular/issues) حتى يتمكن الفريق من معالجتها.

## الـ inputs وفحص الأنواع {#inputs-and-type-checking}

يتحقق فاحص أنواع الـ templates مما إذا كان نوع تعبير (expression) الـ binding متوافقًا مع نوع الـ input المقابل في الـ directive.
على سبيل المثال، تأمل الـ component التالي:

```angular-ts
export interface User {
  name: string;
}

@Component({
  selector: 'user-detail',
  template: '{{ user().name }}',
})
export class UserDetailComponent {
  user = input.required<User>();
}
```

يستخدم الـ template الخاص بـ `AppComponent` هذا الـ component كما يلي:

```angular-ts
@Component({
  selector: 'app-root',
  template: '<user-detail [user]="selectedUser"></user-detail>',
})
export class AppComponent {
  selectedUser: User | null = null;
}
```

هنا، أثناء فحص أنواع الـ template الخاص بـ `AppComponent`، يقابل الـ binding `[user]="selectedUser"` الـ input `UserDetailComponent.user`.
ولذلك يسند Angular الخاصية `selectedUser` إلى `UserDetailComponent.user`، مما ينتج عنه خطأ إذا كان النوعان غير متوافقين.
يفحص TypeScript عملية الإسناد وفقًا لنظام الأنواع لديه، ملتزمًا بخيارات مثل `strictNullChecks` كما هي معدّة في التطبيق.

تجنّب أخطاء الأنواع وقت التشغيل (runtime) بتزويد فاحص أنواع الـ templates بمتطلبات أنواع أكثر تحديدًا داخل الـ template.
اجعل متطلبات أنواع الـ inputs للـ directives الخاصة بك محددة قدر الإمكان، بتوفير دوال (function) template-guard في تعريف الـ directive.
انظر [تحسين فحص أنواع الـ templates للـ directives المخصصة](/guide/directives/structural-directives#improving-template-type-checking-for-custom-directives) في هذا الدليل.

### فحوصات null الصارمة {#strict-null-checks}

عند تفعيل `strictTemplates` وخيار TypeScript `strictNullChecks`، قد تحدث أخطاء فحص أنواع في حالات معيّنة قد لا يسهل تجنّبها.
مثلًا:

- قيمة قابلة لأن تكون null مربوطة بـ directive من مكتبة لم يُفعَّل فيها `strictNullChecks`.

  في المكتبة المصرَّفة دون `strictNullChecks`، لن تشير ملفات التصريح الخاصة بها إلى ما إذا كان الحقل يقبل `null` أم لا.
  وفي الحالات التي تتعامل فيها المكتبة مع `null` بشكل صحيح، يسبب هذا مشكلة، لأن المصرِّف (compiler) سيفحص قيمة قابلة لأن تكون null مقابل ملفات التصريح التي تُغفل النوع `null`.
  وبذلك يُنتج المصرِّف خطأ فحص أنواع لأنه يلتزم بـ `strictNullChecks`.

- استخدام الـ pipe `async` مع Observable تعرف أنه سيُصدر قيمته بشكل متزامن (synchronous).

  يفترض الـ pipe `async` حاليًا أن الـ Observable الذي يعمل subscribe فيه قد يكون غير متزامن (asynchronous)، ما يعني أنه من الممكن ألا تتوفر قيمة بعد.
  وفي تلك الحالة، يظل عليه أن يُرجع شيئًا — وهو `null`.
  أي أن نوع إرجاع الـ pipe `async` يتضمن `null`، مما قد ينتج عنه أخطاء في الحالات التي يُعرف فيها أن الـ Observable يُصدر قيمة غير قابلة لأن تكون null بشكل متزامن.

هناك حلّان بديلان محتملان للمشكلات السابقة:

- أضف في الـ template الـ operator `!` لتأكيد عدم null (non-null assertion) في نهاية التعبير (expression) القابل لأن يكون null، مثل

```html
<user-detail [user]="user!"></user-detail>
```

في هذا المثال، يتجاهل المصرِّف عدم توافق الأنواع المتعلق بقابلية null، تمامًا كما في شيفرة TypeScript.
وفي حالة الـ pipe `async`، لاحظ أن التعبير يجب أن يُحاط بأقواس، كما في

```html
<user-detail [user]="(user$ | async)!"></user-detail>
```

- عطّل فحوصات null الصارمة في الـ templates الخاصة بـ Angular تمامًا.

  عند تفعيل `strictTemplates`، يظل من الممكن تعطيل جوانب معيّنة من فحص الأنواع.
  يؤدي ضبط الخيار `strictNullInputTypes` على `false` إلى تعطيل فحوصات null الصارمة داخل الـ templates الخاصة بـ Angular.
  وينطبق هذا الخيار على جميع الـ components التي تشكّل جزءًا من التطبيق.

### نصيحة لمؤلفي المكتبات {#advice-for-library-authors}

بوصفك مؤلف مكتبة، يمكنك اتخاذ عدة إجراءات لتقديم تجربة مثلى لمستخدميك.
أولًا، يؤدي تفعيل `strictNullChecks` وإدراج `null` في نوع الـ input، حسب الحاجة، إلى إعلام مستهلكي مكتبتك بما إذا كان بإمكانهم تمرير قيمة قابلة لأن تكون null أم لا.
وبالإضافة إلى ذلك، يمكن توفير تلميحات أنواع خاصة بفاحص أنواع الـ templates.
انظر [تحسين فحص أنواع الـ templates للـ directives المخصصة](/guide/directives/structural-directives#improving-template-type-checking-for-custom-directives)، و[تحويل القيمة في الـ setter الخاص بالـ input](#input-setter-coercion).

## تحويل القيمة في الـ setter الخاص بالـ input {#input-setter-coercion}

قد يكون من المرغوب أحيانًا أن يغيّر الـ input الخاص بـ directive أو component القيمة المربوطة به، ويكون ذلك عادةً في الـ setter الخاص بالـ input.
على سبيل المثال، تأمل الـ component التالي الخاص بزر مخصص:

```angular-ts
@Component({
  selector: 'submit-button',
  template: `
    <div class="wrapper">
      <button [disabled]="disabled">Submit</button>
    </div>
  `,
})
class SubmitButton {
  private _disabled = false;

  @Input()
  get disabled(): boolean {
    return this._disabled;
  }

  set disabled(value: boolean) {
    this._disabled = value;
  }
}
```

هنا، يُمرَّر الـ input `disabled` الخاص بالـ component إلى `<button>` في الـ template.
ويعمل كل هذا كما هو متوقع، ما دامت القيمة المربوطة بالـ input من النوع `boolean`.
لكن افترض أن أحد المستهلكين استخدم هذا الـ input في الـ template على هيئة سمة (attribute):

```html
<submit-button disabled></submit-button>
```

وتأثير ذلك مطابق لتأثير الـ binding التالي:

```html
<submit-button [disabled]="''"></submit-button>
```

وقت التشغيل (runtime)، سيُضبط الـ input على السلسلة النصية الفارغة، وهي ليست قيمة `boolean`.
وغالبًا ما "تحوّل" مكتبات الـ components في Angular التي تتعامل مع هذه المشكلة القيمة إلى النوع الصحيح في الـ setter:

```ts

set disabled(value: boolean) {
  this._disabled = (value === '') || value;
}

```

سيكون من المثالي تغيير نوع `value` هنا من `boolean` إلى `boolean|''`، ليطابق مجموعة القيم التي يقبلها الـ setter فعليًا.
تتطلب إصدارات TypeScript السابقة للإصدار 4.3 أن يكون لكل من الـ getter والـ setter النوع نفسه، فإذا كان ينبغي للـ getter أن يُرجع `boolean`، فإن الـ setter يبقى مقيدًا بالنوع الأضيق.

وإذا كان المستهلك قد فعّل أشد فحص أنواع للـ templates في Angular، فإن ذلك يسبب مشكلة: السلسلة النصية الفارغة \(`''`\) ليست قابلة للإسناد فعليًا إلى الحقل `disabled`، مما ينتج عنه خطأ أنواع عند استخدام صيغة السمة.

وللالتفاف على هذه المشكلة، يدعم Angular فحص نوع أوسع وأكثر تساهلًا لـ `@Input()` من النوع المصرَّح به لحقل الـ input نفسه.
فعّل ذلك بإضافة خاصية (property) ثابتة بالبادئة `ngAcceptInputType_` إلى الصنف (class) الخاص بالـ component:

```ts
class SubmitButton {
  private _disabled: boolean;

  @Input()
  get disabled(): boolean {
    return this._disabled;
  }

  set disabled(value: boolean) {
    this._disabled = value === '' || value;
  }

  static ngAcceptInputType_disabled: boolean | '';
}
```

منذ TypeScript 4.3، صار بالإمكان التصريح بأن الـ setter يقبل النوع `boolean|''`، مما يجعل حقل تحويل القيمة في الـ setter الخاص بالـ input متقادمًا.
ولهذا أصبحت حقول تحويل القيم في الـ setters الخاصة بالـ inputs مهملة (deprecated).

لا يحتاج هذا الحقل إلى قيمة.
فمجرد وجوده يُعلم فاحص أنواع Angular بأن الـ input `disabled` ينبغي أن يُعدّ قابلًا لقبول الـ bindings المطابقة للنوع `boolean|''`.
وينبغي أن تكون اللاحقة هي اسم _حقل_ `@Input`.

يجب الانتباه إلى أنه إذا وُجد تجاوز `ngAcceptInputType_` لـ input معيّن، فينبغي أن يكون الـ setter قادرًا على التعامل مع أي قيم من النوع المحدد في التجاوز.

## تعطيل فحص الأنواع باستخدام `$any()` {#disabling-type-checking-using-any}

عطّل فحص تعبير (expression) الـ binding بإحاطة التعبير باستدعاء للدالة الزائفة لتحويل النوع `$any()`.
يعاملها المصرِّف (compiler) بوصفها تحويلًا إلى النوع `any`، تمامًا كما في TypeScript عند استخدام التحويل `<any>` أو `as any`.

في المثال التالي، يؤدي تحويل `person` إلى النوع `any` إلى إخفاء الخطأ `Property address does not exist`.

```angular-ts
@Component({
  selector: 'my-component',
  template: '{{$any(person).address.street}}',
})
class MyComponent {
  person?: Person;
}
```
