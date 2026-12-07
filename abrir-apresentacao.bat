@echo off
setlocal
rem ------------------------------------------------------------------
rem  Defesa do TCC - abre a apresentacao no Chrome ou no Edge.
rem
rem    abrir-apresentacao.bat            abre dist\index.html (apresentacao definitiva, 14 slides, offline, sem servidor)
rem    abrir-apresentacao.bat servidor   inicia "vite preview" e abre http://localhost:4173
rem    abrir-apresentacao.bat unico      abre dist-standalone\defesa-tcc.html (arquivo unico)
rem    abrir-apresentacao.bat 15min      abre dist\index.html na versao de 15 min (?version=15min)
rem    abrir-apresentacao.bat consolidada   abre a versao consolidada de 18 slides (?version=consolidada)
rem
rem  Se dist\ nao existir e o Node.js estiver instalado, a apresentacao e
rem  gerada antes (npm run build).
rem  DRYRUN=1 apenas mostra o que seria aberto (usado nos testes).
rem ------------------------------------------------------------------
cd /d "%~dp0"

set "BROWSER="
for %%P in (
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LocalAppData%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
  "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
) do (
  if not defined BROWSER if exist %%P set "BROWSER=%%~P"
)

if /i "%~1"=="servidor" goto servidor
if /i "%~1"=="unico" goto unico

if not exist "dist\index.html" (
  where npm >nul 2>nul || (
    echo [erro] dist\index.html nao existe e o Node.js nao foi encontrado.
    echo        Instale o Node.js e rode: npm install ^&^& npm run build
    pause
    exit /b 1
  )
  echo Gerando a apresentacao (npm run build^)...
  call npm run build || (pause & exit /b 1)
)
set "TARGET=%~dp0dist\index.html"
if /i "%~1"=="15min" (
  set "U=%~dp0"
  call set "U=%%U:\=/%%"
  call set "TARGET=file:///%%U%%dist/index.html?version=15min#slide-01"
)
if /i "%~1"=="consolidada" (
  set "U=%~dp0"
  call set "U=%%U:\=/%%"
  call set "TARGET=file:///%%U%%dist/index.html?version=consolidada#slide-01"
)
goto abrir

:unico
if not exist "dist-standalone\defesa-tcc.html" (
  echo [erro] dist-standalone\defesa-tcc.html nao existe. Rode: npm run build:standalone
  pause
  exit /b 1
)
set "TARGET=%~dp0dist-standalone\defesa-tcc.html"
goto abrir

:servidor
where npm >nul 2>nul || (
  echo [erro] Node.js nao encontrado; use o modo padrao, sem servidor.
  pause
  exit /b 1
)
if not exist "dist\index.html" call npm run build
if defined DRYRUN (echo [teste] servidor: npx vite preview --port 4173 / navegador="%BROWSER%" & exit /b 0)
echo Iniciando servidor local em http://localhost:4173  (feche esta janela para encerrar)
start "" /b cmd /c "timeout /t 2 >nul & if defined BROWSER (start "" "%BROWSER%" --new-window http://localhost:4173/) else (start "" http://localhost:4173/)"
call npx vite preview --port 4173 --strictPort
exit /b 0

:abrir
if defined DRYRUN (echo [teste] navegador="%BROWSER%" alvo="%TARGET%" & exit /b 0)
if defined BROWSER (
  start "" "%BROWSER%" --new-window "%TARGET%"
) else (
  echo Chrome/Edge nao encontrados; abrindo no navegador padrao.
  start "" "%TARGET%"
)
echo Apresentacao aberta. Atalhos: F tela cheia, N apresentador, G visao geral, ? ajuda.
endlocal
