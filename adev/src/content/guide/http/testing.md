# اختبار الطلبات

كما هو الحال مع أي dependency خارجي، يجب أن تعمل mock للـ HTTP backend حتى تتمكن اختباراتك من محاكاة التفاعل مع خادم (server) بعيد. توفر المكتبة `@angular/common/http/testing` أدوات لالتقاط الطلبات (request) التي يرسلها التطبيق، وإجراء تأكيدات عليها، وعمل mock للاستجابات (response) لمضاهاة سلوك الـ backend لديك.

صُممت مكتبة الاختبار لنمط ينفذ فيه التطبيق الشيفرة ويرسل الطلبات أولًا. ثم يتوقع الاختبار أن طلبات معينة قد أُرسلت أو لم تُرسل، ويجري تأكيدات على تلك الطلبات، وأخيرًا يقدم الاستجابات عبر "تفريغ" (flush) كل طلب متوقع.

وأخيرًا، يمكن للاختبارات التحقق من أن التطبيق لم يرسل أي طلبات غير متوقعة.

## الإعداد للاختبار {#setup-for-testing}

لبدء اختبار استخدام `HttpClient`، اضبط `TestBed` وأضف `provideHttpClientTesting()` إلى إعداد اختبارك. توفر بيئة اختبار Angular الصنف `HttpClient`، وتضبطه `provideHttpClientTesting()` ليستخدم backend اختباريًا بدلًا من الشبكة الحقيقية. كما توفر `HttpTestingController` الذي ستستخدمه للتفاعل مع الـ backend الاختباري، ووضع التوقعات حول الطلبات (request) المُرسلة، وتفريغ الاستجابات (response) لتلك الطلبات. يمكن حقن (inject) `HttpTestingController` من `TestBed` بعد ضبطه.

```ts
TestBed.configureTestingModule({
  providers: [
    // ... other test providers
    provideHttpClientTesting(),
  ],
});

const httpTesting = TestBed.inject(HttpTestingController);
```

والآن عندما ترسل اختباراتك طلبات، ستصل إلى الـ backend الاختباري بدلًا من العادي. يمكنك استخدام `httpTesting` لإجراء تأكيدات على تلك الطلبات.

### ضبط `HttpClient` في الاختبارات {#configuring-httpclient-in-tests}

إذا احتاج اختبار إلى ضبط ميزات `HttpClient`، مثل الـ interceptors، فأضف `provideHttpClient(...)` قبل `provideHttpClientTesting()`.
IMPORTANT: تذكّر أن توفر `provideHttpClient()` **قبل** `provideHttpClientTesting()`، لأن `provideHttpClientTesting()` ستستبدل أجزاءً من `provideHttpClient()`. قد يؤدي عكس الترتيب إلى تعطيل اختباراتك.

```ts
TestBed.configureTestingModule({
  providers: [provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()],
});
```

## توقع الطلبات والرد عليها {#expecting-and-answering-requests}

على سبيل المثال، يمكنك كتابة اختبار يتوقع حدوث طلب (request) GET ويقدم استجابة (response) mock:

```ts
TestBed.configureTestingModule({
  providers: [ConfigService, provideHttpClientTesting()],
});

const httpTesting = TestBed.inject(HttpTestingController);

// Load `ConfigService` and request the current configuration.
const service = TestBed.inject(ConfigService);
const config$ = service.getConfig<Config>();

// `firstValueFrom` subscribes to the `Observable`, which makes the HTTP request,
// and creates a `Promise` of the response.
const configPromise = firstValueFrom(config$);

// At this point, the request is pending, and we can assert it was made
// via the `HttpTestingController`:
const req = httpTesting.expectOne('/api/config', 'Request to load the configuration');

// We can assert various properties of the request if desired.
expect(req.request.method).toBe('GET');

// Flushing the request causes it to complete, delivering the result.
req.flush(DEFAULT_CONFIG);

// We can then assert that the response was successfully delivered by the `ConfigService`:
expect(await configPromise).toEqual(DEFAULT_CONFIG);

// Finally, we can assert that no other requests were made.
httpTesting.verify();
```

NOTE: ستفشل `expectOne` إذا أرسل الاختبار أكثر من طلب واحد يطابق المعايير المحددة.

بدلًا من إجراء التأكيد على `req.method`، يمكنك استخدام صيغة موسعة من `expectOne` لمطابقة طريقة الطلب أيضًا:

```ts
const req = httpTesting.expectOne(
  {
    method: 'GET',
    url: '/api/config',
  },
  'Request to load the configuration',
);
```

HELPFUL: تطابق الـ APIs الخاصة بالتوقعات عنوان URL الكامل للطلبات، بما في ذلك أي query parameters.

الخطوة الأخيرة، وهي التحقق من عدم بقاء أي طلبات معلقة، شائعة بما يكفي لنقلها إلى خطوة `afterEach()`:

