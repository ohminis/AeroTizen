# Mi tele: estado, flujo de trabajo y cómo volver atrás

Notas propias sobre este fork de [AeroTizen](https://github.com/helalaou/AeroTizen). Este archivo es la
fuente de verdad del proyecto: quien retome el trabajo (persona o agente) debería poder seguir solo con esto
y con [`CLAUDE.md`](../CLAUDE.md).

## Estado actual

- Tele: Samsung UN50DU7000 (2024), Tizen 9.0. Navegador del launcher: Chromium 63.
- En la tele: **rama `mi-tv`** (Ominis, Ominis Noir y Ominis Aura) instalada el 6/12/2026 como `DclHome001.Home`,
  sobre AeroTizen 3.5.0. Se eligen en engranaje → Apariencia. `tv.ps1 official` vuelve a la oficial.
- **Native Home aplicado:** el botón Home y el encendido abren AeroTizen.
- No se usó `debloat` ni `root`, y no se deben usar (no tienen vuelta atrás documentada).

## Ramas

| Rama           | Qué tiene                                                                                                                                                                                                                                                                                                                                     | Estado                             |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `main`         | Copia exacta de `helalaou/AeroTizen`                                                                                                                                                                                                                                                                                                          | Solo se actualiza desde `upstream` |
| `mi-tv`        | Diseños **Ominis** (id `standby`: hora grande, fecha y clima, dock de apps), **Ominis Noir** (id `rest`: fondo negro con solo reloj y clima hasta tocar el control) y **Ominis Aura** (id `aura`: reloj en la esquina, 6 íconos redondos abajo y filas extra al bajar). El encabezado se oculta tras 8 s y solo muestra engranaje y botón ☀/☾ | Instalada en la tele               |
| `mi-tv-aura`   | Diseño **Ominis Aura** (id `aura`): reloj arriba a la izquierda con la fecha sobre una franja, ajustes y Noir como íconos en una cápsula igual a la de las pestañas, y una fila de 6 íconos redondos abajo; si hay más apps, siguen en filas debajo, que aparecen al bajar                                                                    | Integrada (se puede borrar)        |
| `mi-tv-reposo` | Iteración de Ominis Noir, ya integrada a `mi-tv`                                                                                                                                                                                                                                                                                              | Integrada (se puede borrar)        |

Para lanzar una mejora: `git switch mi-tv; git merge <rama-de-mejora>; git push`.

## Flujo de trabajo

Todo pasa por [`tv.ps1`](tv.ps1). La IP de la tele se toma de `-Ip`, de `$env:AEROTIZEN_TV_IP` o del
archivo `mi-tv\.tv-ip` (excluido de git; crealo con la IP en una línea).

```powershell
.\mi-tv\tv.ps1 preview        # demo escalada en http://localhost:8021/demo/
.\mi-tv\tv.ps1 check          # tipos, lint, tests y build
.\mi-tv\tv.ps1 install        # compila e instala mi versión en la tele
.\mi-tv\tv.ps1 official       # vuelve al launcher oficial
.\mi-tv\tv.ps1 status         # estado de la tele y del Home
.\mi-tv\tv.ps1 home-restore   # vista previa de volver al Home de Samsung (-Yes para aplicar)
```

En la demo, el diseño se elige en el engranaje → **Apariencia**. La demo recuerda los ajustes en el
navegador, así que un navegador nuevo arranca en el diseño Estándar.

## Ideas pendientes

- Probar Ominis Noir en la tele real (sobre todo el fondo negro y los 8 s de inactividad).
- Fondo propio de Reposo: hoy es negro; más adelante, otros fondos.
- Tipografía: el reloj ya pide `SamsungOne`, que la tele trae instalada; en la PC se ve con una fuente de
  reemplazo. Si se quiere la misma letra en la demo, habría que conseguir una fuente con licencia libre y
  sumarla en `launcher/fonts/` (ver `docs/styles.md`).

## Historial de decisiones

- **AeroTizen en lugar de un launcher desde cero:** ya resuelve Native Home sin root en modelos 2024.
- **Fork público** (`ohminis/AeroTizen`), con `upstream` apuntando al original para traer mejoras.
- **Ominis como diseño de inicio nuevo**, no como tema: así se elige en Apariencia y convive con Estándar y Cinema.
- **El reloj grande vuelve al encabezado** al bajar a las entradas HDMI, para no tapar el dock.
- **Sin atajo a Samsung Home ni ícono de red** en Ominis y Ominis Noir: el home de Samsung queda en Estándar y Cinema.
- **Ominis Noir en rama aparte**, para probarlo sin frenar Ominis. Las ramas de mejora son iteraciones: al lanzarlas se integran a `mi-tv` (merge), no quedan como versiones paralelas.
- **Ominis Aura con 6 columnas fijas:** no depende del ajuste de tamaño; las apps de más pasan a filas de abajo, que
  quedan debajo del borde hasta bajar con el control. El "AM/PM" solo aparece con el formato de 12 horas.
- **Atajos de Aura solo con íconos,** en una cápsula del mismo vidrio, alto y foco que Home/All apps, para que el
  encabezado tenga un solo lenguaje (se descartaron las píldoras con texto).
- **Logos redondos de Aura con máscara radial:** Chromium 63 recorta sin suavizado el contenido de una capa
  compuesta, y el círculo se veía en escalones; la máscara desvanece el último píxel. Probado en la tele: se ve bien.
- **Noir vuelve al diseño de origen:** el botón ☀ de Noir vuelve a Ominis o a Ominis Aura, según desde cuál se
  entró (ajuste `restReturnLayout`).
- **Nombres:** Ominis (antes StandBy/Ohm) y Ominis Noir; los ids internos siguen siendo `standby` y `rest`.

## Archivos importantes en la PC (fuera de este repo, no subir)

Todo vive en `%USERPROFILE%\.config\aerotizen\` y hay una copia privada en Google Drive
(carpeta "AeroTizen - Privado"):

| Carpeta                   | Qué es                                                                    |
| ------------------------- | ------------------------------------------------------------------------- |
| `cli-3.2.2\aerotizen.exe` | El programa de AeroTizen                                                  |
| `certs\`                  | Certificados de firma de Samsung (necesarios para actualizar el launcher) |
| `backups\`                | Copia del Home original y registro de cada cambio                         |

> No borres `certs\` ni `backups\`: sin ellos no se puede actualizar el launcher ni restaurar el Home de Samsung.

## Volver atrás

1. Volver al launcher oficial: `.\mi-tv\tv.ps1 official`.
2. Restaurar el Home de Samsung: `.\mi-tv\tv.ps1 home-restore` (vista previa), después con `-Yes`.
3. Desenchufar la tele 60 segundos y comprobar que Home abre el home de Samsung.
4. Opcional, desinstalar el launcher:
   ```powershell
   & "$env:USERPROFILE\.config\aerotizen\cli-3.2.2\aerotizen.exe" --tv TV_IP uninstall launcher
   ```
5. Opcional, desactivar el Modo desarrollador: en la tele, Apps → `12345` → Desactivado.

`update launcher` reinstala la versión oficial y **pisa los cambios propios**.

## Traer actualizaciones del original

```powershell
git fetch upstream
git switch main; git merge upstream/main; git push
git switch mi-tv; git merge main
```

## tvkeys.ps1

Script para mandar teclas a la tele por la red (`.\mi-tv\tvkeys.ps1 -Ip TV_IP -Keys KEY_HOME`). En la prueba
la tele aceptó la conexión pero nunca mostró el aviso de permiso, así que no llegó a funcionar. Para mandar
teclas sí funciona `aerotizen key KEY_HOME`. El permiso se guarda en `tv-token.txt`, que está excluido de git.
