@echo off
title Life OS
echo.
echo  ╔══════════════════════════════════════╗
echo  ║         Life OS — Starting           ║
echo  ║   Open: http://localhost:3000        ║
echo  ║   Press Ctrl+C to stop              ║
echo  ╚══════════════════════════════════════╝
echo.
start "" http://localhost:3000
node server.js
pause
