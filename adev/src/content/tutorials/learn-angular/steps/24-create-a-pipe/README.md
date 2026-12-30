# إنشاء pipe مخصص

يمكنك إنشاء pipes مخصصة في Angular لتلائم احتياجاتك في تحويل البيانات.

NOTE: تعرّف على المزيد حول [إنشاء pipes مخصصة في الدليل المفصّل](/guide/templates/pipes#creating-custom-pipes).

في هذا النشاط، ستنشئ pipe مخصصًا وتستخدمه في الـ template.

<hr>

الـ pipe صنف (class) في TypeScript يحمل الـ decorator `@Pipe`. إليك مثالًا:

```ts
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'star',
})
export class StarPipe implements PipeTransform {
  transform(value: string): string {
    return `⭐️ ${value} ⭐️`;
  }
}
```

يقبل `StarPipe` قيمة نصية ويُرجع ذلك النص محاطًا بالنجوم. لاحظ أن:

- الاسم الوارد في إعدادات الـ decorator `@Pipe` هو ما سيُستخدم في الـ template
- الدالة `transform` هي الموضع الذي تضع فيه منطقك

حسنًا، حان دورك لتجرّب ذلك — ستنشئ `ReversePipe`:

<docs-workflow>

<docs-step title="أنشئ `ReversePipe` {#create-the-reversepipe}">

في `reverse.pipe.ts`، أضف الـ decorator `@Pipe` إلى الصنف `ReversePipe` وقدّم الإعدادات التالية:

```ts
@Pipe({
  name: 'reverse'
})
```

</docs-step>

<docs-step title="نفّذ الدالة `transform` {#implement-the-transform-function}">

أصبح الصنف `ReversePipe` الآن pipe. حدّث الدالة `transform` لإضافة منطق العكس:

```ts {highlight:[3,4,5,6,7,8,9]}
export class ReversePipe implements PipeTransform {
  transform(value: string): string {
    let reverse = '';

    for (let i = value.length - 1; i >= 0; i--) {
      reverse += value[i];
    }

    return reverse;
  }
}
```

</docs-step>

<docs-step title="استخدم `ReversePipe` في الـ template {#use-the-reversepipe-in-the-template}">
بعد تنفيذ منطق الـ pipe، تبقى الخطوة الأخيرة وهي استخدامه في الـ template. في `app.ts`، ضمّن الـ pipe في الـ template وأضفه إلى استيرادات الـ component:

```angular-ts {highlight:[3,4]}
@Component({
  ...
  template: `Reverse Machine: {{ word | reverse }}`,
  imports: [ReversePipe]
})
```

</docs-step>

</docs-workflow>

وبهذا تكون قد أنجزت المهمة. تهانينا على إكمال هذا النشاط. أصبحت تعرف الآن كيف تستخدم الـ pipes، بل وكيف تنفّذ pipes مخصصة خاصة بك.
