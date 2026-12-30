# تجميع العناصر باستخدام ng-container

`<ng-container>` عنصر (element) خاص في Angular يجمّع عدة عناصر معًا أو يحدد موضعًا في الـ template دون عرض عنصر حقيقي في الـ DOM.

```angular-html
<!-- Component template -->
<section>
  <ng-container>
    <h3>User bio</h3>
    <p>Here's some info about the user</p>
  </ng-container>
</section>
```

```angular-html
<!-- Rendered DOM -->
<section>
  <h3>User bio</h3>
  <p>Here's some info about the user</p>
</section>
```

يمكنك تطبيق الـ directives على `<ng-container>` لإضافة سلوكيات أو إعدادات إلى جزء من الـ template.

يتجاهل Angular الـ class bindings والـ style bindings ومستمعي الحدث (event listener) في الـ DOM والسمات (attribute) الثابتة المطبقة على `<ng-container>`، بما في ذلك ما يُطبَّق منها عبر الـ directive. أما الـ attribute bindings فتسبب أخطاء، والـ property bindings لا تعمل إلا مع الـ inputs الخاصة بالـ directives.

## استخدام `<ng-container>` لعرض محتوى ديناميكي {#using-ng-container-to-display-dynamic-contents}

يمكن أن يعمل `<ng-container>` كعنصر نائب لعرض محتوى ديناميكي.

### عرض الـ components {#rendering-components}

يمكنك استخدام الـ directive `NgComponentOutlet` المدمج في Angular لعرض component ديناميكيًا في موضع `<ng-container>`.

```angular-ts
@Component({
  template: `
    <h2>Your profile</h2>
    <ng-container [ngComponentOutlet]="profileComponent()" />
  `,
})
export class UserProfile {
  isAdmin = input(false);
  profileComponent = computed(() => (this.isAdmin() ? AdminProfile : BasicUserProfile));
}
```

في المثال أعلاه، يعرض الـ directive `NgComponentOutlet` ديناميكيًا إما `AdminProfile` أو `BasicUserProfile` في موضع العنصر `<ng-container>`.

### عرض مقاطع الـ template {#rendering-template-fragments}

يمكنك استخدام الـ directive `NgTemplateOutlet` المدمج في Angular لعرض مقطع من الـ template ديناميكيًا في موضع `<ng-container>`.

```angular-ts
@Component({
  template: `
    <h2>Your profile</h2>
    <ng-container [ngTemplateOutlet]="profileTemplate()" />

    <ng-template #admin>This is the admin profile</ng-template>
    <ng-template #basic>This is the basic profile</ng-template>
  `,
})
export class UserProfile {
  isAdmin = input(false);
  adminTemplate = viewChild('admin', {read: TemplateRef});
  basicTemplate = viewChild('basic', {read: TemplateRef});
  profileTemplate = computed(() => (this.isAdmin() ? this.adminTemplate() : this.basicTemplate()));
}
```

في المثال أعلاه، يعرض الـ directive `ngTemplateOutlet` ديناميكيًا أحد مقطعَي الـ template في موضع العنصر `<ng-container>`.

لمزيد من المعلومات حول `NgTemplateOutlet`، راجع [صفحة توثيق الـ API الخاصة بـ NgTemplateOutlet](/api/common/NgTemplateOutlet).

## استخدام `<ng-container>` مع الـ structural directives {#using-ng-container-with-structural-directives}

يمكنك أيضًا تطبيق الـ structural directives على عناصر `<ng-container>`. ومن الأمثلة الشائعة على ذلك `ngIf` و`ngFor`.

```angular-html
<ng-container *ngIf="permissions == 'admin'">
  <h1>Admin Dashboard</h1>
  <admin-infographic />
</ng-container>

<ng-container *ngFor="let item of items; index as i; trackBy: trackByFn">
  <h2>{{ item.title }}</h2>
  <p>{{ item.description }}</p>
</ng-container>
```

## استخدام `<ng-container>` للحقن {#using-ng-container-for-injection}

راجع [دليل الـ dependency injection](/guide/di) لمزيد من المعلومات حول نظام الـ dependency injection في Angular.

عندما تطبّق directive على `<ng-container>`، يمكن للعناصر (element) المنحدرة منه أن تحقن هذا الـ directive أو أي شيء يوفره. استخدم ذلك عندما تريد أن توفر قيمةً بأسلوب تصريحي (declarative) لجزء محدد من الـ template.

```angular-ts
@Directive({
  selector: '[theme]',
})
export class Theme {
  // Create an input that accepts 'light' or 'dark', defaulting to 'light'.
  mode = input<'light' | 'dark'>('light');
}
```

```angular-html
<ng-container theme mode="dark">
  <profile-pic />
  <user-bio />
</ng-container>
```

في المثال أعلاه، يمكن للـ components `ProfilePic` و`UserBio` حقن الـ directive `Theme` وتطبيق الأنماط بناءً على `mode` الخاص به.
