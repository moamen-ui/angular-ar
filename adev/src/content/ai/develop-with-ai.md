# مطالبات النماذج اللغوية الكبيرة وإعداد بيئات التطوير المدعومة بالذكاء الاصطناعي

يُعدّ توليد الشيفرة باستخدام النماذج اللغوية الكبيرة (LLMs) مجالًا يزداد اهتمام المطورين به بسرعة. ومع أن النماذج اللغوية الكبيرة قادرة غالبًا على توليد شيفرة تعمل، فقد يكون توليد الشيفرة لأطر العمل (framework) التي تتطور باستمرار، مثل Angular، أمرًا صعبًا.

أصبحت التعليمات المتقدمة وصياغة المطالبات معيارًا ناشئًا لدعم التوليد الحديث للشيفرة بتفاصيل خاصة بالمجال. يحتوي هذا القسم على محتوى وموارد مختارة لدعم توليد أدق للشيفرة في Angular باستخدام النماذج اللغوية الكبيرة.

## المطالبات المخصصة وتعليمات النظام {#custom-prompts-and-system-instructions}

حسّن تجربتك في توليد الشيفرة باستخدام النماذج اللغوية الكبيرة عبر أحد الملفات المخصصة التالية الخاصة بالمجال.

NOTE: ستُحدَّث هذه الملفات بانتظام لتبقى مواكِبة لأعراف Angular.

إليك مجموعة من التعليمات التي تساعد النماذج اللغوية الكبيرة على توليد شيفرة صحيحة تتبع أفضل ممارسات Angular. يمكن تضمين هذا الملف كتعليمات نظام لأدوات الذكاء الاصطناعي لديك، أو إرفاقه مع مطالبتك كسياق.

<docs-code language="md" path="packages/core/resources/best-practices.md" class="compact"/>

<a download href="/assets/context/best-practices.md" target="_blank">انقر هنا لتنزيل ملف best-practices.md.</a>

## ملفات القواعد {#rules-files}

تحتوي عدة أدوات، مثل <a href="https://antigravity.google?utm_source=adev&utm_medium=website&utm_campaign=BUILD_WITH_AI_ANGULAR&utm_term=angular_devrel&utm_content=build_with_ai_angular_antigravity" target="_blank">Antigravity</a>، على ملفات قواعد مفيدة لتزويد النماذج اللغوية الكبيرة بسياق بالغ الأهمية.

| البيئة/بيئة التطوير          | ملف القواعد                                                                                                            | تعليمات التثبيت                                                                                                                                                 |
| :--------------------------- | :--------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Antigravity                  | <a download href="/assets/context/GEMINI.md" target="_blank">GEMINI.md</a>                                             | <a href="https://antigravity.google/docs/rules-workflows" target="_blank">إعداد `GEMINI.md`</a>                                                                 |
| بيئات التطوير المدعومة بـ Copilot | <a download="copilot-instructions.md" href="/assets/context/guidelines.md" target="_blank">copilot-instructions.md</a> | <a href="https://code.visualstudio.com/docs/copilot/copilot-customization#_custom-instructions" target="_blank">إعداد `.github/copilot-instructions.md`</a>     |
| Cursor                       | <a download href="/assets/context/angular-20.mdc" target="_blank">cursor.md</a>                                        | <a href="https://docs.cursor.com/context/rules" target="_blank">إعداد `cursorrules.md`</a>                                                                      |
| بيئات تطوير JetBrains        | <a download href="/assets/context/AGENTS.md" target="_blank">AGENTS.md</a>                                             | <a href="https://junie.jetbrains.com/docs/guidelines-and-memory.html#how-junie-cli-discovers-guidelines" target="_blank">إعداد `AGENTS.md`</a>                  |
| VS Code                      | <a download=".instructions.md" href="/assets/context/guidelines.md" target="_blank">.instructions.md</a>               | <a href="https://code.visualstudio.com/docs/copilot/copilot-customization#_custom-instructions" target="_blank">إعداد `.instructions.md`</a>                    |
| Windsurf                     | <a download href="/assets/context/guidelines.md" target="_blank">guidelines.md</a>                                     | <a href="https://docs.windsurf.com/windsurf/cascade/memories#rules" target="_blank">إعداد `guidelines.md`</a>                                                   |

## إعداد خادم MCP الخاص بـ Angular CLI {#angular-cli-mcp-server-setup}

يتضمن Angular CLI [خادمًا (server) لبروتوكول سياق النموذج (Model Context Protocol - MCP)](https://modelcontextprotocol.io/)، وهو خادم تجريبي (experimental) يتيح لمساعدي الذكاء الاصطناعي في بيئة التطوير لديك التفاعل مع Angular CLI.

[**تعرّف على كيفية إعداد خادم MCP الخاص بـ Angular CLI**](/ai/mcp)

## توفير السياق باستخدام `llms.txt` {#providing-context-with-llmstxt}

`llms.txt` معيار مقترح للمواقع الإلكترونية، صُمم لمساعدة النماذج اللغوية الكبيرة على فهم محتواها ومعالجته بصورة أفضل. طوّر فريق Angular نسختين من هذا الملف لمساعدة النماذج اللغوية الكبيرة، والأدوات التي تستخدمها لتوليد الشيفرة، على إنشاء شيفرة Angular حديثة أفضل.

- <a href="/llms.txt" target="_blank">llms.txt</a> - ملف فهرس يوفّر روابط إلى الملفات والموارد الأساسية.
- <a href="/assets/context/llms-full.txt" target="_blank">llms-full.txt</a> - مجموعة أشمل من الموارد المجمَّعة التي تصف طريقة عمل Angular وكيفية بناء تطبيقات Angular.

احرص على الاطلاع على [صفحة النظرة العامة](/ai) لمزيد من المعلومات حول كيفية دمج الذكاء الاصطناعي في تطبيقات Angular لديك.
