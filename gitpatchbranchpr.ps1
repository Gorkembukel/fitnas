# E:\temps\fitnas\git-pr-flow.ps1
param(
    [string]$BranchName = "feat/weight-load-mode",
    [string]$BaseBranch = "main",
    [string]$CommitMessage = "feat: add weight load mode alongside resistance bands",
    [string]$PrTitle = "feat: Ağırlık (weight) yük modu eklendi",
    [string]$PrBody = "Direnç bandı sistemine entegre edilen Ağırlık (🏋️) modu ile kettlebell, plaka ve serbest ağırlık egzersizlerinde hızlı kg seçimi ve ayrı ölçekleme ayarları eklendi."
)

$ErrorActionPreference = "Stop"

function Assert-Command($cmd) {
    if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
        throw "Gerekli araç bulunamadı: $cmd. Lütfen kurulu olduğundan emin olun."
    }
}

Assert-Command "git"
Assert-Command "gh"
Assert-Command "node"

# GitHub CLI oturum kontrolü
gh auth status | Out-Null

# Çalışma dizini temiz mi kontrol et
$status = git status --porcelain
if ($status) {
    Write-Warning "Çalışma dizininde kaydedilmemiş değişiklikler var:"
    git status -s
    $ans = Read-Host "Devam edilsin mi? (e/h)"
    if ($ans -ne "e") { exit 1 }
}

Write-Host "1/6 Ana branch ($BaseBranch) güncelleniyor..." -ForegroundColor Cyan
git checkout $BaseBranch
git pull origin $BaseBranch

Write-Host "2/6 Yeni branch açılıyor: $BranchName" -ForegroundColor Cyan
$branchExists = git branch --list $BranchName
if ($branchExists) {
    git checkout $BranchName
} else {
    git checkout -b $BranchName
}

if (Test-Path ".\apply-weight-patch.mjs") {
    Write-Host "3/6 Patch betiği uygulanıyor..." -ForegroundColor Cyan
    node .\apply-weight-patch.mjs
    # Geçici patch betiğini repo kirletmemesi için sil (istersen bu satırı kaldırabilirsin)
    Remove-Item .\apply-weight-patch.mjs -Force
}

Write-Host "4/6 Değişiklikler commit ve push ediliyor..." -ForegroundColor Cyan
git add -A
git commit -m $CommitMessage
git push -u origin $BranchName

Write-Host "5/6 Pull Request açılıyor..." -ForegroundColor Cyan
$prUrl = gh pr create --base $BaseBranch --head $BranchName --title $PrTitle --body $PrBody
Write-Host "PR Oluşturuldu: $prUrl" -ForegroundColor Green

Write-Host "6/6 PR merge ediliyor ve branch temizleniyor..." -ForegroundColor Cyan
# Branch protection status check varsa --auto ile bekler, yoksa anında squash merge yapar
try {
    gh pr merge $prUrl --squash --delete-branch
} catch {
    Write-Warning "Anında merge engellendi (koruma kuralları/CI bekleniyor olabilir). --auto ile sıraya alınıyor..."
    gh pr merge $prUrl --squash --delete-branch --auto
}

git checkout $BaseBranch
git pull origin $BaseBranch

Write-Host "`n🚀 İşlem tamamlandı! Değişiklikler $BaseBranch dalına aktarıldı." -ForegroundColor Green