# ASTRION

Стратегия и симулятор живой цивилизации в мире Эльдарии, проект TIMANOV.

**Играть:** https://timanovsergey9-crypto.github.io/astrion-game/

## Что где лежит

- `astrion-city.html` — основная игра. Собирается из `astrion.html`, `astrion-hd.html` и `village.html`, поэтому эти файлы удалять нельзя.
- `village-simulation.html`, `npc-showcase.html` — жители и мельница из `src/`, ещё не перенесены в основную игру.
- `architecture-showcase.html`, `strategy-map.html` — просмотрщики архитектуры и карты.
- `src/`, `data/`, `docs/` — модули, данные мира и описания.

## Что сделать дальше

1. Объединить три файла игры в модули.
2. Добавить автотест для основной игры.
3. Подключить жителей и симуляцию поселения.
