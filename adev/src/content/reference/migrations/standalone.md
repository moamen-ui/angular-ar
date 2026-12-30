# الانتقال بمشروع Angular قائم إلى الـ standalone

توفّر **الـ standalone components** طريقة مبسّطة لبناء تطبيقات Angular. وتهدف الـ standalone components والـ directives والـ pipes إلى تسهيل تجربة الكتابة بتقليل الحاجة إلى `NgModule`. ويمكن للتطبيقات القائمة تبنّي نمط standalone الجديد اختياريًا وتدريجيًا دون أي تغييرات كاسرة (breaking change).

<docs-video src="https://www.youtube.com/embed/x5PZwb4XurU" title="بدء استخدام الـ standalone components"/>

يساعد الـ schematic هذا على تحويل الـ components والـ directives والـ pipes في المشاريع القائمة لتصبح standalone. ويهدف إلى تحويل أكبر قدر ممكن من الشيفرة تلقائيًا، لكنه قد يتطلب بعض الإصلاحات اليدوية من صاحب المشروع.

شغّل الـ schematic بالأمر التالي:

```shell
ng generate @angular/core:standalone
```

## قبل التحديث {#before-updating}

قبل استخدام الـ schematic، تأكد من أن المشروع:

1. يستخدم Angular 15.2.0 أو أحدث.
2. يُبنى دون أي أخطاء ترجمة برمجية (compile).
3. على فرع Git نظيف وقد حُفظ كل العمل.

## خيارات الـ schematic {#schematic-options}

