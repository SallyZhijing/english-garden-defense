@echo off
chcp 65001 >nul
title 允许手机访问 - Windows 防火墙

net session >nul 2>&1
if errorlevel 1 (
  echo.
  echo   请右键这个文件，选择“以管理员身份运行”。
  echo.
  pause
  exit /b
)

echo.
echo   正在为「英语花园保卫战」放行 TCP 8080 端口...
netsh advfirewall firewall delete rule name="英语花园保卫战 8080" >nul 2>&1
netsh advfirewall firewall add rule name="英语花园保卫战 8080" dir=in action=allow protocol=TCP localport=8080

echo.
echo   完成。现在手机和电脑连同一个 Wi-Fi，再扫码试试。
echo   如果仍然打不开，请检查电脑当前的 IPv4 地址是否还是 192.168.10.15。
echo.
pause