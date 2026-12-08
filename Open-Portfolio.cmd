@echo off
rem Double-click to preview the portfolio with working games.
rem (Opening index.html directly uses file:// and browsers block the games there.)
cd /d "%~dp0"
start "" http://localhost:8080/
echo Portfolio running at http://localhost:8080/  -  close this window to stop.
python -m http.server 8080
