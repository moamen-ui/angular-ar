# العمليات غير المتزامنة

تتطلب بعض عمليات التحقق (validation) بيانات من مصادر خارجية مثل الـ backend APIs أو خدمات الأطراف الثالثة. يوفّر Signal Forms دالتين للتحقق غير المتزامن: `validateHttp()` للتحقق المعتمد على HTTP، و`validateAsync()` للتحقق المخصص المعتمد على الـ resources.

## متى تستخدم التحقق غير المتزامن {#when-to-use-async-validation}

استخدم التحقق (validation) غير المتزامن عندما يتطلب منطق التحقق لديك بيانات خارجية. من الأمثلة الشائعة:

- **التحقق من عدم التكرار** - التأكد من أن أسماء المستخدمين أو عناوين البريد الإلكتروني غير موجودة مسبقًا
- **الاستعلام من قاعدة البيانات** - فحص القيم مقارنةً بالبيانات الموجودة على الخادم (server)
- **التحقق عبر API خارجي** - التحقق من العناوين أو الأرقام الضريبية أو غيرها من البيانات عبر خدمات أطراف ثالثة
- **قواعد العمل على الخادم** - تطبيق قواعد تحقق لا يستطيع التأكد منها إلا الخادم

لا تستخدم التحقق غير المتزامن للفحوص التي يمكنك تنفيذها بشكل متزامن (synchronous) على العميل (client). استخدم قواعد التحقق المتزامنة مثل `pattern()` أو `email()` أو `validate()` للتحقق من التنسيق وللقواعد الثابتة.

## كيف يعمل التحقق غير المتزامن {#how-async-validation-works}

لا يُنفَّذ التحقق (validation) غير المتزامن إلا بعد نجاح كل عمليات التحقق المتزامنة (synchronous). وأثناء تنفيذ التحقق، يُرجع الـ signal `pending()` الخاص بالحقل القيمة `true`. ويمكن للتحقق أن يوجّه الأخطاء إلى حقول محددة، كما تُلغى الطلبات (request) المعلّقة تلقائيًا عند تغيّر قيم الحقول.

إليك مثالًا يفحص مدى توفر اسم المستخدم:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, validateHttp, FormField} from '@angular/forms/signals';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `
    <form>
      <label>
        Username:
        <input [formField]="registrationForm.username" />
      </label>

      @if (registrationForm.username().pending()) {
        <span class="checking">Checking availability...</span>
      }
      @if (registrationForm.username().invalid()) {
        @for (error of registrationForm.username().errors(); track $index) {
          <span class="error">{{ error.message }}</span>
        }
      }
    </form>
  `,
})
export class Registration {
  registrationModel = signal({username: ''});

  registrationForm = form(this.registrationModel, (schemaPath) => {
    validateHttp(schemaPath.username, {
      request: ({value}) => {
        const username = value();
        return username ? `/api/users/check?username=${username}` : undefined;
      },
      onSuccess: (response: {available: boolean}) => {
        return response.available
          ? null
          : {
              kind: 'usernameTaken',
              message: 'Username is already taken',
            };
      },
      onError: (error) => {
        console.error('Validation request failed:', error);
        return {
          kind: 'serverError',
          message: 'Could not verify username availability',
        };
      },
    });
  });
}
```

يسير تدفق التحقق على النحو التالي:

1. يكتب المستخدم قيمة
2. تُنفَّذ قواعد التحقق المتزامنة أولًا
3. إذا فشل التحقق المتزامن، فلا يُنفَّذ التحقق غير المتزامن
4. إذا نجح التحقق المتزامن، يبدأ التحقق غير المتزامن وتصبح قيمة `pending()` هي `true`
5. يكتمل الطلب وتصبح قيمة `pending()` هي `false`
6. تُحدَّث الأخطاء بناءً على الاستجابة (response)

## التحقق عبر HTTP باستخدام validateHttp() {#http-validation-with-validatehttp}

توفر الدالة `validateHttp()` الشكل الأكثر شيوعًا للتحقق (validation) غير المتزامن. استخدمها عندما تحتاج إلى التحقق عبر REST API أو أي نقطة نهاية HTTP.

### دالة الطلب {#request-function}

تُرجع الدالة `request` إما سلسلة نصية (string) تمثل URL أو كائن `HttpResourceRequest`. أرجِع `undefined` لتخطي التحقق (validation):

```ts
import {Component, signal} from '@angular/core';
import {form, validateHttp, FormField} from '@angular/forms/signals';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `...`,
})
export class Registration {
  registrationModel = signal({username: ''});

