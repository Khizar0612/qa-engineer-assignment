@echo off
cd /d "%~dp0"
if "%JMETER_HOME%"=="" set JMETER_HOME=C:\jmeter
if exist results rmdir /s /q results
if exist report rmdir /s /q report
mkdir results
call "%JMETER_HOME%\bin\jmeter.bat" -n -t testplan\restful_booker.jmx -l results\results.jtl -j results\jmeter.log -e -o report %*
