# NgModules

IMPORTANT: يوصي فريق Angular باستخدام [الـ standalone components](guide/components) بدلًا من `NgModule` في كل الشيفرة الجديدة. استخدم هذا الدليل لفهم الشيفرة القائمة المبنية باستخدام `@NgModule`.

الـ NgModule صنف (class) مُعلَّم بالـ decorator `@NgModule`. يقبل هذا الـ decorator _metadata_ يُخبر Angular بكيفية ترجمة الـ templates الخاصة بالـ components وإعداد الـ dependency injection.

```typescript
import {NgModule} from '@angular/core';

@NgModule({
  // Metadata goes here
})
export class CustomMenuModule {}
```

يتولى الـ NgModule مسؤوليتين رئيسيتين:

- التصريح عن الـ components والـ directives والـ pipes التابعة لـ NgModule
- إضافة الـ providers إلى الـ injector للـ components والـ directives والـ pipes التي تستورد NgModule

## التصريحات {#declarations}

تصرّح خاصية `declarations` في الـ metadata الخاص بـ `@NgModule` عن الـ components والـ directives والـ pipes التابعة لـ NgModule.

```typescript
@NgModule({
  /* ... */
  // CustomMenu and CustomMenuItem are components.
  declarations: [CustomMenu, CustomMenuItem],
})
export class CustomMenuModule {}
```

في المثال أعلاه، ينتمي كلا الـ components `CustomMenu` و`CustomMenuItem` إلى `CustomMenuModule`.

تقبل خاصية `declarations` أيضًا _مصفوفات_ (array) من الـ components والـ directives والـ pipes. ويمكن لهذه المصفوفات بدورها أن تحتوي على مصفوفات أخرى.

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

إذا اكتشف Angular أن أي components أو directives أو pipes مصرَّح عنها في أكثر من NgModule واحد، فإنه يُبلغ عن خطأ.

يجب تعليم أي components أو directives أو pipes صراحةً بـ `standalone: false` حتى يمكن التصريح عنها في NgModule.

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

قد تعتمد الـ components المصرَّح عنها في NgModule على الـ components والـ directives والـ pipes الأخرى. أضِف هذه الـ dependencies إلى خاصية `imports` في الـ metadata الخاص بـ `@NgModule`.

```typescript
@NgModule({
  /* ... */
  // CustomMenu and CustomMenuItem depend on the PopupTrigger and SelectorIndicator components.
  imports: [PopupTrigger, SelectionIndicator],
  declarations: [CustomMenu, CustomMenuItem],
})
export class CustomMenuModule {}
```

تقبل مصفوفة `imports` الـ NgModules الأخرى، وكذلك الـ components والـ directives والـ pipes من نوع standalone.

### exports

يمكن لـ NgModule أن _يُصدِّر_ الـ components والـ directives والـ pipes المصرَّح عنها فيه بحيث تكون متاحة للـ components والـ NgModules الأخرى.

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

غير أن خاصية `exports` لا تقتصر على التصريحات. فيمكن لـ NgModule أيضًا أن يُصدِّر أيًّا من الـ components والـ directives والـ pipes والـ NgModules الأخرى التي تستوردها.

```typescript
@NgModule({
  imports: [PopupTrigger, SelectionIndicator],
  declarations: [CustomMenu, CustomMenuItem],

  // Also make PopupTrigger available to any component or NgModule that imports CustomMenuModule.
  exports: [CustomMenu, CustomMenuItem, PopupTrigger],
})
export class CustomMenuModule {}
```

## الـ providers في `NgModule` {#ngmodule-providers}

TIP: راجع [دليل الـ dependency injection](guide/di) للحصول على معلومات عن الـ dependency injection والـ providers.

يمكن لـ `NgModule` أن يحدّد `providers` للـ dependencies المحقونة. وتكون هذه الـ providers متاحة لما يلي:

- أي component أو directive أو pipe من نوع standalone يستورد NgModule، و
- `declarations` و`providers` الخاصة بأي NgModule _آخر_ يستورد NgModule.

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

- يوفّر `CustomMenuModule` الـ service `OverlayManager`.
- يمكن لكلا الـ components `CustomMenu` و`CustomMenuItem` أن يحقنا `OverlayManager` لأنهما مصرَّح عنهما في `CustomMenuModule`.
- يمكن لـ `UserProfile` أن يحقن `OverlayManager` لأن NgModule الخاص به يستورد `CustomMenuModule`.
- يمكن لـ `UserDataClient` أن يحقن `OverlayManager` لأن NgModule الخاص به يستورد `CustomMenuModule`.

### نمط `forRoot` و`forChild` {#the-forroot-and-forchild-pattern}

تعرّف بعض الـ NgModules دالة ثابتة (static) باسم `forRoot` تقبل بعض الإعدادات وتُرجع مصفوفة (array) من الـ providers. واسم "`forRoot`" اصطلاح يشير إلى أن المقصود إضافة هذه الـ providers حصرًا إلى الـ _root_ في تطبيقك أثناء الـ bootstrap.

أي providers تُضاف بهذه الطريقة تُحمَّل بأسلوب eager، مما يزيد حجم الـ bundle الخاص بـ JavaScript عند التحميل الأولي للصفحة.

```typescript
bootstrapApplication(MyApplicationRoot, {
  providers: [CustomMenuModule.forRoot(/* some config */)],
});
```

وبالمثل، قد تعرّف بعض الـ NgModules دالة ثابتة باسم `forChild` تشير إلى أن المقصود إضافة الـ providers إلى components داخل التسلسل الهرمي لتطبيقك.

```typescript
@Component({
  /* ... */
  providers: [CustomMenuModule.forChild(/* some config */)],
})
export class UserProfile {
  /* ... */
}
```

## الـ bootstrap للتطبيق {#bootstrapping-an-application}

IMPORTANT: يوصي فريق Angular باستخدام [bootstrapApplication](api/platform-browser/bootstrapApplication) بدلًا من `bootstrapModule` في كل الشيفرة الجديدة. استخدم هذا الدليل لفهم التطبيقات القائمة التي بُدئ تشغيلها بالـ bootstrap باستخدام `@NgModule`.

يقبل الـ decorator `@NgModule` مصفوفة (array) اختيارية باسم `bootstrap` قد تحتوي على component واحد أو أكثر.

يمكنك استخدام الدالة [`bootstrapModule`](/api/core/PlatformRef#bootstrapModule) من [`platformBrowser`](api/platform-browser/platformBrowser) أو [`platformServer`](api/platform-server/platformServer) لبدء تطبيق Angular. وعند تشغيل هذه الدالة (function)، تبحث في الصفحة عن أي عناصر (element) تطابق CSS selector الخاص بالـ components المدرجة، ثم تعرض تلك الـ components في الصفحة.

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

يجب أيضًا التصريح عن الـ components المدرجة في `bootstrap` ضمن `declarations` الخاصة بـ NgModule.

عند عمل الـ bootstrap لتطبيق من NgModule، تُحمَّل `providers` المجمَّعة لهذا الـ module وجميع `providers` الخاصة بـ `imports` فيه بأسلوب eager، وتصبح متاحة للحقن في التطبيق بأكمله.
