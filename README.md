# Godot Editor Clone (React Native) — Fase B

Clon parcial de la UI del editor móvil de Godot Engine 4, enfocado en las 3
listas requeridas por el taller: **Scene Tree**, **FileSystem Dock** e
**Inspector**.

## Cómo correrlo

```bash
npm install
npx expo start
```

Escanea el QR con Expo Go, o presiona `a` para abrir en un emulador Android.

## Decisiones de arquitectura

- **`TreeList.tsx` es genérico y reutilizable.** Tanto el Scene Tree como el
  FileSystem son, estructuralmente, el mismo problema (un árbol con
  expandir/colapsar). En vez de duplicar la lógica de aplanado y virtualización,
  `TreeList` recibe el "cómo pintar cada tipo de nodo" por props
  (`renderIcon`, `getAccentColor`) — inversión de dependencia, evita
  duplicación y facilita agregar una 4ta lista tipo árbol sin tocar el
  componente base.

- **Los árboles se aplanan antes de renderizar (`flattenTree.ts`).**
  Anidar una `FlatList`/`FlashList` dentro de otra por cada nivel del árbol
  rompe la virtualización y genera lag de scroll con datasets grandes — el
  problema exacto que la rúbrica de "Eficiencia de Listas" evalúa. Aplanar a
  un arreglo con un campo `depth` permite usar una sola lista virtualizada
  para todo el árbol, sin importar cuántos niveles de anidamiento tenga.

- **`FlashList` en vez de `FlatList`** por mejor performance en scroll con
  datasets grandes (recycling de vistas más agresivo), tal como sugiere el
  taller para React Native.

- **El Inspector usa un patrón distinto a propósito.** No es un árbol, es una
  lista plana agrupada por secciones (`Transform`, `Visibility`, `Node`) con
  headers sintéticos inyectados en el array de filas — esto evita anidar
  `SectionList` dentro de otra lista y mantiene todo en una sola pasada de
  renderizado.

- **Paleta y colores semánticos centralizados en `theme/colors.ts`**,
  conectando directamente con el análisis de psicología del color de la
  Fase A: el color no se usa para "call to action" (como en apps de consumo),
  sino para clasificación visual rápida por tipo de nodo/archivo.

## Siguientes pasos sugeridos (Fase C)

El editor Android real de Godot no está adaptado a touch (recomienda
teclado/mouse físico). Este clon ya resuelve parte de eso con targets táctiles
de 40-44px y expand/collapse por tap. Próxima mejora candidata: gestos de
swipe para expandir/colapsar y un modo de "solo lectura ampliada" para
pantallas pequeñas.
