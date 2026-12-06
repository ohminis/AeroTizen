# Fork personal de AeroTizen (ohminis)

Este repo es un fork de `helalaou/AeroTizen` para personalizar el launcher de una tele Samsung.
Hablá en español con el dueño.

Leé antes de cambiar nada:

1. [`mi-tv/README.md`](mi-tv/README.md): estado actual, ramas, flujo de trabajo, ideas pendientes y decisiones.
2. [`AGENTS.md`](AGENTS.md) y [`launcher/AGENTS.md`](launcher/AGENTS.md): reglas de código del proyecto original.
3. [`docs/styles.md`](docs/styles.md) antes de tocar CSS.

## Reglas de este fork

- **Todo tiene que ser reversible.** Nunca uses `aerotizen debloat` ni `aerotizen root`. Antes de cambiar el
  Home de la tele, tiene que existir una copia (`home backup`). Instalar en la tele o cambiar su Home se
  confirma con el dueño primero.
- **Nada privado en git.** Los certificados, las copias y la IP de la tele viven fuera del repo
  (`%USERPROFILE%\.config\aerotizen\`, `mi-tv\.tv-ip`). El repo es público.
- Trabajá en `mi-tv` o en una rama que salga de ella. `main` solo refleja `upstream`.
- Actualizá `mi-tv/README.md` (estado, ramas, ideas, decisiones) cuando cambie algo de eso.

## Cómo iterar

- `.\mi-tv\tv.ps1 check` antes de cada commit: tipos, lint, tests de componentes, build y tests de Node.
- `.\mi-tv\tv.ps1 preview` para verlo: la demo escala la pantalla de 1920×1080 a la ventana.
  `npm run dev` (puerto 8019) **no** escala: en una ventana chica solo se ve la esquina superior izquierda.
- El diseño de inicio se elige con el ajuste `homeLayout` (`launcher/src/shared/homeLayout.ts`). En la demo
  se puede forzar desde la consola: cambiar `homeLayout` en `localStorage["aerotizen.settings.v1"]` y recargar.

## Trampas conocidas

- **Chromium 63:** los selectores anidados con lista (`.a, .b { [x] > & {} }`) compilan a `:is()`, que la
  tele no soporta. El test `tests/settings_build.test.cjs` lo detecta; escribí esas reglas planas.
- **Finales de línea en Windows:** el checkout usa CRLF. No corras `prettier --write` sobre todo el repo;
  formateá solo los archivos cambiados con `--end-of-line auto` (`tv.ps1 check` ya lo hace así).
- `npm run format:check` falla en Windows por los CRLF aunque el código esté bien.

## Dónde está cada cosa (lo que tocamos)

- Diseños de inicio: `launcher/src/home/layouts/` (Ominis = `StandbyLayout/`).
- Reloj y sus variantes: `launcher/src/status/Clock/`; ubicación del reloj: `status/HeaderStatus/`.
- Encabezado (atajos, pestañas, ocultamiento): `launcher/src/home/components/HomeHeader/`.
- Estado de Home (foco, inactividad `idle`): `launcher/src/home/state/createHomeController.ts`.
- Textos: `launcher/src/shared/i18n/*.json` (no hay catálogo en español; el inglés es el de respaldo).
