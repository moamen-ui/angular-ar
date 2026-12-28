# إنشاء أنبوب مخصص

يمكنك إنشاء أنابيب (pipes) مخصصة في Angular لتلائم احتياجاتك في تحويل البيانات.

NOTE: تعرّف على المزيد حول [إنشاء أنابيب مخصصة في الدليل المفصّل](/guide/templates/pipes#creating-custom-pipes).

في هذا النشاط، ستنشئ أنبوبًا مخصصًا وتستخدمه في قالبك (template).

<hr>

الأنبوب صنف (class) في TypeScript مزوّد بالمزخرِف (decorator) `@Pipe`. إليك مثالًا:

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

- الاسم الوارد في إعدادات المزخرِف `@Pipe` هو ما سيُستخدم في القالب
- الدالة `transform` هي الموضع الذي تضع فيه منطقك

حسنًا، حان دورك لتجرّب ذلك — ستنشئ `ReversePipe`:

<docs-workflow>

<docs-step title="أنشئ `ReversePipe` {#create-the-reversepipe}">

في `reverse.pipe.ts`، أضف المزخرِف `@Pipe` إلى الصنف `ReversePipe` وقدّم الإعدادات التالية:

```ts
@Pipe({
  name: 'reverse'
})
```

</docs-step>

<docs-step title="نفّذ الدالة `transform` {#implement-the-transform-function}">

أصبح الصنف `ReversePipe` الآن أنبوبًا. حدّث الدالة `transform` لإضافة منطق العكس:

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

<docs-step title="استخدم `ReversePipe` في القالب {#use-the-reversepipe-in-the-template}">
بعد تنفيذ منطق الأنبوب، تبقى الخطوة الأخيرة وهي استخدامه في القالب. في `app.ts`، ضمّن الأنبوب في القالب وأضفه إلى استيرادات المكوّن (component):

```angular-ts {highlight:[3,4]}
@Component({
  ...
  template: `Reverse Machine: {{ word | reverse }}`,
  imports: [ReversePipe]
})
```

</docs-step>

</docs-workflow>

وبهذا تكون قد أنجزت المهمة. تهانينا على إكمال هذا النشاط. أصبحت تعرف الآن كيف تستخدم الأنابيب، بل وكيف تنفّذ أنابيبك المخصصة.
