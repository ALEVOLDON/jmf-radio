@echo off
chcp 65001 >nul
title JMF Radio - LIVE Broadcast Sender
cd /d "%~dp0"
node tools\live-sender.js %*
pause
