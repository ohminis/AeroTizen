# Mi tele: instalación y cómo volver atrás

Notas propias sobre este fork de [AeroTizen](https://github.com/helalaou/AeroTizen).

## Estado actual

- Tele: Samsung UN50DU7000 (2024), Tizen 9.0.
- Launcher AeroTizen 3.5.0 instalado como `DclHome001.Home`.
- **Native Home aplicado:** el botón Home y el encendido abren AeroTizen.
- No se usó `debloat` ni `root`.

## Archivos importantes en la PC (fuera de este repo, no subir)

Todo vive en `%USERPROFILE%\.config\aerotizen\`:

| Carpeta | Qué es |
|---|---|
| `cli-3.2.2\aerotizen.exe` | El programa de AeroTizen |
| `certs\` | Certificados de firma de Samsung (necesarios para actualizar el launcher) |
| `backups\` | Copia del Home original y registro de cada cambio |

> No borres `certs\` ni `backups\`: sin ellos no se puede actualizar el launcher ni restaurar el Home de Samsung.

En los comandos de abajo, `TV_IP` es la IP de la tele en la red local.

## Volver atrás

1. Restaurar el Home de Samsung (primero muestra una vista previa y después aplica):
   ```powershell
   & "$env:USERPROFILE\.config\aerotizen\cli-3.2.2\aerotizen.exe" --tv TV_IP home restore
   & "$env:USERPROFILE\.config\aerotizen\cli-3.2.2\aerotizen.exe" --tv TV_IP home restore --yes
   ```
2. Desenchufar la tele 60 segundos y comprobar que Home abre el home de Samsung.
3. Opcional, desinstalar el launcher:
   ```powershell
   & "$env:USERPROFILE\.config\aerotizen\cli-3.2.2\aerotizen.exe" --tv TV_IP uninstall launcher
   ```
4. Opcional, desactivar el Modo desarrollador: en la tele, Apps → `12345` → Desactivado.

## Instalar mi versión del launcher

Los cambios propios están en la rama `mi-tv`. Se instalan con el mismo ID, así Native Home sigue funcionando:

```powershell
& "$env:USERPROFILE\.config\aerotizen\cli-3.2.2\aerotizen.exe" --tv TV_IP install .\launcher
```

`update launcher` reinstala la versión oficial y **pisa los cambios propios**.

## Traer actualizaciones del original

```powershell
git fetch upstream
git switch main; git merge upstream/main; git push
git switch mi-tv; git merge main
```

## tvkeys.ps1

Script para mandar teclas a la tele por la red (`.\mi-tv\tvkeys.ps1 -Ip TV_IP -Keys KEY_HOME`). En la prueba la tele aceptó la conexión pero nunca mostró el aviso de permiso, así que no llegó a funcionar. El permiso se guarda en `tv-token.txt`, que está excluido de git.