  // Cache usernames that passed validation
  private validatedUsernames = new Set<string>();

  registrationForm = form(this.registrationModel, (schemaPath) => {
    validateHttp(schemaPath.username, {
      request: ({value}) => {
        const username = value();
        // Skip HTTP request if already validated
        if (this.validatedUsernames.has(username)) return undefined;

        return `/api/users/check?username=${username}`;
      },
      onSuccess: (response: {available: boolean}, {value}) => {
        if (response.available) {
          // Cache successful validations
          this.validatedUsernames.add(value());
          return null;
        }
        return {
          kind: 'usernameTaken',
          message: 'Username is already taken',
        };
      },
      onError: () => ({
        kind: 'serverError',
        message: 'Could not verify username',
      }),
    });
  });
}
```

لطلبات (request) POST أو الترويسات المخصصة، أرجِع كائن `HttpResourceRequest`:

```ts
request: ({value}) => ({
  url: '/api/validate',
  method: 'POST',
  body: {username: value()},
}) // prettier-ignore
```

### معالجا النجاح والخطأ {#success-and-error-handlers}

تستقبل الدالة `onSuccess` استجابة (response) HTTP وتُرجع أخطاء التحقق (validation)، أو `undefined` للقيم الصالحة:

```ts
onSuccess: (response: { valid: boolean; message?: string }) => {
  if (response.valid) return undefined;

  return {
    kind: 'invalid',
    message: response.message || 'Validation failed',
  };
} // prettier-ignore
```

أرجِع أخطاء متعددة عند الحاجة:

```ts
onSuccess: (response: { usernameTaken: boolean; profanity: boolean }) => {
  const errors = [];
  if (response.usernameTaken) {
    errors.push({
      kind: 'usernameTaken',
      message: 'Username taken',
    });
  }
  if (response.profanity) {
    errors.push({
      kind: 'profanity',
      message: 'Username contains inappropriate content',
    });
  }
  return errors.length > 0 ? errors : undefined;
} // prettier-ignore
```

يمكن تحديد نوع `onSuccess` إما مباشرةً في المعامل (parameter)، أو عبر الخاصية `parse` ضمن `options` في `validateHttp`.

```ts
onSuccess: (response: { usernameTaken: boolean; profanity: boolean }) => {
  // ...
} // prettier-ignore

// or

options: {
  parse: (response) => response as {usernameTaken: boolean; profanity: boolean},
},
onSuccess: (response) => {
  // ...
} // prettier-ignore
```

تعالج الدالة `onError` حالات فشل الطلب (request) مثل أخطاء الشبكة أو أخطاء HTTP:

```ts
onError: (error) => {
  console.error('Validation request failed:', error);
  return {
    kind: 'serverError',
    message: 'Could not verify. Please try again later.',
  };
} // prettier-ignore
```

### خيارات HTTP {#http-options}

خصّص طلب (request) HTTP بإرجاع كائن `HttpResourceRequest` من الدالة `request`:

```ts
import {HttpHeaders} from '@angular/common/http';
import {validateHttp} from '@angular/forms/signals';

