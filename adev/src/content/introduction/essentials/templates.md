<docs-decorative-header title="القوالب" imgSrc="adev/src/assets/images/templates.svg"> <!-- markdownlint-disable-line -->
استخدم صياغة قوالب Angular لإنشاء واجهات مستخدم ديناميكية.
</docs-decorative-header>

قوالب المكوّنات ليست مجرد HTML ثابت، إذ يمكنها استخدام البيانات من صنف مكوّنك وإعداد معالِجات لتفاعل المستخدم.

## عرض النص الديناميكي {#showing-dynamic-text}

في Angular، ينشئ _الربط_ (binding) اتصالًا ديناميكيًا بين قالب (template) المكوّن وبياناته. ويضمن هذا الاتصال أن تحدّث التغييرات في بيانات المكوّن القالبَ المعروض تلقائيًا.

يمكنك إنشاء ربط لعرض نص ديناميكي في قالب باستخدام الأقواس المعقوفة المزدوجة:

```angular-ts
@Component({
  selector: 'user-profile',
  template: `<h1>Profile for {{ userName() }}</h1>`,
})
export class UserProfile {
  userName = signal('pro_programmer_123');
}
```

عندما يعرض Angular المكوّن، ترى:

```html
<h1>Profile for pro_programmer_123</h1>
```

يُبقي Angular الربط محدَّثًا تلقائيًا عندما تتغير قيمة الإشارة (signal). وبناءً على
المثال السابق، إذا حدّثنا قيمة الإشارة `userName`:

```typescript
this.userName.set('cool_coder_789');
```

تتحدّث الصفحة المعروضة لتعكس القيمة الجديدة:

```html
<h1>Profile for cool_coder_789</h1>
```

## ضبط الخصائص والسمات الديناميكية {#setting-dynamic-properties-and-attributes}

يدعم Angular ربط القيم الديناميكية بخصائص DOM باستخدام الأقواس المربعة:

```angular-ts
@Component({
  /*...*/
  // Set the `disabled` property of the button based on the value of `isValidUserId`.
  template: `<button [disabled]="!isValidUserId()">Save changes</button>`,
})
export class UserProfile {
  isValidUserId = signal(false);
}
```

يمكنك أيضًا الربط بـ _سمات_ (attributes) HTML بإضافة البادئة `attr.` إلى اسم السمة:

```angular-html
<!-- Bind the `role` attribute on the `<ul>` element to value of `listRole`. -->
<ul [attr.role]="listRole()"></ul>
```

يحدّث Angular خصائص DOM وسماته تلقائيًا عندما تتغير القيمة المربوطة.

## معالجة تفاعل المستخدم {#handling-user-interaction}

يتيح لك Angular إضافة مستمعي الأحداث (event listeners) إلى عنصر في قالبك باستخدام الأقواس:

```angular-ts
@Component({
  /*...*/
  // Add an 'click' event handler that calls the `cancelSubscription` method.
  template: `<button (click)="cancelSubscription()">Cancel subscription</button>`,
})
export class UserProfile {
  /* ... */

  cancelSubscription() {
    /* Your event handling code goes here. */
  }
}
```

إذا كنت بحاجة إلى تمرير كائن [الحدث](https://developer.mozilla.org/docs/Web/API/Event) إلى المستمع، فيمكنك استخدام المتغير المدمج `$event` في Angular داخل استدعاء الدالة:

```angular-ts
@Component({
  /*...*/
  // Add an 'click' event handler that calls the `cancelSubscription` method.
  template: `<button (click)="cancelSubscription($event)">Cancel subscription</button>`,
})
export class UserProfile {
  /* ... */

  cancelSubscription(event: Event) {
    /* Your event handling code goes here. */
  }
}
```

## التحكم في التدفق باستخدام `@if` و `@for` {#control-flow-with-if-and-for}

يمكنك إخفاء أجزاء من القالب وإظهارها وفق شرط باستخدام كتلة `@if` في Angular:

```angular-html
<h1>User profile</h1>

@if (isAdmin()) {
  <h2>Admin settings</h2>
  <!-- ... -->
}
```

تدعم كتلة `@if` أيضًا كتلة `@else` اختيارية:

```angular-html
<h1>User profile</h1>

@if (isAdmin()) {
  <h2>Admin settings</h2>
  <!-- ... -->
} @else {
  <h2>User settings</h2>
  <!-- ... -->
}
```

يمكنك تكرار جزء من القالب عدة مرات باستخدام كتلة `@for` في Angular:

```angular-html
<h1>User profile</h1>

<ul class="user-badge-list">
  @for (badge of badges(); track badge.id) {
    <li class="user-badge">{{ badge.name }}</li>
  }
</ul>
```

يستخدم Angular الكلمة المفتاحية `track`، الموضحة في المثال أعلاه، لربط البيانات بعناصر DOM التي تنشئها `@for`. راجع [_لماذا تُعد track مهمة في كتل @for؟_](guide/templates/control-flow#why-is-track-in-for-blocks-important) لمزيد من المعلومات.

TIP: هل تريد معرفة المزيد عن قوالب Angular؟ راجع [الدليل المتعمق للقوالب](guide/templates) للاطلاع على التفاصيل الكاملة.

## الخطوة التالية {#next-step}

الآن وقد أصبحت لديك بيانات ديناميكية وقوالب في التطبيق، حان وقت تعلّم كيفية تحسين القوالب بإخفاء عناصر معينة أو إظهارها وفق شروط، والمرور على العناصر بالتكرار، وغير ذلك.

<docs-pill-row>
  <docs-pill title="النماذج باستخدام الإشارات" href="essentials/signal-forms" />
  <docs-pill title="الدليل المتعمق للقوالب" href="guide/templates" />
</docs-pill-row>
