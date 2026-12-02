# درخواست از چت‌جی‌پی‌تی: تصاویر اقتصاد تازه (ساختمان‌های تولیدی، طلا و نقره)

فایل‌ها را با همین نام و مسیر در پوشه‌ی بازی بگذارید. بازی خودش پیدایشان می‌کند؛ تا وقتی فایل نباشد، جایش خالی یا تصویر موقت است.

---

## ۱) ساختمان‌های تولیدی تازه روی زمین‌های شهر (۴ تصویر)

قواعد مثل فایل `prompts/buildings.md` است. تصویر نقشه‌ی شوش (`assets/city-susa-v3.webp`) را برای یکی‌بودن سبک ضمیمه کنید. اگر می‌خواهید سبک ساختمان‌ها هم یکی باشد، یکی از تصاویر `assets/b/` (مثلاً `farm.webp`) را هم ضمیمه کنید.

**متن ثابت اول هر درخواست:**
Attached image (Susa city map) is the reference for style and camera angle. Create one building in exactly this style: isometric aerial view from about 40 degrees, light from the upper left, warm detailed digital painting, earthy brick and clay palette, a short soft shadow under the building. Fully transparent background, 3:2 canvas (1024×684), no text, no symbols. The building and its small yard fill the frame in the same rounded oval footprint as the empty plots on the map, without touching the edges. Only this one building with its yard: no ground tiles around it, no city walls, no other buildings. Add two or three small people at work so the scene feels alive.

بعد، برای هر ساختمان یکی از این‌ها:

1. **`assets/b/saffron.webp` — زعفران‌زار (باختر):** A small saffron field in Bactria at harvest time: low rows of purple crocus flowers in a walled plot, women in colourful headscarves picking flowers into wicker baskets, a small mud-brick hut with a wooden awning where workers separate the red saffron threads on trays, snowy-mountain mood in the colours.
2. **`assets/b/nuts.webp` — باغ پسته و بادام (پارسه):** A walled orchard of pistachio and almond trees in Pars, ripe clusters on the branches, workers shaking the branches onto cloth spread on the ground, baskets of nuts, a small stone storehouse and a water channel.
3. **`assets/b/glass.webp` — کارگاه آبگینه‌گری (بابل و صور):** An open-fronted glass workshop: a domed mud-brick furnace glowing orange, a glassblower with a long pipe, finished blue and green glass bottles and bowls on wooden shelves, a pile of river sand and sacks of plant ash, a little smoke.
4. **`assets/b/silk.webp` — نوغان‌داری و ابریشم‌بافی (باختر):** A sericulture workshop: a shaded hall with stacked bamboo trays of silkworms on mulberry leaves, a few mulberry trees beside it, a woman reeling silk thread from cocoons boiling in a copper basin, a simple loom with shiny silk cloth.

**نسخه‌ی خاص هر شهر (اختیاری):** اگر خواستید برای یک شهر شکل جدا داشته باشد، با نام `b/<نوع>-<شهر>.webp` بسازید؛ مثلاً `b/glass-sur.webp` با سنگ روشن و پارچه‌ی ارغوانی صور.

---

## ۲) آیکون طلا و نقره در صرافی (۲ تصویر)

**فایل‌ها:** `assets/ui/goods/gold.webp` و `assets/ui/goods/silver.webp` (هر کدام ۱۲۸×۱۲۸، WebP شفاف)

یکی از آیکون‌های کالا (مثلاً `assets/ui/goods/metal.webp` یا `saffron.webp`) را برای یکی‌بودن سبک ضمیمه کنید.

**متن ثابت:**
Attached image is a goods icon from the same game: match its style exactly. Realistic painted game icon, three-quarter top view, soft warm light from the upper left, a small contact shadow, fully transparent background, square 512×512, no text.

- **gold:** a small stack of three Achaemenid gold daric coins (an archer king kneeling with a bow, in relief) leaning on a small gold bar, rich warm yellow gold.
- **silver:** a small heap of Achaemenid silver siglos coins (the same archer motif) beside a small cut silver ingot, cool white-grey silver with soft reflections.

---

### نکته‌ها
- اگر پس‌زمینه شفاف نیامد، بخواهید: «remove the background, keep only the building/icon with its shadow».
- حجم: ساختمان‌ها زیر ۱۲۰ کیلوبایت، آیکون‌ها زیر ۱۵ کیلوبایت. ساختمان‌ها با همان اندازه‌ی ۱۰۲۴×۶۸۴ و آیکون‌ها با اندازه‌ی ۱۲۸×۱۲۸ ذخیره شوند.