validateHttp(schemaPath.field, {
  request: ({value}) => ({
    url: `/api/validate?value=${value()}`,
    headers: new HttpHeaders({
      Authorization: 'Bearer token',
    }),
    timeout: 5000,
  }),
  onSuccess: (response: {valid: boolean}) =>
    response.valid
      ? null
      : {
          kind: 'invalid',
          message: 'Invalid value',
        },
  onError: () => ({
    kind: 'requestFailed',
    message: 'Unable to reach server to validate.',
  }),
});
```

TIP: راجع [توثيق الـ API الخاص بـ `HttpResourceRequest`](api/common/http/HttpResourceRequest) للاطلاع على كل خصائص (property) الطلب المتاحة، و[توثيق الـ API الخاص بـ httpResource](api/common/http/httpResource) لمعرفة المعامل `options`.

## التحقق غير المتزامن المخصص باستخدام validateAsync() {#custom-async-validation-with-validateasync}

ينبغي لمعظم التطبيقات استخدام `validateHttp()` للتحقق (validation) غير المتزامن. فهي تتعامل مع طلبات (request) HTTP بأقل قدر من الإعداد وتغطي غالبية حالات الاستخدام.

أما `validateAsync()` فهي API أدنى مستوى تتيح لك مباشرةً اللبنة الأساسية (primitive) للـ resource في Angular. وهي تمنحك تحكمًا كاملًا لكنها تتطلب شيفرة أكثر وإلمامًا بالـ API الخاص بالـ resource في Angular.

لا تلجأ إلى `validateAsync()` إلا عندما تعجز `validateHttp()` عن تلبية احتياجاتك. من الأمثلة على ذلك:

- **التحقق دون HTTP** - اتصالات WebSocket أو استعلامات IndexedDB أو حسابات Web Worker
- **استراتيجيات caching مخصصة** - caching خاص بالتطبيق يتجاوز الـ memoization البسيط للنتائج
- **منطق إعادة محاولة معقد** - استراتيجيات تراجع (backoff) مخصصة أو إعادة محاولة مشروطة
- **الوصول المباشر إلى الـ resource** - عندما تحتاج إلى دورة حياة (lifecycle) الـ resource كاملة

### إنشاء قاعدة تحقق مخصصة {#creating-a-custom-validation-rule}

تتطلب الدالة `validateAsync()` أربع خصائص (property): `params` و`factory` و`onSuccess` و`onError`. تُرجع الدالة `params` المعاملات (parameter) الخاصة بالـ resource، بينما تنشئ `factory` الـ resource:

```ts
import {Component, inject, signal, resource, Signal} from '@angular/core';
import {form, validateAsync, FormField} from '@angular/forms/signals';
import {UsernameValidator} from './username-validator';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `...`,
})
export class Registration {
  registrationModel = signal({username: ''});

  private usernameValidator = inject(UsernameValidator);
  private cache = new Map<string, {available: boolean}>();

  // Custom resource factory with caching
  createUsernameResource = (usernameSignal: Signal<string | undefined>) => {
    return resource({
      params: () => usernameSignal(),
      loader: async ({params: username}) => {
        if (!username) return undefined;

        // Check cache first
        const cached = this.cache.get(username);
        if (cached !== undefined) return cached;

        // Use injected service for validation
        const result = await this.usernameValidator.checkAvailability(username);

        // Cache result
        this.cache.set(username, result);
        return result;
      },
    });
  };

  registrationForm = form(this.registrationModel, (schemaPath) => {
    validateAsync(schemaPath.username, {
      params: ({value}) => {
        const username = value();
        return username.length >= 3 ? username : undefined!;
      },
      factory: this.createUsernameResource,
      onSuccess: (result) => {
        return result?.available
          ? null
          : {
              kind: 'usernameTaken',
              message: 'Username taken',
            };
      },
      onError: (error) => {
        console.error('Validation failed:', error);
        return {
          kind: 'serverError',
          message: 'Could not verify username',
        };
      },
    });
  });
}
```

تُنفَّذ الدالة `params` عند كل تغيّر في القيمة. أرجِع `undefined` لتخطي التحقق (validation). أما الدالة `factory` فتُنفَّذ مرة واحدة أثناء الإعداد وتستقبل المعاملات على هيئة signal. ويتحدّث الـ resource تلقائيًا عند تغيّر المعاملات.

### استخدام الـ services المعتمدة على Observable {#using-observable-based-services}

إذا كان تطبيقك يحتوي على الـ services القائمة التي تُرجع Observables، فاستخدم `rxResource` من `@angular/core/rxjs-interop`:

```ts
import {Component, inject, signal, Signal} from '@angular/core';
import {rxResource} from '@angular/core/rxjs-interop';
import {form, validateAsync, FormField} from '@angular/forms/signals';
import {UsernameService} from './username-service';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `...`,
})
export class Registration {
  registrationModel = signal({username: ''});

  private usernameService = inject(UsernameService);

  private createUsernameResource = (usernameSignal: Signal<string | undefined>) => {
    return rxResource({
      params: () => usernameSignal(),
      stream: ({params: username}) => this.usernameService.checkUsername(username),
    });
  };

