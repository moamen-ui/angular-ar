# الـ control flow

تدعم الـ templates في Angular كتل الـ control flow التي تتيح لك إظهار العناصر (element) وإخفاءها وتكرارها بشروط.

## عرض المحتوى بشروط باستخدام `@if` و`@else if` و`@else` {#conditionally-display-content-with-if-else-if-and-else}

تعرض كتلة `@if` محتواها بشرط أن تكون قيمة تعبير (expression) الشرط فيها صادقة (truthy):

```angular-html
@if (a > b) {
  <p>{{ a }} is greater than {{ b }}</p>
}
```

إذا أردت عرض محتوى بديل، فيمكنك ذلك بإضافة أي عدد من كتل `@else if` وكتلة `@else` واحدة.

```angular-html
@if (a > b) {
  {{ a }} is greater than {{ b }}
} @else if (b > a) {
  {{ a }} is less than {{ b }}
} @else {
  {{ a }} is equal to {{ b }}
}
```

### الرجوع إلى نتيجة التعبير الشرطي {#referencing-the-conditional-expressions-result}

يدعم الشرط `@if` حفظ نتيجة التعبير (expression) الشرطي في متغير (variable) لإعادة استخدامها داخل الكتلة.

```angular-html
@if (user.profile.settings.startDate; as startDate) {
  {{ startDate }}
}
```

يفيد ذلك في الرجوع إلى التعبيرات الطويلة، إذ تصبح قراءتها وصيانتها داخل الـ template أسهل.

## تكرار المحتوى باستخدام كتلة `@for` {#repeat-content-with-the-for-block}

تمر كتلة `@for` على مجموعة (collection) وتعرض محتوى الكتلة بشكل متكرر. ويمكن أن تكون المجموعة أي [كائن قابل للتكرار](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Iteration_protocols) في JavaScript، لكن لدى Angular تحسينات أداء إضافية لقيم `Array`.

تبدو حلقة `@for` النموذجية هكذا:

```angular-html
@for (item of items; track item.id) {
  {{ item.name }}
}
```

لا تدعم كتلة `@for` في Angular العبارات (statement) التي تغيّر مسار التنفيذ مثل `continue` أو `break` في JavaScript.

### لماذا يعد `track` مهمًا في كتل `@for`؟ {#why-is-track-in-for-blocks-important}

يتيح تعبير `track` لـ Angular الحفاظ على العلاقة بين بياناتك وعُقد DOM (node) في الصفحة. وهذا يمكّن Angular من تحسين الأداء بتنفيذ الحد الأدنى الضروري من عمليات DOM عند تغير البيانات.

يمكن للاستخدام الفعال لـ track أن يحسّن أداء العرض في تطبيقك تحسينًا ملحوظًا عند المرور على مجموعات البيانات (collection).

اختر في تعبير `track` خاصيةً (property) تميّز كل عنصر بشكل فريد. فإذا كان نموذج بياناتك يتضمن خاصية مميِّزة فريدة، وغالبًا ما تكون `id` أو `uuid`، فاستخدم هذه القيمة. وإذا كانت بياناتك لا تتضمن حقلًا كهذا، فننصحك بشدة بإضافة واحد.

في المجموعات الثابتة (static) التي لا تتغير أبدًا، يمكنك استخدام `$index` لتطلب من Angular تتبع كل عنصر حسب فهرسه في المجموعة.

وإذا لم يتوفر أي خيار آخر، فيمكنك استخدام العنصر نفسه مفتاحًا للتتبع. وهذا يطلب من Angular تتبع العنصر حسب هويته المرجعية باستخدام عامل المساواة الثلاثية (`===`). تجنب هذا الخيار ما أمكن، لأنه قد يؤدي إلى تحديثات عرض أبطأ بكثير، إذ لا يملك Angular طريقة لمعرفة أي عنصر بيانات يقابل أي عُقد DOM.

```angular-html
@for (item of items; track item) {
  {{ item.name }}
}
```

NOTE: على خلاف `*ngFor`، تعطي كتلة `@for` الأولوية لإعادة استخدام الـ views. فإذا تغيرت خاصية متتبَّعة وبقي مرجع الكائن (object) كما هو، فإن Angular يحدّث الـ bindings في الـ view (بما في ذلك الـ inputs في الـ components) بدلًا من تدمير العنصر بالكامل وإعادة إنشائه.

### المتغيرات السياقية في كتل `@for` {#contextual-variables-in-for-blocks}

داخل كتل `@for`، تتوفر دائمًا عدة متغيرات (variable) ضمنية:

