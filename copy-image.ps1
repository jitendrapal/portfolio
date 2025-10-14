# PowerShell script to copy your profile image
# Save your image as 'profile.jpg' in the same folder as this script
# Then run this script

$sourceImage = "profile.jpg"
$destinationPath = "public\images\profile.jpg"

if (Test-Path $sourceImage) {
    Copy-Item $sourceImage $destinationPath -Force
    Write-Host "✅ Profile image copied successfully to $destinationPath" -ForegroundColor Green
    Write-Host "🔄 Now run: npm run build && npm run preview" -ForegroundColor Yellow
} else {
    Write-Host "❌ Source image 'profile.jpg' not found in current directory" -ForegroundColor Red
    Write-Host "📝 Please save your image as 'profile.jpg' in this folder first" -ForegroundColor Yellow
}