  registrationForm = form(this.registrationModel, (schemaPath) => {
    validateAsync(schemaPath.username, {
      params: ({value}) => value(),
      factory: this.createUsernameResource,
      onSuccess: (result) =>
        result?.available ? null : {kind: 'usernameTaken', message: 'Username taken'},
      onError: () => ({
        kind: 'serverError',
        message: 'Could not verify username',
      }),
    });
  });
}
```

تعمل الدالة `rxResource` مباشرةً مع الـ Observables وتتولى تنظيف الـ subscriptions تلقائيًا عند تغيّر قيمة الحقل.

## الـ debouncing {#debouncing}

تؤخّر القاعدة `debounce` لحظة اعتماد مُدخل المستخدم في الـ form model. يمكنك تصوّرها على أنها قاعدة تحتجز القيم إلى أن يتوقف المستخدم عن الكتابة مؤقتًا. وهذا مفيد عندما لا ينبغي للسلوك اللاحق أن يتفاعل مع كل ضغطة مفتاح، مثل الحسابات المشتقة المكلفة، أو التحقق (validation) الذي يومض بالأخطاء في منتصف الكلمة، أو مرشحات البحث التي يُعاد تطبيقها مع كل حرف.

أضف القاعدة `debounce` داخل الـ schema لتأخير وصول تغييرات واجهة حقل النموذج إلى نموذج البيانات. في أبسط صورها، تحتجز `debounce(path, ms)` كل تغيير في الواجهة لعدد المللي ثانية المحدد قبل كتابته في نموذج البيانات. وإذا حدث تغيير جديد خلال تلك المدة، يُعاد ضبط المؤقت.

يطبّق المثال التالي `debounce` و`validateHttp` على حقل اسم المستخدم لتأخير فحص توفر الاسم في نموذج التسجيل إلى أن يتوقف المستخدم عن الكتابة:

```angular-ts
import {Component, signal} from '@angular/core';
import {form, debounce, validateHttp, FormField} from '@angular/forms/signals';

@Component({
  selector: 'app-registration',
  imports: [FormField],
  template: `
    <label>
      Username:
      <input [formField]="registrationForm.username" />
    </label>

    @if (registrationForm.username().pending()) {
      <span class="checking">Checking availability...</span>
    }
  `,
})
export class Registration {
  registrationModel = signal({username: ''});

  registrationForm = form(this.registrationModel, (schemaPath) => {
    // Hold UI updates for 300 ms before writing to the model
    debounce(schemaPath.username, 300);

    // Runs against the debounced model value, not every keystroke
    validateHttp(schemaPath.username, {
      request: ({value}) => {
        const username = value();
        // Skip the request for blank values
        return username ? `/api/users/check?username=${username}` : undefined;
      },
      onSuccess: (response: {available: boolean}) =>
        response.available ? null : {kind: 'usernameTaken', message: 'Username is already taken'},
      onError: () => ({
        kind: 'serverError',
        message: 'Could not verify username availability',
      }),
    });
  });
}
```

مع debounce مقداره 300 مللي ثانية، لا يتحدّث نموذج البيانات ولا يُنفَّذ التحقق إلا بعد أن يتوقف المستخدم عن الكتابة مدة أطول من المدة المحددة. فمثلًا، كتابة "signal forms" دفعة واحدة سريعة تطلق طلب (request) تحقق واحدًا بدلًا من اثني عشر.

### لمس الحقل يدفع القيمة إلى نموذج البيانات {#touch-flushes-the-model}

بغض النظر عن مدة الـ debounce، يكتب إطار العمل (framework) قيمة `controlValue()` الخاصة بالحقل في نموذج البيانات فورًا عندما يصبح الحقل ملموسًا (touched). تصبح عناصر الإدخال الأصلية ملموسة عند فقدان التركيز (blur)، لذلك لا يضطر المستخدم الذي ينهي الكتابة وينتقل بمفتاح Tab إلى انتظار انتهاء مؤقت الـ debounce. ويمكن للـ controls المخصصة وسم الحقل بأنه ملموس استجابةً لأي حدث (event) تختاره.

في الحالة المعتادة، يهمّ هذا الأمر عند إرسال النموذج. فعندما ينقر المستخدم زر الإرسال، يفقد عنصر الإدخال الذي عليه التركيز تركيزه، فيصبح الحقل ملموسًا وتُدفع قيمته المؤجلة قبل تنفيذ معالج الإرسال (submission handler).

### الاعتماد عند فقدان التركيز فقط {#commit-only-on-blur}

ينبغي لبعض الحقول ألا تتحدّث إطلاقًا أثناء الكتابة، بل بعد أن ينتهي المستخدم من إدخال القيمة فقط. فمثلًا، إذا كان لديك مرشح بحث يُعاد تطبيقه مع كل تغيير، أو نموذج يطلق حالة (state) مشتقة مكلفة، فمن الأفضل غالبًا أن ينتظر نموذج البيانات حتى ينتهي المستخدم من الكتابة.

في مثل هذه الحالات، مرّر `'blur'` بدلًا من المدة لتأجيل كل التحديثات إلى أن يصبح الحقل ملموسًا:

```ts
form(this.registrationModel, (schemaPath) => {
  debounce(schemaPath.username, 'blur');
});
```

مع `'blur'`، يحتفظ نموذج البيانات بقيمته السابقة بينما يكتب المستخدم. فالتحقق (validation) المتزامن وغير المتزامن، والـ signals المشتقة، وأي قواعد تفاعلية تقرأ الحقل، كلها ترى القيمة السابقة إلى أن يصبح الحقل ملموسًا. ويحدث ذلك عادةً عندما يغادر المستخدم عنصر إدخال أصليًا، أو عندما يُبلغ control مخصص عن اللمس من تلقاء نفسه.

### منطق توقيت مخصص {#custom-timing-logic}

لمنطق التوقيت الذي لا يمكن التعبير عنه بمدة أو بـ `'blur'`، مرّر دالة `Debouncer`. تستقبل الدالة (function) سياق الحقل و[`AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal)، وتُرجع `Promise<void>` يُنجَز عندما ينبغي تحديث نموذج البيانات:

