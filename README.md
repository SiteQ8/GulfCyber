<div dir="rtl">

<p align="center"><a href="https://gulfcyber.3li.info/"><img src="docs/assets/cover.jpg" width="250" alt="غلاف كتاب المرجع الخليجي الشامل في الأمن السيبراني"></a></p>

# المرجع الخليجي الشامل في الأمن السيبراني

كتاب عربي لعلي العنزي في أمن المعلومات والأمن السيبراني، كتب في الخليج العربي لجامعاته وجهاته الحكومية والعاملين في المجال. في هذا المستودع موقع الكتاب وتمارين فصوله وأشكاله، أما نص الكتاب نفسه فليس هنا.

- [موقع الكتاب](https://gulfcyber.3li.info/)، وفيه الفصل الأول كاملا
- [الكتاب على أمازون](https://www.amazon.com/dp/B0HM43FH5C)
- [كتاب المؤلف بالإنجليزية](https://cyberingulf.3li.info/)

## البحث وراء الكتاب

وراء الكتاب عمل مستمر، قياسات تتكرر كل أسبوع وثغرات تتابع كل ساعة وقوانين وأطر تقرأ من نصوصها الرسمية، ومن هذا العمل تحدث فصوله. أحدث النتائج في [قسم الأبحاث](https://gulfcyber.3li.info/#research) على الموقع.

| ما يتابع | متى | النتيجة | الفصول |
|---|---|---|---|
| [إعدادات النطاقات في دول الخليج العربي](https://gbaseline.3li.info/) | كل أحد | 14,759 نطاقا في العدد 11، 20 ديسمبر 2026 | 2 و4 و5 و7 و8 |
| [الثغرات المعلنة بالعربية](https://cve.3li.info/) | كل ساعة | أكثر من 21 ألف ثغرة في ثلاثين يوما، ديسمبر 2026 | 2 و8 |
| [النطاقات المنتحلة لجهات كويتية](https://kwtcyberwatch.3li.info/)، ومثلها [لجهات قطرية](https://qacyberwatch.3li.info/) | عدة مرات في اليوم | 422,144 شهادة في قراءة واحدة يوم 22 ديسمبر 2026 | 2 و5 و14 |
| ضوابط [بنك الكويت المركزي](https://sadu.3li.info/) و[المركز الوطني للأمن السيبراني في الكويت](https://knbcc.3li.info/) و[السعودية](https://rawshan.3li.info/) و[قطر](https://senyar.3li.info/) | كل أسبوع | 1,383 ضابطا في أربعة أطر، وآخر مراجعة 20 ديسمبر 2026 | 4 و11 و16 |
| [القنوات الرسمية للجهات في الكويت](https://asli.3li.info/) | كل أحد | 23 جهة في السجل | 17 و18 |

ومن أبحاث المؤلف المنشورة ورقة عن [رفع مستوى استعدادات الأمن السيبراني في الجهات الحكومية بدولة الكويت](https://www.researchgate.net/publication/384449388)، وورقة عمل ضوابط CIS بالعربية التي نشرها مركز أمان الإنترنت في 10 يونيو 2026.

أما الأدوات التي أعدها المؤلف فمرتبة كلها في صفحة [أدوات الكتاب بحسب الفصول](https://gulfcyber.3li.info/tools/)، وتحت كل أداة ما تضيفه إلى الفصل.

## التمارين

في [<code dir="ltr">labs/</code>](labs/README.md) مجلد لكل فصل من الفصول التسعة عشر، فيه ثلاثة تمارين وأسئلة المراجعة وقائمة تحقق، ومع بعض الفصول قوالب جاهزة كسجل المخاطر وعينة قواعد جدار الحماية وجدول ترتيب الثغرات وجرد البيانات وورقة عمل نموذج بيردو.

## ما في المستودع

| المجلد | المحتوى |
|---|---|
| <code dir="ltr">docs/</code> | موقع الكتاب، وفي <code dir="ltr">docs/samples/</code> قارئ يقلب صفحات العينة المجانية من اليمين إلى اليسار ومعه نسخة PDF |
| <code dir="ltr">docs/checklists/</code> | قائمتا التحقق من ملاحق الكتاب، واحدة للمؤسسة الصغيرة والمتوسطة وأخرى للجهات الحكومية والمؤسسات الكبرى، وتحفظ خاناتهما في المتصفح وتطبع |
| <code dir="ltr">docs/tools/</code> | أدوات المؤلف مرتبة على فصول الكتاب |
| <code dir="ltr">labs/</code> | تمارين الفصول وقوالبها وبياناتها التجريبية |
| <code dir="ltr">figures/</code> | أشكال الكتاب بصيغتي SVG وPNG |
| <code dir="ltr">tools/figures/</code> | مولد الأشكال، ويرسم الدورة والسلسلة والطبقات والمثلث بنص عربي |
| <code dir="ltr">tools/cover/</code> | مولد الغلاف، ومنه خريطة الخليج العربي النقطية من بيانات الحدود الجغرافية |

## توليد الأشكال والغلاف

</div>

```bash
python3 tools/figures/make_figures.py
python3 tools/cover/make_covers.py --design final
```

<div dir="rtl">

يكتب الأمر الأول كل الأشكال في <code dir="ltr">figures/</code>، ويكتب الثاني الغلاف المعتمد بمقاس كيندل. يحتاجان إلى Python 3 وNode مع Playwright وخطي IBM Plex Sans Arabic وAmiri، وتقرأ الخريطة من ملفات geoBoundaries في <code dir="ltr">tools/cover/geo/</code>.

## الرخص

- الشيفرة في <code dir="ltr">tools/</code> برخصة MIT
- التمارين والأشكال في <code dir="ltr">labs/</code> و<code dir="ltr">figures/</code> برخصة CC BY-NC-SA 4.0، فيجوز استخدامها وتعديلها في التعليم غير التجاري مع نسبتها إلى المؤلف ونشر ما يبنى عليها بالرخصة نفسها
- بيانات الحدود الجغرافية من geoBoundaries برخصة ODbL
- الكتاب نفسه ونصه وغلافه حقوقها محفوظة لعلي العنزي

</div>

## In English

The companion of the Arabic textbook *The Comprehensive Gulf Reference in Cybersecurity* by Ali AlEnezi: its [site](https://gulfcyber.3li.info/), labs with templates and sample data for each of the nineteen chapters, and the figures with the small Python tools that draw them. The book is sold [on Amazon](https://www.amazon.com/dp/B0HM43FH5C) and its text is not here. The author's English textbook is [Cybersecurity in the Gulf](https://cyberingulf.3li.info/).