| الخيار | التفاصيل                                                                                                                                   |
| :----- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `mode` | التحويل المراد تنفيذه. انظر [أوضاع الـ migration](#migration-modes) أدناه للاطلاع على تفاصيل الخيارات المتاحة.                            |
| `path` | المسار المراد تطبيق الـ migration عليه، نسبةً إلى جذر المشروع. يمكنك استخدام هذا الخيار لتطبيق الـ migration على أقسام من مشروعك على نحو تدريجي.                              |

## خطوات الـ migration {#migrations-steps}

تتكون عملية الـ migration من ثلاث خطوات. وسيتعين عليك تشغيلها عدة مرات والتحقق يدويًا من أن المشروع يُبنى ويعمل كما هو متوقع.

NOTE: مع أن الـ schematic يستطيع تحديث معظم الشيفرة تلقائيًا، فإن بعض الحالات الخاصة تتطلب تدخّل المطوّر.
لذا ينبغي أن تخطط لإجراء إصلاحات يدوية بعد كل خطوة من الـ migration. كما أن الشيفرة الجديدة التي يولّدها الـ schematic قد لا تطابق قواعد تنسيق شيفرتك.

شغّل الـ migration بالترتيب المذكور أدناه، مع التحقق من أن شيفرتك تُبنى وتعمل بين كل خطوة وأخرى:

1. شغّل `ng g @angular/core:standalone` واختر "Convert all components, directives and pipes to standalone"
2. شغّل `ng g @angular/core:standalone` واختر "Remove unnecessary NgModule classes"
3. شغّل `ng g @angular/core:standalone` واختر "Bootstrap the application using standalone APIs"
4. شغّل فحوصات الـ linting والتنسيق، وأصلح أي إخفاقات، ثم أودع النتيجة (commit)

## بعد الـ migration {#after-the-migration}

تهانينا، لقد حُوّل تطبيقك إلى standalone 🎉. وهذه بعض خطوات المتابعة الاختيارية التي قد ترغب في تنفيذها الآن:

- ابحث عن أي تصريحات `NgModule` متبقية وأزلها: بما أن [خطوة "Remove unnecessary NgModules"](#remove-unnecessary-ngmodules) لا تستطيع إزالة جميع الـ modules تلقائيًا، فقد تضطر إلى إزالة التصريحات المتبقية يدويًا.
- شغّل اختبارات الوحدة (unit test) في المشروع وأصلح أي إخفاقات.
- شغّل أي أدوات تنسيق للشيفرة، إذا كان المشروع يستخدم التنسيق التلقائي.
- شغّل أي linters في مشروعك وأصلح التحذيرات الجديدة. تدعم بعض الـ linters خيار سطر الأوامر `--fix` الذي قد يعالج بعض تحذيراتك تلقائيًا.

## أوضاع الـ migration {#migration-modes}

للـ migration الأوضاع التالية:

1. تحويل التصريحات إلى standalone.
2. إزالة NgModules غير الضرورية.
3. التبديل إلى الـ standalone bootstrapping API.
   وينبغي أن تشغّل هذه الـ migrations بالترتيب المذكور.

### تحويل التصريحات إلى standalone {#convert-declarations-to-standalone}

في هذا الوضع، يحوّل الـ migration جميع الـ components والـ directives والـ pipes إلى standalone، وذلك بإزالة `standalone: false` وإضافة الـ dependencies إلى مصفوفة `imports` الخاصة بها.

HELPFUL: يتجاهل الـ schematic في هذه الخطوة الـ NgModules التي تعمل bootstrap لـ component، لأنها على الأرجح root modules يستخدمها `bootstrapModule` لا `bootstrapApplication` المتوافق مع standalone. ويحوّل الـ schematic هذه التصريحات تلقائيًا ضمن خطوة ["التبديل إلى الـ standalone bootstrapping API"](#switch-to-standalone-bootstrapping-api).

**قبل:**

```typescript {header: "shared.module.ts"}
@NgModule({
  imports: [CommonModule],
  declarations: [Greeter],
  exports: [Greeter],
})
export class SharedModule {}
```

```angular-ts {header: "greeter.ts"}
@Component({
  selector: 'greeter',
  template: '<div *ngIf="showGreeting">Hello</div>',
  standalone: false,
})
export class Greeter {
  showGreeting = true;
}
```

**بعد:**

```typescript {header: "shared.module.ts"}
@NgModule({
  imports: [CommonModule, Greeter],
  exports: [Greeter],
})
export class SharedModule {}
```

```angular-ts {header: "greeter.ts"}
@Component({
  selector: 'greeter',
  template: '<div *ngIf="showGreeting">Hello</div>',
  imports: [NgIf],
})
export class Greeter {
  showGreeting = true;
}
```

### إزالة NgModules غير الضرورية {#remove-unnecessary-ngmodules}

بعد تحويل جميع التصريحات إلى standalone، يمكن إزالة كثير من NgModules بأمان. وتحذف هذه الخطوة تصريحات تلك الـ modules وأكبر عدد ممكن من المراجع المقابلة لها. وإذا تعذّر على الـ migration حذف مرجع تلقائيًا، فإنه يترك تعليق TODO التالي لتتمكن من حذف NgModule يدويًا:

```typescript
/* TODO(standalone-migration): clean up removed NgModule reference manually */
```

يَعدّ الـ migration الـ module آمنًا للإزالة إذا كان:

- لا يحتوي على `declarations`.
- لا يحتوي على `providers`.
- لا يحتوي على components في `bootstrap`.
- لا يحتوي على `imports` تشير إلى رمز `ModuleWithProviders` أو إلى module لا يمكن إزالته.
- لا يحتوي على أعضاء صنف (class). وتُتجاهل الـ constructors الفارغة.

**قبل:**

```typescript {header: "importer.module.ts"}
@NgModule({
  imports: [FooComponent, BarPipe],
  exports: [FooComponent, BarPipe],
})
export class ImporterModule {}
```

**بعد:**

```typescript {header: "importer.module.ts"}
// Does not exist!
```

### التبديل إلى الـ standalone bootstrapping API {#switch-to-standalone-bootstrapping-api}

تحوّل هذه الخطوة أي استخدامات لـ `bootstrapModule` إلى `bootstrapApplication` الجديدة القائمة على standalone. كما تزيل `standalone: false` من الـ root component وتحذف الـ root NgModule. وإذا كان للـ root module أي `providers` أو `imports`، يحاول الـ migration نسخ أكبر قدر ممكن من هذا الإعداد إلى استدعاء الـ bootstrap الجديد.

**قبل:**

```typescript {header: "./app/app.module.ts"}
import {NgModule} from '@angular/core';
import {App} from './app';

@NgModule({
  declarations: [App],
  bootstrap: [App],
})
export class AppModule {}
```

```typescript {header: "./app/app.ts"}
@Component({
  selector: 'app',
  template: 'hello',
  standalone: false,
})
export class App {}
```

```typescript {header: "./main.ts"}
import {platformBrowser} from '@angular/platform-browser';
import {AppModule} from './app/app.module';

platformBrowser()
  .bootstrapModule(AppModule)
  .catch((e) => console.error(e));
```

**بعد:**

```typescript {header: "./app/app.module.ts"}
// Does not exist!
```

```typescript {header: "./app/app.ts"}
@Component({
  selector: 'app',
  template: 'hello',
})
export class App {}
```

```typescript {header: "./main.ts"}
import {bootstrapApplication} from '@angular/platform-browser';
import {App} from './app/app';

bootstrapApplication(App).catch((e) => console.error(e));
```

## مشكلات شائعة {#common-problems}

من المشكلات الشائعة التي قد تمنع الـ schematic من العمل على نحو صحيح:

- أخطاء الترجمة البرمجية - إذا كان المشروع يحوي أخطاء ترجمة، فلن يتمكن Angular من تحليله وتطبيق الـ migration عليه على نحو صحيح.
- ملفات غير مضمّنة في tsconfig - يحدد الـ schematic الملفات المراد تطبيق الـ migration عليها بتحليل ملفات `tsconfig.json` في مشروعك. ويستبعد أي ملفات لا يشملها tsconfig.
- شيفرة لا يمكن تحليلها ثابتًا (static) - يستخدم الـ schematic التحليل الثابت لفهم شيفرتك وتحديد مواضع التغيير. وقد يتخطى الـ migration أي أصناف (class) ذات metadata لا يمكن تحليلها ثابتًا وقت البناء (build time).

## القيود {#limitations}

نظرًا إلى حجم الـ migration وتعقيده، توجد بعض الحالات التي لا يستطيع الـ schematic التعامل معها:

- لأن اختبارات الوحدة (unit test) لا تُترجم مسبقًا (ahead-of-time أو AoT)، فقد لا تكون `imports` المضافة إلى الـ components في اختبارات الوحدة صحيحة تمامًا.
- يعتمد الـ schematic على الاستدعاءات المباشرة للـ APIs في Angular. ولا يستطيع التعرّف على الـ wrappers المخصصة حول الـ APIs في Angular. فمثلًا، إذا عرّفت دالة (function) مخصصة `customConfigureTestModule` تغلّف `TestBed.configureTestingModule`، فقد لا يُتعرَّف على الـ components التي تصرّح عنها.