```ts
import {debounce, type Debouncer, form} from '@angular/forms/signals';

const shorterWhenLonger: Debouncer<string> = ({value}, abortSignal) => {
  // Shorter queries get a longer delay since the user is likely still typing.
  const ms = value().length < 3 ? 500 : 200;
  return new Promise((resolve) => {
    const timeoutId = setTimeout(resolve, ms);
    // Abort fires when this field is touched or its value changes, so the pending timer is cleared
    abortSignal.addEventListener(
      'abort',
      () => {
        clearTimeout(timeoutId);
        resolve();
      },
      {once: true},
    );
  });
};

const registrationForm = form(registrationModel, (schemaPath) => {
  debounce(schemaPath.username, shorterWhenLonger);
});
```

تنطلق `abortSignal` عندما يصبح الحقل ملموسًا، أو عندما تتغيّر قيمته قبل أن ينتهي الـ debounce. حُلّ الـ promise عند الإلغاء (abort) كي يحرر الـ debouncer أي مؤقتات معلّقة. يكتب إطار العمل (framework) القيمة المعلّقة في نموذج البيانات عند اللمس، ويتجاهلها عند وصول قيمة أحدث. راجع [مرجع الـ API الخاص بـ `debounce`](api/forms/signals/debounce) للاطلاع على التوقيع الكامل لـ `Debouncer`.

### تطبيق الـ debounce على validator غير متزامن واحد {#debouncing-a-single-async-validator}

تحتجز القاعدة `debounce` كل ردود الفعل على الحقل، من التحقق (validation) المتزامن إلى الـ signals المشتقة إلى التحقق غير المتزامن. غير أنك تريد أحيانًا العكس: أن تعمل الـ validators المتزامنة الخفيفة مثل `required` أو `email` فورًا لتقديم ملاحظات لحظية، بينما ينتظر الاستدعاء غير المتزامن المكلف وحده حتى يتوقف المستخدم عن الكتابة. تقبل كل من `validateHttp()` و`validateAsync()` [خيار `debounce`](api/forms/signals/validateAsync) خاصًا بها يضبط وتيرة ذلك الـ validator فقط:

```ts
form(this.registrationModel, (schemaPath) => {
  validateHttp(schemaPath.username, {
    // Throttles only this HTTP call
    debounce: 300,
    request: ({value}) => {
      const username = value();
      // Skip the request for blank values
      return username ? `/api/users/check?username=${username}` : undefined;
    },
    onSuccess: (response: {available: boolean}) =>
      response.available ? null : {kind: 'usernameTaken', message: 'Username is already taken'},
    onError: () => ({
      kind: 'serverError',
      message: 'Could not verify username availability',
    }),
  });
});
```