```ts
afterEach(() => {
  // Verify that none of the tests make any extra HTTP requests.
  TestBed.inject(HttpTestingController).verify();
});
```

## التعامل مع أكثر من طلب في وقت واحد {#handling-more-than-one-request-at-once}

إذا احتجت إلى الرد على طلبات (request) مكررة في اختبارك، فاستخدم الـ API `match()` بدلًا من `expectOne()`. فهو يأخذ الوسائط (argument) نفسها لكنه يُرجع مصفوفة (array) من الطلبات المطابقة. وبعد إرجاعها، تُستبعد هذه الطلبات من المطابقات اللاحقة، وتقع على عاتقك مسؤولية تفريغها والتحقق منها.

```ts
const allGetRequests = httpTesting.match({method: 'GET'});
for (const req of allGetRequests) {
  // Handle responding to each request.
}
```

## المطابقة المتقدمة {#advanced-matching}

تقبل جميع دوال (function) المطابقة دالة شرطية (predicate) لمنطق المطابقة المخصص:

```ts
// Look for one request that has a request body.
const requestsWithBody = httpTesting.expectOne((req) => req.body !== null);
```

تتأكد الدالة `expectNone` من عدم وجود أي طلبات (request) تطابق المعايير المحددة.

```ts
// Assert that no mutation requests have been issued.
httpTesting.expectNone((req) => req.method !== 'GET');
```

## اختبار معالجة الأخطاء {#testing-error-handling}

ينبغي أن تختبر استجابات تطبيقك عند فشل طلبات (request) HTTP.

### أخطاء الـ backend {#backend-errors}

لاختبار معالجة أخطاء الـ backend (عندما يُرجع الخادم (server) رمز حالة غير ناجح)، فرّغ الطلبات (request) باستجابة (response) خطأ تحاكي ما سيُرجعه الـ backend لديك عند فشل طلب.

```ts
const req = httpTesting.expectOne('/api/config');
req.flush('Failed!', {status: 500, statusText: 'Internal Server Error'});

// Assert that the application successfully handled the backend error.
```

### أخطاء الشبكة {#network-errors}

قد تفشل الطلبات (request) أيضًا بسبب أخطاء الشبكة، التي يبلّغ عنها `HttpClient` في صورة `HttpErrorResponse` تكون فيها قيمة `status` هي `0`. يمكن محاكاتها بالدالة `error()`، التي تغلّف `ProgressEvent` المعطى في استجابة (response) من هذا النوع:

```ts
const req = httpTesting.expectOne('/api/config');
req.error(new ProgressEvent('network error!'));

// Assert that the application successfully handled the network error.
```

## اختبار الـ interceptor {#testing-an-interceptor}

ينبغي أن تختبر أن الـ interceptors تعمل في الظروف المطلوبة.

على سبيل المثال، قد يكون مطلوبًا من تطبيق أن يضيف authentication token يولده service إلى كل طلب (request) صادر.
يمكن فرض هذا السلوك باستخدام interceptor:

```ts
export function authInterceptor(
  request: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> {
  const authService = inject(AuthService);

  const clonedRequest = request.clone({
    headers: request.headers.append('X-Authentication-Token', authService.getAuthToken()),
  });
  return next(clonedRequest);
}
```

ينبغي أن يعتمد إعداد `TestBed` لهذا الـ interceptor على الميزة `withInterceptors`.

```ts
TestBed.configureTestingModule({
  providers: [
    AuthService,
    // Testing one interceptor at a time is recommended.
    provideHttpClient(withInterceptors([authInterceptor])),
    provideHttpClientTesting(),
  ],
});
```

يمكن لـ `HttpTestingController` استرجاع نسخة الطلب التي يمكن بعد ذلك فحصها للتأكد من أن الطلب قد عُدّل.

```ts
const service = TestBed.inject(AuthService);
const http = TestBed.inject(HttpClient);

// Make an HTTP request.
const response = firstValueFrom(http.get('/api/config'));

const req = httpTesting.expectOne('/api/config');

expect(req.request.headers.get('X-Authentication-Token')).toEqual(service.getAuthToken());
```

يمكن تنفيذ interceptor مشابه باستخدام الـ interceptors المعتمدة على الأصناف (class):

```ts
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private authService = inject(AuthService);

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const clonedRequest = request.clone({
      headers: request.headers.append('X-Authentication-Token', this.authService.getAuthToken()),
    });
    return next.handle(clonedRequest);
  }
}
```

ولاختباره، ينبغي أن يكون إعداد `TestBed` هكذا بدلًا من السابق:

```ts
TestBed.configureTestingModule({
  providers: [
    AuthService,
    provideHttpClient(withInterceptorsFromDi()),
    provideHttpClientTesting(),
    // We rely on the HTTP_INTERCEPTORS token to register the AuthInterceptor as an HttpInterceptor
    {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true},
  ],
});
```