| المتغير | المعنى                                       |
| -------- | --------------------------------------------- |
| `$count` | عدد العناصر في المجموعة التي يجري المرور عليها |
| `$index` | فهرس الصف الحالي                      |
| `$first` | هل الصف الحالي هو الصف الأول      |
| `$last`  | هل الصف الحالي هو الصف الأخير       |
| `$even`  | هل فهرس الصف الحالي زوجي         |
| `$odd`   | هل فهرس الصف الحالي فردي          |

تتوفر هذه المتغيرات دائمًا بهذه الأسماء، لكن يمكن إعطاؤها أسماء بديلة عبر مقطع `let`:

```angular-html
@for (item of items; track item.id; let idx = $index, e = $even) {
  <p>Item #{{ idx }}: {{ item.name }}</p>
}
```

تفيد الأسماء البديلة عند تداخل كتل `@for`، إذ تتيح لك قراءة متغيرات كتلة `@for` الخارجية من داخل كتلة `@for` داخلية.

### توفير محتوى احتياطي لكتل `@for` باستخدام كتلة `@empty` {#providing-a-fallback-for-for-blocks-with-the-empty-block}

يمكنك اختياريًا إضافة قسم `@empty` مباشرةً بعد محتوى كتلة `@for`. ويُعرض محتوى كتلة `@empty` عندما لا توجد عناصر:

```angular-html
@for (item of items; track item.name) {
  <li>{{ item.name }}</li>
} @empty {
  <li>There are no items.</li>
}
```

## عرض المحتوى بشروط باستخدام كتلة `@switch` {#conditionally-display-content-with-the-switch-block}

مع أن كتلة `@if` ممتازة لمعظم الحالات، توفر كتلة `@switch` صياغة (syntax) بديلة لعرض البيانات بشروط. وتشبه صياغتها كثيرًا عبارة `switch` في JavaScript.

```angular-html
@switch (userPermissions) {
  @case ('admin') {
    <app-admin-dashboard />
  }
  @case ('reviewer')
  @case ('editor') {
    <app-editor-dashboard />
  }
  @default {
    <app-viewer-dashboard />
  }
}
```

تُقارَن قيمة التعبير (expression) الشرطي بتعبير الحالة (case) باستخدام عامل المساواة الثلاثية (`===`).

**ليس في `@switch` سقوط إلى الحالة التالية (fallthrough)**، لذا لا تحتاج إلى ما يعادل عبارة `break` أو `return` داخل الكتلة.

يمكنك تحديد عدة شروط لكتلة واحدة بكتابة عبارات `@case` متتالية.

يمكنك اختياريًا تضمين كتلة `@default`. ويُعرض محتوى كتلة `@default` إذا لم يطابق أي من تعبيرات الحالات السابقة قيمة switch.

إذا لم تطابق أي `@case` التعبير ولم توجد كتلة `@default`، فلن يُعرض شيء.

### التحقق الشامل من الأنواع {#exhaustive-type-checking}

تدعم `@switch` التحقق الشامل من الأنواع (exhaustive type checking)، مما يتيح لـ Angular التأكد وقت التصريف (compile time) من معالجة كل القيم الممكنة لنوع اتحاد (union).

باستخدام `@default never;`، تصرّح صراحةً بأنه لا ينبغي أن تبقى أي حالات أخرى. فإذا وُسّع نوع الاتحاد لاحقًا ولم تغطِّ @case الحالة الجديدة، فسيبلّغ مدقق الأنواع الخاص بالـ template في Angular عن خطأ، مما يساعدك على اكتشاف الفروع المفقودة مبكرًا.

NOTE: يعتمد التحقق من الشمول على تضييق الأنواع في TypeScript، وهو لا يعمل إلا على المتغيرات (variable). ولن يعمل إذا كان شرط switch استدعاء دالة (function) أو signal (مثل `@switch (state())`). وللالتفاف على ذلك، أسنِد الـ signal إلى متغير `@let`، مثلًا: `@let mySignal = this.mySignal()`.

```angular-ts
@Component({
  template: `
    @switch (state) {
      @case ('loggedOut') {
        <button>Login</button>
      }

      @case ('loggedIn') {
        <p>Welcome back!</p>
      }

      @default never;
      <!-- throws because @case ('loading') is missing -->
    }
  `,
})
export class AppComponent {
  state: 'loggedOut' | 'loading' | 'loggedIn' = 'loggedOut';
}
```

عندما يكون التعبير (expression) الممرَّر إلى switch متداخلًا (nested) داخل نوع اتحاد، يجب أن تحدد صراحةً التعبير المراد التحقق من شموله.

<!-- prettier-ignore -->
```angular-ts
@Component({
  template: `
    @switch (state.mode) {
      @case ('show') {
        {{ state.menu }};
      }
      @case ('hide') {}
      @default never(state);
    }
  `,
})
export class App {
  state!: {mode: 'hide'} | {mode: 'show'; menu: number};
}
```