يظل نموذج البيانات يتحدّث مع كل ضغطة مفتاح، وتظل أي قواعد أخرى مرتبطة بالحقل تتفاعل فورًا. طلب (request) HTTP وحده هو الذي يُطبَّق عليه الـ debounce: فكل تغيير ينتظر 300 مللي ثانية من الهدوء قبل الإطلاق، لذا لا يخرج الطلب إلا بعد أن يتوقف المستخدم عن الكتابة.

اختر بين المستويين بحسب النطاق المطلوب:

| الخيار                                                        | متى تستخدمه                                                                                                                          |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| القاعدة `debounce()`                                          | عندما ينبغي للتحقق المتزامن والحالة المشتقة والإرسال أن تنتظر كلها اعتماد الحقل. أي ألا يتفاعل الحقل بأكمله أثناء الكتابة.          |
| `validateHttp({ debounce })` أو `validateAsync({ debounce })` | عندما ينبغي للـ validators المتزامنة الخفيفة تقديم ملاحظات فورية، بينما تنتظر الاستدعاءات غير المتزامنة المكلفة توقف المستخدم مؤقتًا.  |

يقبل الخياران كلاهما مدة بالمللي ثانية. لكن الـ callbacks الخاصة بالتوقيت المخصص تختلف بينهما: فالقاعدة على مستوى النموذج تأخذ `Debouncer`، أما الخيار على مستوى الـ validator فيأخذ `DebounceTimer` من `@angular/core`. ولا يمكن استخدام أحد التوقيعين مكان الآخر.

## تركيب الـ resources في التحقق غير المتزامن باستخدام factory {#composing-resources-in-async-validation-with-a-factory}

يغطي [خيار `debounce`](api/forms/signals/validateAsync) المدمج ضبط الوتيرة، لكن `validateAsync()` تتيح نقطة تركيب أعمق: الدالة `factory`. تستقبل الدالة (function) المعاملات على هيئة signal وتُرجع resource. وبين هاتين النقطتين، لك حرية تركيب ما تحتاج إليه.

في أبسط صورها، تغلّف الدالة `factory` resource واحدًا. فيمكن أن يكون فحص توفر اسم المستخدم دالة (method) في صنف (class) الـ component، ثم يُربط بـ `validateAsync` بالإشارة إلى الدالة:

```ts
export class Registration {
  registrationModel = signal({username: ''});
  private usernameValidator = inject(UsernameValidator);

  // Factory function
  checkUsernameAvailable = (username: Signal<string | undefined>) =>
    resource({
      params: () => username(),
      loader: async ({params: name}) => this.usernameValidator.checkAvailability(name),
    });

  registrationForm = form(this.registrationModel, (schemaPath) => {
    validateAsync(schemaPath.username, {
      params: ({value}) => {
        const username = value();
        // Skip validation for short usernames
        return username.length >= 3 ? username : undefined!;
      },
      debounce: 300,
      // Reference to the factory defined above
      factory: this.checkUsernameAvailable,
      onSuccess: (result) =>
        result?.available ? null : {kind: 'usernameTaken', message: 'Username taken'},
      onError: () => ({kind: 'serverError', message: 'Could not verify'}),
    });
  });
}
```

يُرجع الـ callback `params` القيمة `undefined` لأسماء المستخدمين القصيرة، للدلالة على أنه ينبغي تخطي التحقق (validation). ومع تطبيق `debounce: 300`، ينتظر الـ resource حتى يتوقف المستخدم عن الكتابة مدة 300 مللي ثانية قبل التصرف بناءً على كل تغيير. ثم يشغّل دالة التحميل (loader) لأسماء المستخدمين الصالحة، ويبقى خاملًا عندما تستقر القيمة بعد الـ debounce على `undefined`.

### الجمع بين الـ debounce ومنطق إضافي {#combining-debounce-with-additional-logic}

عندما تحتاج إلى منطق يتجاوز الـ debounce البسيط بمدة محددة، استخدم دالة factory مخصصة لدمج الـ debounce مع ذلك المنطق. ومن الحالات الشائعة الـ caching للاستجابات التي جرى التحقق (validation) منها. فمثلًا، بعد أن يؤكد الخادم (server) اسم مستخدم، لا تحتاج إلى السؤال عنه مجددًا مع ضغطات المفاتيح اللاحقة التي تعود إلى القيمة نفسها.

