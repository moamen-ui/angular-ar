# حدود الأخطاء باستخدام `@boundary`

IMPORTANT: `@boundary` في مرحلة [معاينة للمطورين (developer preview)](reference/releases#developer-preview).

تدعم الـ templates في Angular حدود الأخطاء (error boundaries) لمعالجة أخطاء وقت التشغيل (runtime) التي تقع أثناء العرض والـ change detection معالجةً سلسة.

تمنع حدود الأخطاء أن يؤدي إخفاق component واحد إلى انهيار التطبيق بأكمله، وتوفر طريقة لعرض واجهة مستخدم احتياطية للمستخدم.

## التقاط الأخطاء باستخدام `@boundary` و`@error` {#catching-errors-with-boundary-and-error}

تغلّف كتلة `@boundary` قسمًا من الـ template. فإذا رمى أي component أو directive داخل هذا الحد خطأً أثناء التهيئة أو الـ change detection، فإن إطار العمل (framework) يلتقط الخطأ ويعرض كتلة `@error` بدلًا من ذلك.

```angular-html
@boundary {
  <app-risky-component />
} @error {
  <p>Something went wrong!</p>
}
```

## الوصول إلى كائن الخطأ {#accessing-the-error-object}

يمكنك الوصول إلى الخطأ الملتقط عبر المتغير (variable) الضمني `$error`:

```angular-html
@boundary {
  <app-risky-component />
} @error {
  <p>Error occurred: {{ $error.message }}</p>
}
```

## إعادة ضبط الحد {#resetting-the-boundary}

يمكنك محاولة إعادة عرض محتوى `@boundary` باستدعاء الدالة (function) الضمنية `$reset` داخل كتلة `@error`. وعند استدعائها، تعيد ضبط حالة (state) الحد وتحاول عرض المحتوى الأصلي من جديد.

```angular-html
@boundary {
  <app-flaky-component />
} @error {
  <p>Loading failed.</p>
  <button (click)="$reset()">Try again</button>
}
```

## معالجة الأخطاء المشروطة باستخدام `when` {#conditional-error-handling-with-when}

يمكنك استخدام عبارات `when` لمعالجة أنواع محددة من الأخطاء بشروط، مما يتيح لك توفير واجهات مستخدم احتياطية مختلفة. ويقيّم Angular هذا الشرط عندما يلتقط خطأً.

```angular-html
@boundary {
  <app-chart-dashboard />
} @error (let err; reset = $reset; when isRenderError(err)) {
  <p>Network issue. Check your connection.</p>
  <button (click)="reset()">Retry</button>
} @error {
  <p>An unexpected error occurred: {{ $error.message }}</p>
}
```

رتّب كتل `@error` من الأكثر تحديدًا إلى الأقل تحديدًا، لأن Angular يقيّم عبارات `when` بالترتيب ويستخدم أول عبارة قيمتها true. وتعمل كتلة `@error` الأخيرة التي ليس فيها عبارة `when` بديلًا احتياطيًا يلتقط كل ما تبقى.

## التكامل مع معالج الأخطاء العام {#global-error-handler-integration}

عندما يلتقط أحد الحدود خطأً، يظل بإمكان Angular إخطار `ErrorHandler` العام. ويمكنك تنفيذ الـ hook الاختياري `onViewError` في `ErrorHandler` المخصص لديك لتسجيل هذه الأخطاء الملتقطة في خدمة تتبع الأخطاء التي تستخدمها.

```ts
@Injectable()
export class MyErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    // Handle uncaught errors
  }

  onViewError(error: Error, details: ErrorDetails): void {
    // Handle errors caught by a @boundary
    console.warn('Caught by boundary:', details.boundary);
    myErrorTrackingService.log(error);
  }
}
```

IMPORTANT: إذا رمت كتلة `@error` نفسها خطأً، فإن الخطأ ينتشر إلى `@boundary` الخارجية التالية، وإلا فإن Angular يعامله على أنه خطأ غير معالَج في التطبيق.

## الـ content projection {#content-projection}

إذا كان الـ component يستخدم [الـ content projection](guide/components/content-projection)، فإن تغليف `<ng-content>` داخل `@boundary` لا يلتقط الأخطاء الصادرة عن المحتوى المُسقَط. فهذا المحتوى ينتمي إلى الـ view الذي يصرّح عنه، لا إلى الـ view الخاص بالـ component المستقبِل.

فمثلًا، الـ wrapper component الذي يحتوي على الـ template التالي لا يلتقط أخطاء الـ components المُسقَطة فيه:

```angular-html {avoid}
@boundary {
  <ng-content />
} @error {
  <p>Something went wrong!</p>
}
```

لالتقاط تلك الأخطاء، غلّف الـ wrapper component ومحتواه المُسقَط داخل `@boundary` في الـ template الأب (parent):

```angular-html {prefer}
@boundary {
  <app-wrapper>
    <app-risky-component />
  </app-wrapper>
} @error {
  <p>Something went wrong!</p>
}
```

## الـ views الديناميكية ومعالجة الأخطاء برمجيًا {#dynamic-views-and-programmatic-error-handling}

لا تقتصر معالجة الأخطاء على صياغة (syntax) الـ template. فإذا كنت تنشئ components أو views مضمّنة بشكل ديناميكي، يمكنك استخدام الخيار `onError` لمعالجة الأخطاء. راجع قسم [معالجة أخطاء العرض](guide/components/programmatic-rendering#handling-rendering-errors) في دليل العرض البرمجي لمزيد من المعلومات.
