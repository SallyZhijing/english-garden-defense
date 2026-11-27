@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 英语花园保卫战 - 手机扫码访问

echo.
echo   英语花园保卫战 · 手机扫码访问
echo   ==========================================
echo.
echo   1. 请确保手机和这台电脑连接同一个 Wi-Fi。
echo   2. 手机扫描「二维码-局域网.png」，或直接访问：
echo.
echo        http://192.168.10.15:8080/
echo.
echo   3. 关闭这个窗口就会停止服务。
echo.
echo   如果手机打不开，请检查：
echo     - 电脑和手机是否在同一个 Wi-Fi；
echo     - Windows 防火墙是否允许 Python 访问网络；
echo     - 电脑的 IPv4 地址是否还是 192.168.10.15
echo       （在命令行输入 ipconfig 查看“无线局域网适配器 WLAN”）。
echo     - 还是不行的话，右键运行「允许手机访问（防火墙）.bat」，
echo       选择“以管理员身份运行”，放行 8080 端口。
echo.

start "" "%~dp0二维码-局域网.png"

where python >nul 2>nul
if errorlevel 1 (
  py -3 -m http.server 8080 --bind 0.0.0.0
) else (
  python -m http.server 8080 --bind 0.0.0.0
)

echo.
echo 服务已停止，按任意键关闭窗口。
pause >nul