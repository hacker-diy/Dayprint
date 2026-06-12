# Real Emblem Asset Notes

Эта версия использует реальные PNG-эмблемы из двух переданных архивов:

- `Dayprint_zodiac_Z01-Z12_PASS_renamed_ordered(1).zip`
- `Dayprint_Chinese_Calendar_PNG_PASS_RENAMED(1).zip`

В runtime приложения используются прозрачные 512×512 RGBA-копии:

- `assets/emblems/western/*.png`
- `assets/emblems/eastern/*.png`

Исходные 1024×1024 PNG не кладутся в runtime как есть, чтобы не раздувать PWA.
Runtime-копии сохранены с прозрачностью и выровнены по alpha-контейнеру, чтобы западные и китайские знаки выглядели близко по визуальному размеру.

Круглые CSS-подложки, рамки, baked medal backgrounds и canvas circular clipping для этих эмблем не используются.
Названия знаков остаются текстом в UI и canvas, сами эмблемы — только прозрачные визуальные знаки.