```ts
export class Registration {
  registrationModel = signal({username: ''});
  private usernameValidator = inject(UsernameValidator);

  registrationForm = form(this.registrationModel, (schemaPath) => {
    validateAsync(schemaPath.username, {
      params: ({value}) => {
        const username = value();
        return username.length >= 3 ? username : undefined;
      },
      factory: (username) => {
        // Core primitive: settles 300 ms after the source stops changing
        const debouncedUsername = debounced(username, 300);
        // Cache lives in the factory's closure and persists for the field's lifetime
        const cache = new Map<string, {available: boolean}>();
        return resource({
          // Read from the debounced signal, not the raw one
          params: () => debouncedUsername.value(),
          loader: async ({params: name}) => {
            const cached = cache.get(name);
            if (cached) return cached;

            const result = await this.usernameValidator.checkAvailability(name);
            cache.set(name, result);
            return result;
          },
        });
      },
      onSuccess: (result) =>
        result?.available ? null : {kind: 'usernameTaken', message: 'Username taken'},
      onError: () => ({
        kind: 'serverError',
        message: 'Could not verify username',
      }),
    });
  });
}
```

يوجد الـ `cache` داخل الإغلاق (closure) الخاص بالدالة factory، لذا يبقى طوال عمر الحقل. وبمجرد أن يكتب المستخدم اسمًا سبق أن فحصه الخادم، تقرأ دالة التحميل من الـ cache بدلًا من إرسال طلب (request) شبكة جديد.

## فهم حالة التعليق {#understanding-pending-state}

عند تنفيذ التحقق (validation) غير المتزامن، يُرجع الـ signal `pending()` الخاص بالحقل القيمة `true`. وخلال هذه المدة:

