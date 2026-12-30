# الـ dependency injection المعتمد على inject

إنشاء service قابل للحقن هو الجزء الأول من نظام الـ dependency injection (DI) في Angular. فكيف تحقن service في component؟ لدى Angular دالة (function) ملائمة اسمها `inject()` يمكن استخدامها في السياق المناسب.

NOTE: الـ injection contexts خارج نطاق هذا البرنامج التعليمي، لكن يمكنك معرفة المزيد في [دليل أساسيات الـ dependency injection (DI)](/essentials/dependency-injection) و[دليل الـ DI context](guide/di/dependency-injection-context).

في هذا النشاط، ستتعلم كيف تحقن service وتستخدمه في component.

<hr>

كثيرًا ما يكون من المفيد تهيئة خصائص (property) الصنف (class) بقيم يوفّرها نظام الـ DI. إليك مثالًا:

```ts {highlight:[3]}
@Component({...})
class PetCareDashboard {
  petRosterService = inject(PetRosterService);
}
```

<docs-workflow>

<docs-step title="احقن `CarService` {#inject-the-carservice}">

في `app.ts`، استخدم الدالة `inject()` لحقن `CarService` وأسندها إلى خاصية اسمها `carService`

NOTE: لاحظ الفرق بين الخاصية `carService` والصنف `CarService`.

</docs-step>

<docs-step title="استخدم نسخة `carService` {#use-the-carservice-instance}">

أعطاك استدعاء `inject(CarService)` نسخة (instance) من `CarService` يمكنك استخدامها في تطبيقك، وهي مخزَّنة في الخاصية `carService`.

هيّئ الخاصية `display` بالتنفيذ التالي:

```ts
display = this.carService.getCars().join(' ⭐️ ');
```

</docs-step>

<docs-step title="حدّث الـ template الخاص بـ `App` {#update-the-app-template}">

حدّث الـ template الخاص بالـ component في `app.ts` بالشيفرة التالية:

```ts
template: `<p>Car Listing: {{ display }}</p>`,
```

</docs-step>

</docs-workflow>

لقد حقنت للتوّ أول service لك في component، مجهود رائع.
