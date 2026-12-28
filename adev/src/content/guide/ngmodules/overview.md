# NgModules

IMPORTANT: يوصي فريق Angular باستخدام [المكوّنات المستقلة](guide/components) (standalone components) بدلًا من `NgModule` في كل الشيفرة الجديدة. استخدم هذا الدليل لفهم الشيفرة القائمة المبنية باستخدام `@NgModule`.

وحدة NgModule صنف مُعلَّم بالمزخرِف (decorator) `@NgModule`. يقبل هذا المزخرِف _بيانات وصفية (metadata)_ تُخبر Angular بكيفية ترجمة قوالب (templates) المكوّنات وإعداد حقن التبعيات (dependency injection).

```typescript
import {NgModule} from '@angular/core';

@NgModule({
  // Metadata goes here
})
export class CustomMenuModule {}
```

تتولى NgModule مسؤوليتين رئيسيتين:

- التصريح عن المكوّنات والموجّهات (directives) والأنابيب (pipes) التابعة لـ NgModule
- إضافة مزوّدات (providers) إلى الحاقن (injector) للمكوّنات والموجّهات والأنابيب التي تستورد NgModule

## التصريحات {#declarations}

تصرّح خاصية `declarations` في البيانات الوصفية لـ `@NgModule` عن المكوّنات والموجّهات والأنابيب التابعة لـ NgModule.

```typescript
@NgModule({
  /* ... */
  // CustomMenu and CustomMenuItem are components.
  declarations: [CustomMenu, CustomMenuItem],
})
export class CustomMenuModule {}
```

في المثال أعلاه، ينتمي المكوّنان `CustomMenu` و`CustomMenuItem` إلى `CustomMenuModule`.

تقبل خاصية `declarations` أيضًا _مصفوفات_ من المكوّنات والموجّهات والأنابيب. ويمكن لهذه المصفوفات بدورها أن تحتوي على مصفوفات أخرى.

```typescript
const MENU_COMPONENTS = [CustomMenu, CustomMenuItem];
const WIDGETS = [MENU_COMPONENTS, CustomSlider];

@NgModule({
  /* ... */
  // This NgModule declares all of CustomMenu, CustomMenuItem,
  // CustomSlider, and CustomCheckbox.
  declarations: [WIDGETS, CustomCheckbox],
})
export class CustomMenuModule {}
```

إذا اكتشف Angular أن أي مكوّنات أو موجّهات أو أنابيب مصرَّح عنها في أكثر من NgModule واحدة، فإنه يُبلغ عن خطأ.

يجب تعليم أي مكوّنات أو موجّهات أو أنابيب صراحةً بـ `standalone: false` حتى يمكن التصريح عنها في NgModule.

```typescript
@Component({
  // Mark this component as `standalone: false` so that it can be declared in an NgModule.
  standalone: false,
  /* ... */
})
export class CustomMenu {
  /* ... */
}
```

### imports

قد تعتمد المكوّنات المصرَّح عنها في NgModule على مكوّنات وموجّهات وأنابيب أخرى. أضِف هذه التبعيات (dependencies) إلى خاصية `imports` في البيانات الوصفية لـ `@NgModule`.

```typescript
@NgModule({
  /* ... */
  // CustomMenu and CustomMenuItem depend on the PopupTrigger and SelectorIndicator components.
  imports: [PopupTrigger, SelectionIndicator],
  declarations: [CustomMenu, CustomMenuItem],
})
export class CustomMenuModule {}
```

تقبل مصفوفة `imports` وحدات NgModules أخرى، وكذلك المكوّنات والموجّهات والأنابيب المستقلة.

### exports

يمكن لـ NgModule أن _تُصدِّر_ المكوّنات والموجّهات والأنابيب المصرَّح عنها فيها بحيث تكون متاحة للمكوّنات ووحدات NgModules الأخرى.

```typescript
@NgModule({
  imports: [PopupTrigger, SelectionIndicator],
  declarations: [CustomMenu, CustomMenuItem],

  // Make CustomMenu and CustomMenuItem available to
  // components and NgModules that import CustomMenuModule.
  exports: [CustomMenu, CustomMenuItem],
})
export class CustomMenuModule {}
```

غير أن خاصية `exports` لا تقتصر على التصريحات. فيمكن لـ NgModule أيضًا أن تُصدِّر أي مكوّنات وموجّهات وأنابيب ووحدات NgModules أخرى تستوردها.

```typescript
@NgModule({
  imports: [PopupTrigger, SelectionIndicator],
  declarations: [CustomMenu, CustomMenuItem],

  // Also make PopupTrigger available to any component or NgModule that imports CustomMenuModule.
  exports: [CustomMenu, CustomMenuItem, PopupTrigger],
})
export class CustomMenuModule {}
```

