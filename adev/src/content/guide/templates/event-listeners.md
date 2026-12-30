# إضافة مستمعي الأحداث

يدعم Angular تعريف مستمعي الأحداث (event listener) على عنصر (element) في الـ template بتحديد اسم الحدث (event) بين قوسين مع عبارة (statement) تُنفَّذ كلما وقع الحدث.

## الاستماع إلى الأحداث الأصلية {#listening-to-native-events}

عندما تريد إضافة مستمعي أحداث (event listener) إلى عنصر HTML (element)، ضع الحدث (event) بين قوسين `()`، مما يتيح لك تحديد عبارة (statement) المستمع.

```angular-ts
@Component({
  template: `
    <input type="text" (keyup)="updateField()" />
  `,
  ...
})
export class App{
  updateField(): void {
    console.log('Field is updated!');
  }
}
```

في هذا المثال، يستدعي Angular الدالة `updateField` في كل مرة يُصدر فيها العنصر `<input>` حدث `keyup`.

يمكنك إضافة مستمعين لأي أحداث أصلية، مثل: `click` و`keydown` و`mouseover` وغيرها. ولمعرفة المزيد، اطّلع على [كل الأحداث المتاحة للعناصر على MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element#events).

## الوصول إلى معامل الحدث {#accessing-the-event-argument}

في كل مستمع أحداث (event listener) في الـ template، يوفر Angular متغيرًا (variable) باسم `$event` يحتوي على مرجع إلى كائن (object) الحدث.

```angular-ts
@Component({
  template: `
    <input type="text" (keyup)="updateField($event)" />
  `,
  ...
})
export class App {
  updateField(event: KeyboardEvent): void {
    console.log(`The user pressed: ${event.key}`);
  }
}
```

## استخدام معدِّلات المفاتيح {#using-key-modifiers}

عندما تريد التقاط أحداث (event) لوحة مفاتيح لمفتاح محدد، قد تكتب شيفرة مثل التالية:

```angular-ts
@Component({
  template: `
    <input type="text" (keyup)="updateField($event)" />
  `,
  ...
})
export class App {
  updateField(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      console.log('The user pressed enter in the text field.');
    }
  }
}
```

لكن لأن هذا سيناريو شائع، يتيح لك Angular تصفية الأحداث بتحديد مفتاح معين باستخدام محرف النقطة (`.`). وبذلك يمكن تبسيط الشيفرة إلى:

```angular-ts
@Component({
  template: `
    <input type="text" (keyup.enter)="updateField($event)" />
  `,
  ...
})
export class App{
  updateField(event: KeyboardEvent): void {
    console.log('The user pressed enter in the text field.');
  }
}
```

يمكنك أيضًا إضافة معدِّلات مفاتيح إضافية:

```angular-html
<!-- Matches shift and enter -->
<input type="text" (keyup.shift.enter)="updateField($event)" />
```

يدعم Angular المعدِّلات `alt` و`control` و`meta` و`shift`.

يمكنك تحديد المفتاح (key) أو الرمز (code) الذي تريد ربطه بأحداث لوحة المفاتيح. والحقلان key وcode جزء أصلي من كائن (object) حدث لوحة المفاتيح في المتصفح. وافتراضيًا، يفترض الـ event binding أنك تريد استخدام [قيم Key لأحداث لوحة المفاتيح](https://developer.mozilla.org/docs/Web/API/UI_Events/Keyboard_event_key_values).

يتيح لك Angular أيضًا تحديد [قيم Code لأحداث لوحة المفاتيح](https://developer.mozilla.org/docs/Web/API/UI_Events/Keyboard_event_code_values) بتوفير اللاحقة المدمجة `code`.

```angular-html
<!-- Matches alt and left shift -->
<input type="text" (keydown.code.alt.shift.shiftleft)="updateField($event)" />
```

يفيد ذلك في معالجة أحداث لوحة المفاتيح بشكل متسق عبر أنظمة التشغيل المختلفة. فمثلًا، عند استخدام مفتاح Alt على أجهزة macOS، تُبلغ خاصية `key` عن المفتاح بناءً على المحرف بعد أن يعدّله مفتاح Alt. وهذا يعني أن تركيبة مثل Alt + S تُبلغ عن قيمة `key` هي `'ß'`. أما خاصية `code` فتقابل الزر الفعلي أو الافتراضي المضغوط، لا المحرف الناتج.

## الاستماع إلى الأحداث على الأهداف العامة {#listening-on-global-targets}

يمكن استخدام أسماء الأهداف العامة بادئةً للحدث (event). والأهداف العامة الثلاثة المدعومة هي `window` و`document` و`body`.

```angular-ts
@Component({
  /* ... */
  host: {
    '(window:click)': 'onWindowClick()',
    '(document:click)': 'onDocumentClick()',
    '(body:click)': 'onBodyClick()',
  },
})
export class MyView {}
```

## منع السلوك الافتراضي للحدث {#preventing-event-default-behavior}

إذا كان من المفترض أن يحل معالج الحدث (event handler) لديك محل سلوك المتصفح الأصلي، فيمكنك استخدام [الدالة `preventDefault`](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault) الخاصة بكائن (object) الحدث:

```angular-ts
@Component({
  template: `
    <a href="#overlay" (click)="showOverlay($event)">
  `,
  ...
})
export class App{
  showOverlay(event: PointerEvent): void {
    event.preventDefault();
    console.log('Show overlay without updating the URL!');
  }
}
```

إذا كانت قيمة عبارة (statement) معالج الحدث هي `false`، فإن Angular يستدعي `preventDefault()` تلقائيًا، على غرار [سمات (attribute) معالجات الأحداث الأصلية](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes#event_handler_attributes). _يُفضَّل دائمًا استدعاء `preventDefault` صراحةً_، لأن هذا النهج يجعل قصد الشيفرة واضحًا.

## توسيع معالجة الأحداث {#extend-event-handling}

نظام الأحداث (event) في Angular قابل للتوسيع عبر plugins مخصصة للأحداث تُسجَّل باستخدام الـ injection token `EVENT_MANAGER_PLUGINS`.

### تنفيذ plugin للأحداث {#implementing-event-plugin}

لإنشاء plugin مخصص للأحداث (event)، وسّع الصنف `EventManagerPlugin` ونفّذ الدوال المطلوبة.

```ts
import {Injectable} from '@angular/core';
import {EventManagerPlugin} from '@angular/platform-browser';

@Injectable()
export class DebounceEventPlugin extends EventManagerPlugin {
  constructor() {
    super(document);
  }

  // Define which events this plugin supports
  override supports(eventName: string) {
    return /debounce/.test(eventName);
  }

  // Handle the event registration
  override addEventListener(element: HTMLElement, eventName: string, handler: Function) {
    // Parse the event: e.g., "click.debounce.500"
    // event: "click", delay: 500
    const [event, , delay = '300'] = eventName.split('.');

    let timeoutId: ReturnType<typeof setTimeout>;

    const listener = (e: Event) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        handler(e);
      }, Number(delay));
    };

    element.addEventListener(event, listener);

    // Return cleanup function
    return () => {
      clearTimeout(timeoutId);
      element.removeEventListener(event, listener);
    };
  }
}
```

سجّل الـ plugin المخصص باستخدام الـ token `EVENT_MANAGER_PLUGINS` في الـ providers الخاصة بتطبيقك:

```ts
import {bootstrapApplication, EVENT_MANAGER_PLUGINS} from '@angular/platform-browser';
import {App} from './app';
import {DebounceEventPlugin} from './debounce-event-plugin';

bootstrapApplication(App, {
  providers: [
    {
      provide: EVENT_MANAGER_PLUGINS,
      useClass: DebounceEventPlugin,
      multi: true,
    },
  ],
});
```

بعد التسجيل، يمكنك استخدام صياغة (syntax) أحداثك المخصصة في الـ templates، وكذلك مع خاصية `host`:

```angular-ts
@Component({
  template: `
    <input
      type="text"
      (input.debounce.500)="onSearch($event.target.value)"
      placeholder="Search..."
    />
  `,
  ...
})
export class Search {
 onSearch(query: string): void {
    console.log('Searching for:', query);
  }
}
```

```ts
@Component({
  ...,
  host: {
    '(click.debounce.500)': 'handleDebouncedClick()',
  },
})
export class AwesomeCard {
  handleDebouncedClick(): void {
   console.log('Debounced click!');
  }
}
```
