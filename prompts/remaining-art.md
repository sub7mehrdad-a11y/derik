# تصاویر باقی‌مانده‌ی دریک

جای همه‌ی این تصاویر در بازی آماده است. فایل‌ها را با همین نام و مسیر بفرستید (بهتر است همه در یک زیپ با ساختار `assets/...`).

تا وقتی فایلی نرسیده، بازی خراب نمی‌شود و فقط جای آن تصویر خالی می‌ماند. به محض رسیدن فایل، بازی بدون تغییر کد از آن استفاده می‌کند.

| بخش | تعداد | اولویت |
|---|---|---|
| ۱. آیکون کالاهای خارجی | ۱۰ | بالا: الان در بازار شهرهای بیگانه جای آیکون‌ها خالی است |
| ۲. صحنه‌ی بازار آتن، پانتیکاپایون و پاتالی‌پوترا | ۳ | بالا: کارتاژ و گرها صحنه دارند، این سه شهر ندارند |
| ۳. ساختمان کارگاه کرباس‌بافی روی نقشه‌ی شهر | ۱ | متوسط |
| ۴. حیاط کاروانسرای خراسان بعد از ارتقا | ۱ | اختیاری |

---

## ۱) آیکون ۱۰ کالای خارجی

**فایل‌ها:** `assets/ui/goods/<نام>.webp`
- هر کدام ۱۲۸×۱۲۸
- WebP با پس‌زمینه‌ی شفاف
- زیر ۱۵ کیلوبایت

**پیوست:** دو آیکون از بازی را ضمیمه کنید، مثلاً `assets/ui/goods/saffron.webp` و `assets/ui/goods/canvas.webp` (کرباس).

**متن ثابت:** این جمله را اول درخواست بنویسید:

Attached images are goods icons from the same game (Achaemenid Persian trading game, around 500 BC): match their style exactly. Realistic painted game icon, three-quarter top view, warm light from the upper left, small soft contact shadow, fully transparent background, square 512×512, no text, no letters.

**هر کالا:** بعد برای هر کدام یک تصویر جدا بخواهید:
- `oil.webp` (روغن زیتون): a tall Greek terracotta amphora of olive oil with a small dish of golden oil and a sprig of olives
- `pottery.webp` (سفال منقوش): two Athenian black-figure painted vases, an amphora and a kylix cup, with orange and black figures
- `tin.webp` (قلع): a few dull silver-grey tin ingots shaped like flat bars, one with a rough cast surface
- `ivory.webp` (عاج): a large curved elephant tusk lying beside a small carved ivory plaque
- `fur.webp` (خز و پوست): a folded pile of thick furs (fox and sable), tied with a leather cord
- `amber.webp` (کهربا): a small heap of polished honey-coloured amber pieces, one glowing in the light, on a scrap of cloth
- `incense.webp` (کندر): a small bowl of pale frankincense resin tears beside a bronze incense burner with a wisp of smoke
- `pearl.webp` (مروارید): an open oyster shell with a large pearl and a short string of pearls beside it
- `spice.webp` (ادویه): three small sacks of spices (black pepper, cinnamon sticks, red spice) with some spilled grains
- `cotton.webp` (پارچه‌ی پنبه‌ای): a folded bolt of white Indian cotton cloth with a simple printed border, and a fluffy cotton boll on top

---

## ۲) صحنه‌ی بازار سه شهر بیگانه

این صحنه‌ها بالای صفحه‌ی خرید و فروش هر شهر می‌آیند، مثل صحنه‌ی کارتاژ و گرها.

**فایل‌ها:**
- `assets/ui/scenes/athens.webp`
- `assets/ui/scenes/panticapaeum.webp`
- `assets/ui/scenes/pataliputra.webp`

هر کدام ۱۲۸۰×۷۲۰، WebP بدون شفافیت، زیر ۴۰۰ کیلوبایت.

**پیوست:** تصویر `assets/ui/scenes/carthage.webp` را ضمیمه کنید.

**متن ثابت:**

Attached image is a market scene from the same game: create a new scene in exactly the same style, framing and level of detail. Wide 16:9 illustration, 1280×720, warm afternoon light, realistic painterly finish, no text. Composition: on the left in the foreground a Persian merchant (Achaemenid dress: long patterned robe, belt, soft cap or bare head with curled beard) thinking about an offer; on the right a local merchant behind a stall showing his best goods; the stall and goods fill the lower part of the frame; behind them a busy street, and the city's famous landmark clearly visible in the background.

