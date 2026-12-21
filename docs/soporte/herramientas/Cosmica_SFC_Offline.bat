@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%SystemRoot%\System32"
title COSMICA - Reparacion SFC offline
color 0B
echo ============================================================
echo COSMICA - SFC OFFLINE PARA HIREN'S BOOTCD PE
echo ============================================================
rem Ejecutar solamente desde Windows PE o WinRE.
if not exist "%SystemRoot%\System32\sfc.exe" goto missing
if /i not "%SystemDrive%"=="X:" goto notpe
set "TARGET="
set "COUNT=0"
for %%D in (C D E F G H I J K L M N O P Q R S T U V W Y Z) do (
    if exist "%%D:\Windows\System32\config\SYSTEM" if exist "%%D:\Windows\WinSxS\" if exist "%%D:\Users\" (
        echo Windows candidato: %%D:
        set /a COUNT+=1 >nul
        set "TARGET=%%D:"
    )
)
if not "%COUNT%"=="1" goto ambiguous
set "LOG=X:\Cosmica_SFC.log"
echo.
echo Windows detectado: %TARGET%\Windows
echo Este procedimiento repara archivos protegidos de Windows.
echo No incluye formateo, borrado de datos ni cambios de particiones.
echo ATENCION: sin respaldo no se garantiza riesgo cero.
echo Registro temporal: %LOG% (se pierde al reiniciar).
echo.
choice /C SN /N /M "Ejecutar SFC sobre este Windows? [S/N]: "
if errorlevel 2 goto cancelled
if not errorlevel 1 goto cancelled
echo.
echo Iniciando reparacion. No apagar el equipo...
"%SystemRoot%\System32\sfc.exe" /scannow /offbootdir=%TARGET%\ /offwindir=%TARGET%\Windows /offlogfile="%LOG%"
set "RC=%ERRORLEVEL%"
echo.
echo SFC finalizado. Codigo de salida: %RC%
echo Leer el mensaje de SFC anterior para determinar el resultado.
if exist "%LOG%" echo Registro disponible: %LOG%
echo No se reiniciara automaticamente.
pause
exit /b %RC%
:ambiguous
echo.
echo No se identifico una sola instalacion de Windows.
echo Operacion cancelada para evitar reparar una unidad incorrecta.
pause
exit /b 2
:notpe
echo Ejecutar desde Hiren's o WinRE cuando el sistema activo sea X:.
pause
exit /b 3
:missing
echo No se encontro SFC en el entorno actual.
pause
exit /b 4
:cancelled
echo Operacion cancelada. No se ejecuto SFC.
pause
exit /b 1
