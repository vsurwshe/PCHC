#!/usr/bin/env pwsh

Write-Host "`n================================" -ForegroundColor Cyan
Write-Host "Installing Palm Clinic System" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

Write-Host "📦 Installing root dependencies..." -ForegroundColor Yellow
npm install

Write-Host "`n📦 Installing backend dependencies..." -ForegroundColor Yellow
Push-Location backend
npm install
Pop-Location

Write-Host "`n📦 Installing frontend dependencies..." -ForegroundColor Yellow
Push-Location frontend
npm install
Pop-Location

Write-Host "`n================================" -ForegroundColor Green
Write-Host "✅ Installation Complete!" -ForegroundColor Green
Write-Host "================================`n" -ForegroundColor Green

Write-Host "📝 To start both servers, run:" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor White
Write-Host "`n"