- تُرجع `valid()` القيمة `false`
- تُرجع `invalid()` القيمة `false`
- تُرجع `errors()` مصفوفة (array) فارغة
- لا تنتظر `submit()` انتهاءه؛ فالإجراء `action` يُنفَّذ على أي حال افتراضيًا (انظر [`ignoreValidators`](guide/forms/signals/form-submission#controlling-validation-gating-with-ignorevalidators))

اعرض حالة (state) التعليق في الـ template لتقديم ملاحظات للمستخدم:

```angular-html
<input [formField]="loginForm.username" />

@if (loginForm.username().pending()) {
  <span class="loading">Checking availability...</span>
}

@if (loginForm.username().touched() && loginForm.username().invalid()) {
  @for (error of loginForm.username().errors(); track $index) {
    <span class="error">{{ error.message }}</span>
  }
}
```

عطّل إرسال النموذج ما دام التحقق معلّقًا:

```angular-html
<button type="submit" [disabled]="loginForm().pending()">
  @if (loginForm().pending()) {
    Validating...
  } @else {
    Submit
  }
</button>
```

TIP: راجع [دليل إدارة حالة الحقول](guide/forms/signals/field-state-management) لمزيد من الأنماط التي تستخدم الـ signals `pending()` و`valid()` و`invalid()`.

### ترتيب تنفيذ التحقق {#validation-execution-order}

لا يُنفَّذ التحقق (validation) غير المتزامن إلا بعد نجاح التحقق المتزامن (synchronous). وهذا يمنع إرسال طلبات (request) غير ضرورية إلى الخادم (server) بسبب مُدخل غير صالح:

```ts
import {form, required, minLength, validateHttp} from '@angular/forms/signals';
import {model} from '@angular/core';

form(model, (schemaPath) => {
  // 1. These synchronous validation rules run first
  required(schemaPath.username);
  minLength(schemaPath.username, 3);

  // 2. This async validation rule only runs if synchronous validation passes
  validateHttp(schemaPath.username, {
    request: ({value}) => `/api/check?username=${value()}`,
    onSuccess: (result: {valid: boolean}) =>
      result.valid
        ? null
        : {
            kind: 'usernameTaken',
            message: 'Username taken',
          },
    onError: () => ({
      kind: 'serverError',
      message: 'Validation failed',
    }),
  });
});
```

يحسّن ترتيب التنفيذ هذا الأداء بتقليل الحمل على الخادم واكتشاف أخطاء التنسيق فورًا.

### إلغاء الطلبات {#request-cancellation}

عندما تتغيّر قيمة حقل، يلغي Signal Forms تلقائيًا أي طلب (request) تحقق (validation) غير متزامن معلّق لذلك الحقل. وهذا يمنع حالات التسابق (race conditions) ويضمن أن يعكس التحقق القيمة الحالية دائمًا. ولا تحتاج إلى تنفيذ منطق الإلغاء بنفسك.

## أفضل الممارسات {#best-practices}

### اجمع بينه وبين التحقق المتزامن {#combine-with-synchronous-validation}

تحقق (validation) دائمًا من التنسيق قبل إرسال الطلبات (request) غير المتزامنة. فهذا يكتشف الأخطاء فورًا ويمنع الطلبات غير الضرورية إلى الخادم (server):

```ts
import {form, required, email, validateHttp} from '@angular/forms/signals';
import {model} from '@angular/core';

form(model, (schemaPath) => {
  // Validate format first
  required(schemaPath.email);
  email(schemaPath.email);

  // Then check availability
  validateHttp(schemaPath.email, {
    request: ({value}) => `/api/emails/check?email=${value()}`,
    onSuccess: (result: {available: boolean}) =>
      result.available
        ? null
        : {
            kind: 'emailInUse',
            message: 'Email already in use',
          },
    onError: () => ({
      kind: 'serverError',
      message: 'Could not verify email',
    }),
  });
});
```

### تخطَّ التحقق عند الاقتضاء {#skip-validation-when-appropriate}

أرجِع `undefined` من الدالة `request` لتخطي التحقق (validation). استخدم ذلك لتجنب التحقق من الحقول الفارغة أو القيم التي لا تستوفي الحد الأدنى من المتطلبات:

```ts
import {validateHttp} from '@angular/forms/signals';

validateHttp(schemaPath.username, {
  request: ({value}) => {
    const username = value();
    // Skip validation for empty or short usernames
    if (!username || username.length < 3) return undefined;

    return `/api/users/check?username=${username}`;
  },
  onSuccess: (result: {valid: boolean}) =>
    result.valid
      ? null
      : {
          kind: 'usernameTaken',
          message: 'Username taken',
        },
  onError: () => ({
    kind: 'serverError',
    message: 'Validation failed',
  }),
});
```

### تعامل مع الأخطاء بسلاسة {#handle-errors-gracefully}

قدّم رسائل خطأ واضحة وسهلة الفهم. سجّل التفاصيل التقنية لأغراض تصحيح الأخطاء، واعرض للمستخدمين رسائل بسيطة:

```ts
import {validateHttp} from '@angular/forms/signals';

validateHttp(schemaPath.field, {
  request: ({value}) => `/api/validate?field=${value()}`,
  onSuccess: (result: {valid: boolean; message?: string}) => {
    if (result.valid) return null;
    // Use server message when available
    return {
      kind: 'serverError',
      message: result.message || 'Validation failed',
    };
  },
  onError: (error) => {
    // Log for debugging
    console.error('Validation request failed:', error);

    // Show user-friendly message
    return {
      kind: 'serverError',
      message: 'Unable to validate. Please try again later.',
    };
  },
});
```

### اعرض ملاحظات واضحة {#show-clear-feedback}

استخدم الـ signal `pending()` لتبيّن أن التحقق (validation) جارٍ. فهذا يساعد المستخدمين على فهم التأخير ويحسّن الإحساس بالأداء:

```angular-html
@if (field().pending()) {
  <span class="checking">
    <span class="spinner"></span>
    Checking...
  </span>
}
@if (field().valid() && !field().pending()) {
  <span class="success">Available</span>
}
@if (field().invalid()) {
  <span class="error">{{ field().errors()[0]?.message }}</span>
}
```

## الخطوات التالية {#next-steps}

تناول هذا الدليل التحقق (validation) غير المتزامن باستخدام `validateHttp()` و`validateAsync()`. وتستكشف الأدلة ذات الصلة جوانب أخرى من Signal Forms:

<docs-pill-row>
  <docs-pill href="guide/forms/signals/validation" title="التحقق"/>
  <docs-pill href="guide/forms/signals/field-state-management" title="إدارة حالة الحقول"/>
</docs-pill-row>

للاطلاع على توثيق الـ API المفصّل، راجع:

- [`validateHttp()`](api/forms/signals/validateHttp) - التحقق غير المتزامن المعتمد على HTTP
- [`validateAsync()`](api/forms/signals/validateAsync) - التحقق غير المتزامن المخصص المعتمد على الـ resources
- [`httpResource()`](api/common/http/httpResource) - الـ API الخاص بالـ HTTP resource في Angular
- [`resource()`](api/core/resource) - اللبنة الأساسية (primitive) للـ resource في Angular