**هر شهر:**
- **athens:** A Greek merchant with a short curly beard, white chiton and blue himation, proudly lifting a black-figure painted amphora. On the stall: rows of olive-oil amphorae, painted vases and kylix cups, a dish of olives. Background: the Agora with a long colonnaded stoa, and the Acropolis hill with the old archaic temple of Athena (not the Parthenon). Whitewashed houses with red-tile roofs, blue sea glimpsed between them.
- **panticapaeum:** A Scythian trader with long hair, a pointed felt hood and a fur-trimmed patterned tunic with a gold torque, holding up a glowing piece of amber, next to a Greek colonist selling grain. On the stall: piles of fox and sable furs, a bowl of amber pieces, open grain sacks. Background: a Greek hill town with red-tile roofs and a small Ionic temple on top, grain ships in a grey-blue Black Sea harbour, cool northern light, and a few Scythian horses and a felt tent at the edge of town.
- **pataliputra:** An Indian merchant of the kingdom of Magadha (around 500 BC) with a white turban, gold earrings and a draped cotton shawl, unrolling a bolt of printed white cotton. On the stall: open sacks of black pepper and cinnamon, folded cotton and silk cloth in bright colours, brass bowls. Background: the long timber palisade with towers, the great wooden pillared palace hall, an elephant carrying bales, and the wide Ganges with boats. Lush green, colourful awnings, monsoon clouds far on the horizon.

---

## ۳) ساختمان کارگاه کرباس‌بافی

این ساختمان روی زمینی از نقشه‌ی شهر می‌نشیند که بازیکن کارگاه کرباس‌بافی را آن‌جا ساخته است.

**فایل:** `assets/b/weave.webp`
- ۱۰۲۴×۶۸۴
- WebP با پس‌زمینه‌ی شفاف
- زیر ۱۲۰ کیلوبایت

**پیوست:** دو ساختمان از بازی را ضمیمه کنید، مثلاً `assets/b/loom.webp` و `assets/b/glass.webp`.

**متن:**

Attached images are building sprites from the same game: match their style, camera angle (isometric, about 40 degrees from above), scale and lighting exactly. A small Achaemenid-era weaving workshop for plain canvas cloth: a mud-brick building with a shaded porch of wooden posts and a reed roof, two simple upright wooden looms under the porch with half-woven beige canvas, rolls of coarse canvas cloth tied with rope stacked by the door, a basket of flax and wool, one or two weavers at work. Only the building on a small patch of ground, everything else fully transparent. 1024×684, no text.

---

## ۴) حیاط کاروانسرای خراسان بعد از ارتقا (اختیاری)

وقتی بازیکن روی هم ۳ مرحله «اتاق‌های تازه» و «مطبخ و شراب‌خانه» را ارتقا بدهد، این تصویر جای حیاط فعلی را می‌گیرد. اتاق‌ها، مطبخ و انبار روی تصویر لمس‌شدنی هستند، پس **جای همه‌چیز باید دقیقاً مثل تصویر فعلی بماند.**

**فایل:** `assets/ui/scenes/courtyard-2.webp` (۱۲۸۰×۷۲۰، WebP بدون شفافیت)

**پیوست:** تصویر `assets/ui/scenes/courtyard.webp` را ضمیمه کنید.

**متن:**

Edit the attached image only; keep the exact same composition, camera, walls, pool, camels, gate and the position of every area. Show the same caravanserai after it has grown richer: the rooms on the upper left now have new painted doors, hanging lamps and more colourful carpets and bedding, with more guests resting; the kitchen on the upper right has a second clay oven, more cooks and a long table of bread, roast meat and wine jugs; the storeroom on the lower right is full of stacked cloth rolls, grain sacks and wine jars. More travellers and lively activity in the courtyard. Same size 1280×720, same style, no text.

---

### نکته‌ها
- اگر پس‌زمینه‌ی آیکون یا ساختمان شفاف نیامد، از چت بخواهید: «remove the background».
- اگر صحنه یا حیاط اندازه‌ی دیگری داشت اشکالی ندارد، ولی نسبت ۱۶ به ۹ را حفظ کند.
