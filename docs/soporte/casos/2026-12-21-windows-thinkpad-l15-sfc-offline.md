# Caso resuelto: corrupción de archivos de Windows e inicio de sesión vacío (ThinkPad L15)

> **Fecha:** 20–21 de diciembre de 2026  
> **Estado:** acceso a Windows recuperado y confirmado por el técnico el 21/12; validaciones de aplicaciones y mantenimiento posterior pendientes.  
> **Confidencialidad:** caso anonimizado; no contiene credenciales, identificadores del cliente, números de serie ni archivos personales.

## Síntomas

- Windows 10 22H2 x64 (compilación 19045.6466).
- `STATUS_DLL_NOT_FOUND` al abrir Chrome, Brave y Firefox; `0xC06D007E` con CMD y PowerShell.
- Tras reiniciar, la pantalla de inicio de sesión no mostraba el cuadro de contraseña. Windows llegaba al bloqueo; no era una falla de arranque EFI/BCD.

## Diagnóstico

| Prueba | Resultado observado |
| --- | --- |
| Lenovo UEFI Diagnostics (Storage Quick) | Pruebas visibles del NVMe aprobadas |
| CrystalDiskInfo 9.9.5 | Toshiba NVMe de 256 GB; salud estimada 54 %, 9042 horas, 73,2 TB escritos, 0 avisos críticos y 0 errores de integridad del medio |
| DISM offline `/ScanHealth` | No detectó corrupción en el almacén de componentes |
| SFC offline `/verifyonly` desde WinRE | Detectó infracciones de integridad |
| SFC offline `/scannow` desde WinRE | No pudo iniciar el servicio de reparación |
| Restaurar sistema | Se inició; no consta el resultado final de esa intervención |

La salud del SSD constituye una estimación de desgaste, no una garantía de fiabilidad. La evidencia apunta a corrupción de archivos protegidos de Windows; no se identificó la DLL exacta ni la causa original.

## Intervención eficaz

Se inició **Hiren's BootCD PE 2.0.2** y se ejecutó el BAT [Cósmica SFC Offline](../herramientas/Cosmica_SFC_Offline.bat). El script original, sin modificaciones, identificó `C:\Windows`, solicitó confirmación y ejecutó:

```cmd
sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows /offlogfile=X:\Cosmica_SFC.log
```

**Resultado observado:** SFC informó que encontró archivos dañados y los reparó correctamente; código de salida 0. Tras reiniciar desde el SSD, el técnico confirmó que pudo entrar a Windows. No se formateó ni se reinstaló el sistema.

El resultado favorable con Hiren 2.0.2 no demuestra que toda falla equivalente pueda solucionarse igual ni que el servicio TrustedInstaller estuviera dañado.

## Uso futuro

1. Verificar almacenamiento, cifrado y partición de Windows; realizar una copia de seguridad en otro medio y comprobar que sea recuperable.
2. Arrancar Hiren's 2.0.2. El BAT acepta un entorno PE/RE con sistema activo en X:, incluye detección de instalaciones y se detiene si encuentra cero o múltiples candidatos. Confirmar que el destino detectado sea el correcto.
3. Ejecutar el BAT y leer el resultado de SFC. El código de salida no sustituye su mensaje final.
4. Copiar el registro temporal `X:\Cosmica_SFC.log` a un medio externo antes de reiniciar si se requiere conservar evidencia.
5. Retirar el USB, arrancar Windows y verificar inicio de sesión, archivos del cliente, los programas afectados y un SFC online. Revisar malware y actualizaciones antes de dar el trabajo por concluido.
6. Si falla, revisar los logs y la versión del entorno de recuperación antes de intentar DISM con un origen compatible. No tocar MBR, EFI o BCD sin evidencia específica de un defecto de arranque.

**Seguridad:** SFC modifica archivos protegidos del sistema. No está diseñado para borrar archivos personales; aun así, no garantiza riesgo cero. En este caso el técnico indicó que no pudo respaldar la información antes de reparar; no debe tomarse como práctica recomendada. No se ejecutan formateos, borrados, cambios de particiones ni reparaciones de BCD en el BAT.

**Alcance:** herramienta validada por ejecución real en una ThinkPad L15 con Windows 10 22H2. No hay prueba de una actualización posterior a Windows 11 ni de validación integral de todos los programas. La herramienta es independiente de la web pública y de Cósmica.app.