## مزوّدو `NgModule` {#ngmodule-providers}

TIP: راجع [دليل حقن التبعيات](guide/di) للحصول على معلومات عن حقن التبعيات والمزوّدات.

يمكن لـ `NgModule` أن تحدّد `providers` للتبعيات المحقونة. ويكون هؤلاء المزوّدون متاحين لما يلي:

- أي مكوّن أو موجّه أو أنبوب مستقل يستورد NgModule، و
- `declarations` و`providers` الخاصة بأي NgModule _أخرى_ تستورد NgModule.

```typescript
@NgModule({
  imports: [PopupTrigger, SelectionIndicator],
  declarations: [CustomMenu, CustomMenuItem],

  // Provide the OverlayManager service
  providers: [OverlayManager],
  /* ... */
})
export class CustomMenuModule {}

@NgModule({
  imports: [CustomMenuModule],
  declarations: [UserProfile],
  providers: [UserDataClient],
})
export class UserProfileModule {}
```

في المثال أعلاه:

- توفّر `CustomMenuModule` الخدمة `OverlayManager`.
- يمكن للمكوّنين `CustomMenu` و`CustomMenuItem` أن يحقنا `OverlayManager` لأنهما مصرَّح عنهما في `CustomMenuModule`.
- يمكن لـ `UserProfile` أن يحقن `OverlayManager` لأن NgModule الخاصة به تستورد `CustomMenuModule`.
- يمكن لـ `UserDataClient` أن يحقن `OverlayManager` لأن NgModule الخاصة به تستورد `CustomMenuModule`.

### نمط `forRoot` و`forChild` {#the-forroot-and-forchild-pattern}

تعرّف بعض وحدات NgModules دالة ثابتة باسم `forRoot` تقبل بعض الإعدادات وتُرجع مصفوفة من المزوّدات. واسم "`forRoot`" اصطلاح يشير إلى أن المقصود إضافة هذه المزوّدات حصرًا إلى _جذر_ تطبيقك أثناء الإقلاع (bootstrap).

أي مزوّدات تُضاف بهذه الطريقة تُحمَّل فورًا، مما يزيد حجم حزمة JavaScript عند التحميل الأولي للصفحة.

```typescript
bootstrapApplication(MyApplicationRoot, {
  providers: [CustomMenuModule.forRoot(/* some config */)],
});
```

وبالمثل، قد تعرّف بعض وحدات NgModules دالة ثابتة باسم `forChild` تشير إلى أن المقصود إضافة المزوّدات إلى مكوّنات داخل التسلسل الهرمي لتطبيقك.

```typescript
@Component({
  /* ... */
  providers: [CustomMenuModule.forChild(/* some config */)],
})
export class UserProfile {
  /* ... */
}
```

## إقلاع التطبيق {#bootstrapping-an-application}

IMPORTANT: يوصي فريق Angular باستخدام [bootstrapApplication](api/platform-browser/bootstrapApplication) بدلًا من `bootstrapModule` في كل الشيفرة الجديدة. استخدم هذا الدليل لفهم التطبيقات القائمة التي تُقلِع باستخدام `@NgModule`.

يقبل المزخرِف `@NgModule` مصفوفة اختيارية باسم `bootstrap` قد تحتوي على مكوّن واحد أو أكثر.

يمكنك استخدام الدالة [`bootstrapModule`](/api/core/PlatformRef#bootstrapModule) من [`platformBrowser`](api/platform-browser/platformBrowser) أو [`platformServer`](api/platform-server/platformServer) لبدء تطبيق Angular. وعند تشغيل هذه الدالة، تبحث في الصفحة عن أي عناصر تطابق محدِّد (selector) CSS الخاص بالمكوّنات المدرجة، ثم تعرض تلك المكوّنات في الصفحة.

```typescript
import {platformBrowser} from '@angular/platform-browser';
import {NgModule} from '@angular/core';

@NgModule({
  declarations: [MyApplication],
  bootstrap: [MyApplication],
})
export class MyApplicationModule {}

platformBrowser().bootstrapModule(MyApplicationModule);
```

يجب أيضًا التصريح عن المكوّنات المدرجة في `bootstrap` ضمن `declarations` الخاصة بـ NgModule.

عند إقلاع تطبيق من NgModule، تُحمَّل فورًا `providers` المجمَّعة لهذه الوحدة وجميع `providers` الخاصة بـ `imports` فيها، وتصبح متاحة للحقن في التطبيق بأكمله.
