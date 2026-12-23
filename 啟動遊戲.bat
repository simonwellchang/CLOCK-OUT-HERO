@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在啟動 CLOCK OUT, HERO! 本機伺服器...
node start_server.js
pause
