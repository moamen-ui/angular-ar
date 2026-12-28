# تجميع العناصر باستخدام ng-container

`<ng-container>` عنصر خاص في Angular يجمّع عدة عناصر معًا أو يحدد موضعًا في القالب (template) دون عرض عنصر حقيقي في DOM.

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

يمكنك تطبيق الموجّهات (directives) على `<ng-container>` لإضافة سلوكيات أو إعدادات إلى جزء من قالبك.

يتجاهل Angular ربط الأصناف وربط الأنماط ومستمعي أحداث DOM والسمات الثابتة المطبقة على `<ng-container>`، بما في ذلك ما يُطبَّق منها عبر موجّه. أما ربط السمات فيسبب أخطاء، وربط الخصائص لا يعمل إلا مع مُدخلات الموجّهات.

## استخدام `<ng-container>` لعرض محتوى ديناميكي {#using-ng-container-to-display-dynamic-contents}

يمكن أن يعمل `<ng-container>` كعنصر نائب لعرض محتوى ديناميكي.

### عرض المكوّنات {#rendering-components}

يمكنك استخدام الموجّه `NgComponentOutlet` المدمج في Angular لعرض مكوّن (component) ديناميكيًا في موضع `<ng-container>`.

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

في المثال أعلاه، يعرض الموجّه `NgComponentOutlet` ديناميكيًا إما `AdminProfile` أو `BasicUserProfile` في موضع العنصر `<ng-container>`.

### عرض مقاطع القوالب {#rendering-template-fragments}

يمكنك استخدام الموجّه `NgTemplateOutlet` المدمج في Angular لعرض مقطع قالب (template fragment) ديناميكيًا في موضع `<ng-container>`.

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

في المثال أعلاه، يعرض الموجّه `ngTemplateOutlet` ديناميكيًا أحد مقطعَي القالب في موضع العنصر `<ng-container>`.

لمزيد من المعلومات حول `NgTemplateOutlet`، راجع [صفحة توثيق واجهة برمجة NgTemplateOutlet](/api/common/NgTemplateOutlet).

## استخدام `<ng-container>` مع الموجّهات البنيوية {#using-ng-container-with-structural-directives}

يمكنك أيضًا تطبيق الموجّهات البنيوية (structural directives) على عناصر `<ng-container>`. ومن الأمثلة الشائعة على ذلك `ngIf` و`ngFor`.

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

راجع [دليل حقن التبعيات](/guide/di) لمزيد من المعلومات حول نظام حقن التبعيات (dependency injection) في Angular.

عندما تطبّق موجّهًا على `<ng-container>`، يمكن للعناصر المنحدرة منه أن تحقن هذا الموجّه أو أي شيء يوفره. استخدم ذلك عندما تريد أن توفر قيمةً بأسلوب تصريحي (declarative) لجزء محدد من قالبك.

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

في المثال أعلاه، يمكن للمكوّنين `ProfilePic` و`UserBio` حقن الموجّه `Theme` وتطبيق الأنماط بناءً على `mode` الخاص به.
