# الـ interceptors

يدعم `HttpClient` شكلًا من الـ middleware يُعرف باسم _الـ interceptors_.

TLDR: الـ interceptors هي middleware تسمح بفصل الأنماط الشائعة المتعلقة بإعادة المحاولة والـ caching والتسجيل والمصادقة عن الطلبات (request) الفردية.

يدعم `HttpClient` نوعين من الـ interceptors: الدالّية (functional) والمعتمدة على الـ dependency injection (DI). نوصي باستخدام الـ interceptors الدالّية لأن سلوكها أسهل توقعًا، خصوصًا في الإعدادات المعقدة. تستخدم أمثلتنا في هذا الدليل الـ interceptors الدالّية، ونتناول [الـ interceptors المعتمدة على DI](#di-based-interceptors) في قسم خاص بها في النهاية.

## الـ interceptors {#interceptors}

الـ interceptors عمومًا دوال (function) يمكنك تشغيلها مع كل طلب (request)، ولها قدرات واسعة على التأثير في محتويات الطلبات والاستجابات (response) وفي تدفقها العام. يمكنك تثبيت عدة interceptors تشكّل سلسلة اعتراض يعالج فيها كل interceptor الطلب أو الاستجابة قبل تمريره إلى الـ interceptor التالي في السلسلة.

يمكنك استخدام الـ interceptors لتنفيذ مجموعة متنوعة من الأنماط الشائعة، مثل:

- إضافة ترويسات المصادقة إلى الطلبات الصادرة إلى API معين.
- إعادة محاولة الطلبات الفاشلة مع تراجع أسي (exponential backoff).
- حفظ الاستجابات في الـ cache لمدة من الزمن، أو حتى تُبطلها عمليات التعديل.
- تخصيص تحليل الاستجابات.
- قياس أزمنة استجابة الخادم (server) وتسجيلها.
- التحكم في عناصر (element) واجهة المستخدم، مثل مؤشر التحميل الدوار، أثناء تنفيذ عمليات الشبكة.
- تجميع الطلبات المرسلة ضمن إطار زمني معين وإرسالها دفعةً واحدة.
- إفشال الطلبات تلقائيًا بعد موعد نهائي أو مهلة قابلة للضبط.
- استطلاع الخادم دوريًا وتحديث النتائج.

## تعريف الـ interceptor {#defining-an-interceptor}

الشكل الأساسي للـ interceptor دالة (function) تستقبل الطلب (request) الصادر `HttpRequest` ودالة `next` تمثل خطوة المعالجة التالية في سلسلة الاعتراض.

على سبيل المثال، يسجل الـ interceptor `loggingInterceptor` هذا عنوان URL للطلب الصادر باستخدام `console.log` قبل تمرير الطلب:

```ts
export function loggingInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  console.log(req.url);
  return next(req);
}
```

لكي يعترض هذا الـ interceptor الطلبات فعليًا، يجب أن تهيّئ `HttpClient` لاستخدامه.

## إعداد الـ interceptors {#configuring-interceptors}

تصرّح بمجموعة الـ interceptors المراد استخدامها عند إعداد `HttpClient` عبر الـ dependency injection، وذلك باستخدام الميزة `withInterceptors`:

```ts
bootstrapApplication(App, {
  providers: [provideHttpClient(withInterceptors([loggingInterceptor, cachingInterceptor]))],
});
```

تُربط الـ interceptors التي تهيّئها في سلسلة بالترتيب الذي سردتها به في الـ providers. في المثال أعلاه، يعالج `loggingInterceptor` الطلب (request) ثم يمرره إلى `cachingInterceptor`.

### اعتراض أحداث الاستجابة {#intercepting-response-events}

يمكن للـ interceptor أن يحوّل الـ stream الخاص بـ `Observable` من أحداث `HttpEvent` الذي تُرجعه `next`، وذلك للوصول إلى الاستجابة (response) أو التعامل معها. وبما أن هذا الـ stream يتضمن جميع أحداث (event) الاستجابة، فقد يلزم فحص `.type` لكل حدث لتحديد كائن (object) الاستجابة النهائي.

```ts
export function loggingInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response) {
        console.log(req.url, 'returned a response with status', event.status);
      }
    }),
  );
}
```

TIP: تربط الـ interceptors الاستجاباتِ بطلباتها الصادرة بصورة طبيعية، لأنها تحوّل الـ stream الخاص بالاستجابة داخل إغلاق (closure) يلتقط كائن الطلب (request).

## تعديل الطلبات {#modifying-requests}

معظم جوانب نسخ `HttpRequest` و`HttpResponse` هي _immutable_، ولا يمكن للـ interceptors تعديلها مباشرةً. وبدلًا من ذلك، تُجري الـ interceptors التعديلات باستنساخ هذه الكائنات (object) باستخدام العملية `.clone()`، مع تحديد الخصائص (property) التي يجب تعديلها في النسخة الجديدة. وقد يتضمن ذلك إجراء تحديثات immutable على القيمة نفسها (مثل `HttpHeaders` أو `HttpParams`).

على سبيل المثال، لإضافة ترويسة إلى طلب (request):

```ts
const reqWithHeader = req.clone({
  headers: req.headers.set('X-New-Header', 'new header value'),
});
```

يتيح هذا الـ immutability لمعظم الـ interceptors أن تكون ثابتة الأثر (idempotent) إذا مُرِّر كائن `HttpRequest` نفسه إلى سلسلة الاعتراض عدة مرات. وقد يحدث ذلك لعدة أسباب، منها إعادة محاولة الطلب بعد فشله.

CRITICAL: متن الطلب أو الاستجابة (response) **غير** محمي من التعديلات العميقة. إذا كان لا بد للـ interceptor من تعديل المتن، فاحرص على التعامل مع تشغيله عدة مرات على الطلب نفسه.

## الـ dependency injection في الـ interceptors {#dependency-injection-in-interceptors}

تعمل الـ interceptors ضمن الـ _injection context_ الخاص بالـ injector الذي سجّلها، ويمكنها استخدام الـ API [`inject`](/api/core/inject) في Angular للحصول على الـ dependencies.

على سبيل المثال، افترض أن تطبيقًا يحتوي على service اسمه `AuthService` ينشئ الـ tokens الخاصة بالمصادقة للطلبات (request) الصادرة. يمكن للـ interceptor حقن هذا الـ service واستخدامه:

```ts
export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  // Inject the current `AuthService` and use it to get an authentication token:
  const authToken = inject(AuthService).getAuthToken();

  // Clone the request to add the authentication header.
  const newReq = req.clone({
    headers: req.headers.append('X-Authentication-Token', authToken),
  });
  return next(newReq);
}
```

## الـ metadata الخاص بالطلب والاستجابة {#request-and-response-metadata}

كثيرًا ما يكون من المفيد تضمين معلومات في الطلب (request) لا تُرسَل إلى الـ backend، بل هي مخصصة للـ interceptors. تحتوي كائنات `HttpRequest` على كائن `.context` يخزن هذا النوع من الـ metadata في صورة نسخة من `HttpContext`. يعمل هذا الكائن (object) كخريطة (map) محددة الأنواع، مفاتيحها من النوع `HttpContextToken`.

لتوضيح كيفية عمل هذا النظام، لنستخدم الـ metadata للتحكم في تفعيل الـ interceptor الخاص بالـ caching لطلب معين أو تعطيله.

### تعريف الـ context tokens {#defining-context-tokens}

لكي تسجّل في خريطة `.context` الخاصة بطلب (request) معين ما إذا كان على الـ interceptor الخاص بالـ caching حفظ ذلك الطلب في الـ cache، عرّف `HttpContextToken` جديدًا ليكون مفتاحًا:

```ts
export const CACHING_ENABLED = new HttpContextToken<boolean>(() => true);
```

تنشئ الدالة (function) المُمرَّرة القيمة الافتراضية للـ token للطلبات التي لم تعيّن له قيمة صراحةً. ويضمن استخدام دالة أن يحصل كل طلب على نسخته الخاصة إذا كانت قيمة الـ token كائنًا (object) أو مصفوفة (array).

### قراءة الـ token في الـ interceptor {#reading-the-token-in-an-interceptor}

يمكن للـ interceptor بعد ذلك قراءة الـ token، ثم اختيار تطبيق منطق الـ caching أو عدم تطبيقه بناءً على قيمته:

```ts
export function cachingInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  if (req.context.get(CACHING_ENABLED)) {
    // apply caching logic
    return ...;
  } else {
    // caching has been disabled for this request
    return next(req);
  }
}
```

### تعيين الـ context tokens عند إرسال طلب {#setting-context-tokens-when-making-a-request}

عند إرسال طلب (request) عبر الـ API الخاص بـ `HttpClient`، يمكنك تقديم قيم للـ tokens من النوع `HttpContextToken`:

```ts
const data$ = http.get('/sensitive/data', {
  context: new HttpContext().set(CACHING_ENABLED, false),
});
```

يمكن للـ interceptors قراءة هذه القيم من `HttpContext` الخاص بالطلب.

### سياق الطلب قابل للتغيير {#the-request-context-is-mutable}

على خلاف الخصائص (property) الأخرى لكائنات `HttpRequest`، فإن `HttpContext` المرتبط بها _قابل للتغيير_ (mutable). إذا غيّر interceptor سياق طلب (request) تُعاد محاولته لاحقًا، فسيلاحظ الـ interceptor نفسه تغيير السياق عند تشغيله مرة أخرى. ويفيد هذا في تمرير الحالة (state) بين محاولات إعادة متعددة عند الحاجة.

## الاستجابات المصطنعة {#synthetic-responses}

تكتفي معظم الـ interceptors باستدعاء المعالج `next` مع تحويل الطلب (request) أو الاستجابة (response)، لكن هذا ليس شرطًا حتميًا. يناقش هذا القسم عدة طرق يمكن للـ interceptor من خلالها تضمين سلوك أكثر تقدمًا.

لا يُشترط على الـ interceptors استدعاء `next`. فيمكنها بدلًا من ذلك أن تختار إنشاء الاستجابات بآلية أخرى، كأخذها من الـ cache أو إرسال الطلب عبر آلية بديلة.

يمكن إنشاء استجابة باستخدام الـ constructor `HttpResponse`:

```ts
const resp = new HttpResponse({
  body: 'response body',
});
```

## التعامل مع معلومات إعادة التوجيه {#working-with-redirect-information}

عندما يستخدم `HttpClient` الـ backend المبني على fetch، تتضمن الاستجابات (response) خاصية `redirected` تشير إلى ما إذا كانت الاستجابة ناتجة عن إعادة توجيه. تتوافق هذه الخاصية (property) مع مواصفة Fetch API الأصلية، ويمكن أن تفيد في الـ interceptors للتعامل مع حالات إعادة التوجيه.

يمكن للـ interceptor الوصول إلى معلومات إعادة التوجيه والتصرف بناءً عليها:

```ts
export function redirectTrackingInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response && event.redirected) {
        console.log('Request to', req.url, 'was redirected to', event.url);
        // Handle redirect logic - maybe update analytics, security checks, etc.
      }
    }),
  );
}
```

يمكنك أيضًا استخدام معلومات إعادة التوجيه لتنفيذ منطق شرطي في الـ interceptors:

```ts
export function authRedirectInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response && event.redirected) {
        // Check if we were redirected to a login page
        if (event.url?.includes('/login')) {
          // Handle authentication redirect
          handleAuthRedirect();
        }
      }
    }),
  );
}
```

## التعامل مع أنواع الاستجابة {#working-with-response-types}

عندما يستخدم `HttpClient` الـ backend المبني على fetch، تتضمن الاستجابات (response) خاصية `responseType` تشير إلى كيفية معالجة المتصفح للاستجابة بناءً على سياسات CORS ووضع الطلب (request). تتوافق هذه الخاصية (property) مع مواصفة Fetch API الأصلية، وتوفر معلومات قيّمة لتصحيح مشكلات CORS وفهم إمكانية الوصول (accessibility) إلى الاستجابة.

يمكن أن تأخذ خاصية `responseType` للاستجابة القيم التالية:

- `'basic'` - استجابة من الأصل نفسه مع إمكانية الوصول إلى جميع الترويسات
- `'cors'` - استجابة عبر الأصول مع ترويسات CORS مهيأة على نحو صحيح
- `'opaque'` - استجابة عبر الأصول دون CORS، وقد تكون الترويسات والمتن محدودة
- `'opaqueredirect'` - استجابة من طلب أُعيد توجيهه في الوضع no-cors
- `'error'` - حدث خطأ في الشبكة

يمكن للـ interceptor استخدام معلومات نوع الاستجابة لتصحيح مشكلات CORS ومعالجة الأخطاء:

```ts
export function responseTypeInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    tap((event) => {
      if (event.type === HttpEventType.Response) {
        // Handle different response types appropriately
        switch (event.responseType) {
          case 'opaque':
            // Limited access to response data
            console.warn('Limited response data due to CORS policy');
            break;
          case 'cors':
          case 'basic':
            // Full access to response data
            break;
          case 'error':
            // Handle network errors
            console.error('Network error in response');
            break;
        }
      }
    }),
  );
}
```

## الـ interceptors المعتمدة على DI {#di-based-interceptors}

يدعم `HttpClient` أيضًا الـ interceptors المعرَّفة في صورة أصناف injectable (class) والمهيأة عبر نظام DI. قدرات الـ interceptors المعتمدة على DI مطابقة لقدرات الـ interceptors الدالّية، لكن آلية تهيئتها مختلفة.

الـ interceptor المعتمد على DI صنف injectable ينفّذ الواجهة `HttpInterceptor`:

```ts
@Injectable()
export class LoggingInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, handler: HttpHandler): Observable<HttpEvent<any>> {
    console.log('Request URL: ' + req.url);
    return handler.handle(req);
  }
}
```

تُهيَّأ الـ interceptors المعتمدة على DI عبر multi-provider في الـ dependency injection:

```ts
bootstrapApplication(App, {
  providers: [
    provideHttpClient(
      // DI-based interceptors must be explicitly enabled.
      withInterceptorsFromDi(),
    ),

    {provide: HTTP_INTERCEPTORS, useClass: LoggingInterceptor, multi: true},
  ],
});
```

تعمل الـ interceptors المعتمدة على DI بالترتيب الذي سُجِّلت به الـ providers الخاصة بها. وفي تطبيق ذي إعداد DI واسع وهرمي، قد يكون توقع هذا الترتيب صعبًا جدًا.
