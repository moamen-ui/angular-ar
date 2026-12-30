# اختبار الـ pipes

يمكنك اختبار [الـ pipes](guide/templates/pipes) دون أدوات الاختبار الخاصة بـ Angular.

## اختبار `TitleCasePipe` {#testing-the-titlecasepipe}

لصنف (class) الـ pipe دالة واحدة هي `transform`، وهي تعالج قيمة الإدخال لتنتج منها قيمة إخراج محوَّلة.
ونادرًا ما يتفاعل تنفيذ `transform` مع الـ DOM.
ولا تعتمد معظم الـ pipes على Angular إلا في الـ metadata الخاص بـ `@Pipe` وفي واجهة (interface).

لننظر إلى `TitleCasePipe` الذي يجعل الحرف الأول من كل كلمة حرفًا كبيرًا.
وهذا تنفيذ له باستخدام تعبير نمطي (regular expression).

```ts
import {Pipe, PipeTransform} from '@angular/core';

@Pipe({name: 'titlecase', pure: true})
/** Transform to Title Case: uppercase the first letter of the words in a string. */
export class TitleCasePipe implements PipeTransform {
  transform(input: string): string {
    return input.length === 0
      ? ''
      : input.replace(/\w\S*/g, (txt) => txt[0].toUpperCase() + txt.slice(1).toLowerCase());
  }
}
```

كل ما يستخدم تعبيرًا نمطيًا يستحق اختبارًا دقيقًا. يمكنك استخدام أساليب اختبار الوحدة المعتادة لاستكشاف الحالات المتوقعة والحالات الحدّية.

```ts
describe('TitleCasePipe', () => {
  // This pipe is a pure, stateless function so no need for BeforeEach
  const pipe = new TitleCasePipe();

  it('transforms "abc" to "Abc"', () => {
    expect(pipe.transform('abc')).toBe('Abc');
  });

  it('transforms "abc def" to "Abc Def"', () => {
    expect(pipe.transform('abc def')).toBe('Abc Def');
  });

  // ... more tests ...
});
```

## كتابة اختبارات DOM لدعم اختبار الـ pipe {#writing-dom-tests-to-support-a-pipe-test}

هذه اختبارات للـ pipe _بمعزل عن غيره_.
فهي لا تستطيع أن تخبرك إن كان `TitleCasePipe` يعمل على النحو الصحيح عند تطبيقه في الـ components الخاصة بالتطبيق.

فكّر في إضافة اختبارات للـ components مثل هذا الاختبار:

```ts
it('should convert hero name to Title Case', async () => {
  // get the name's input and display elements from the DOM
  const hostElement: HTMLElement = harness.routeNativeElement!;
  const nameInput: HTMLInputElement = hostElement.querySelector('input')!;
  const nameDisplay: HTMLElement = hostElement.querySelector('span')!;

  // simulate user entering a new name into the input box
  nameInput.value = 'quick BROWN  fOx';

  // Dispatch a DOM event so that Angular learns of input value change.
  nameInput.dispatchEvent(new Event('input'));

  // Wait for Angular to update the display binding through the title pipe
  await harness.fixture.whenStable();

  expect(nameDisplay.textContent).toBe('Quick Brown  Fox');
});
```
