@echo off
setlocal
cd /d "%~dp0"

set "LTCD_PORT=3001"
set "LTCD_URL=http://127.0.0.1:%LTCD_PORT%"

echo [1/4] 检查服务状态...
powershell -NoProfile -Command "try { $response = Invoke-WebRequest -Uri '%LTCD_URL%/api/health' -UseBasicParsing -TimeoutSec 2; if ($response.StatusCode -eq 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
if not errorlevel 1 goto :open_only

netstat -ano | findstr /r /c:":%LTCD_PORT% .*LISTENING" >nul
if errorlevel 1 goto :build

echo 检测到 %LTCD_PORT% 端口已被占用，将切换到 3002 启动。
set "LTCD_PORT=3002"
set "LTCD_URL=http://127.0.0.1:%LTCD_PORT%"

:build
echo [2/4] 正在构建前端...
call npm --prefix "%~dp0app\client" run build
if errorlevel 1 goto :error

echo [3/4] 正在构建后端...
call npm --prefix "%~dp0app\server" run build
if errorlevel 1 goto :error

echo [4/4] 正在启动应用（端口 %LTCD_PORT%）...
start "LTCD Browser" cmd /c "timeout /t 3 >nul && start "" "%LTCD_URL%""
set "PORT=%LTCD_PORT%"
call npm --prefix "%~dp0app\server" run start
goto :end

:open_only
echo 检测到 LTCD 已在运行，直接打开浏览器。
start "LTCD Browser" "%LTCD_URL%"
goto :end

:error
echo.
echo 启动失败，请检查上面的构建日志。
pause
exit /b 1

:end
endlocal
