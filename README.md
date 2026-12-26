# Торты на заказ · демонстрационный проект Actions CMS
Исходный движок axisrow/actions_cms не изменялся. Нужен Python 3.11 или новее. Из корня проекта в виртуальном окружении выполните

    pip install "git+https://github.com/axisrow/actions_cms@be8fe37a8114e5377a16ece41a450f80c8ff56d3" -r requirements.txt
    cms validate --build
    cms build

Главная страница появится в site/index.html. Команда sh export.sh копирует витрину в public для GitHub Pages.

## Карточки
В docs/blog/posts/ одна Markdown-запись на торт. Замените title, summary, image и position в шапке. При изменении рубрики согласуйте rubric и categories с cms.yaml. Фотографии находятся в docs/. Один торт использует hero.webp для обложки. Даты в записях технические, на витрину не выводятся. После правок выполните cms index sync и cms build.

Для добавления создайте drafts/demo/06-new-cake.md по образцу существующей записи, уберите slug и categories, задайте status: draft, уникальное имя и актуальную дату без кавычек. Проверьте cms validate --build. После одобрения смените статус на approved, выполните cms promote и cms build. Команда promote меняет только локальные файлы.

## Витрина
catalog.py собирает карточки из записей при сборке MkDocs Material. Шаблон и вопросы находятся в overrides/store.html, стили и сценарий в docs/style.css и docs/app.js. После push в main GitHub Actions собирает и отправляет на Pages только файлы витрины. Приём заказов отключён.

## Шрифты
Оригинальные вариативные TTF и тексты SIL OFL 1.1 взяты без изменения содержимого из Google Fonts, версия d50d12f162efc7bde4ce60f64b03949c56c9f317.

- [Playfair Display](https://github.com/google/fonts/tree/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/playfairdisplay) — прямой и курсив, OFL.txt сохранён в docs/playfair-display-license.txt.
- [Manrope](https://github.com/google/fonts/tree/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/manrope) — прямой, OFL.txt сохранён в docs/manrope-license.txt.

Контрольные суммы SHA-256 (из корня проекта)

```
3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6  docs/Manrope[wght].ttf
a5e26dc5e2e77fb2803a0bf02fd4f81ee136ec8dea863ccdb0c59a263b21378b  docs/PlayfairDisplay-Italic[wght].ttf
c40f2293766a503bc70cce9e512ef844a4ccb7cbcde792fe2ea31d191917d8d6  docs/PlayfairDisplay[wght].ttf
58172e0c0fac2cda8a37b348164bb55e44b0e69051e557e92b1d3f6910141f7b  docs/manrope-license.txt
566be814f8e96e93dfa16101331557eb6b5467e9e03f627c0910fe93ca12300e  docs/playfair-display-license.txt
```

## Варіанти дизайну
Після збірки відкрийте `/designs/` відносно кореня сайту. Шість нових вітрин використовують ті самі записи Actions CMS, порядок та фото. Сьомий варіант веде на початкову головну. Переклади прив’язані до slug у `overrides/designs/uk.yml`. Додаючи новий смак, додайте його переклад. Перед вилученням смаку перевірте добірки в `store.jinja`. Фото на обкладинці «Ночі» — окрема згенерована ілюстрація.

Локальна перевірка з активним середовищем проєкту

    cms validate --build
    cms build
    sh export.sh
    python -m http.server 8000 -d public
