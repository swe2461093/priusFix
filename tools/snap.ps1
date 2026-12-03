param([string]$Name)
# Тухайн алхмын кодыг stages\<Name>\src руу хуулж, scss-ийг compile хийнэ.
$p = "C:\Users\Acer\Documents\priusFix"
Push-Location $p
& "C:\Program Files\nodejs\node.exe" node_modules\sass\sass.js src/scss/main.scss src/css/main.css --no-source-map --quiet-deps --silence-deprecation=import,global-builtin,color-functions,if-function
Pop-Location
$dst = "$p\stages\$Name\src"
if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
robocopy "$p\src" $dst /E /NFL /NDL /NJH /NJS /NP | Out-Null
# Зураг авахад туслах demo.js-г зөвхөн stage хуулбарт нэмнэ (үндсэн кодонд ороогүй).
Copy-Item "C:\Users\Acer\AppData\Local\Temp\claude\s\599705661957\scratchpad\demo.js" "$dst\js\demo.js" -Force
$ix = [IO.File]::ReadAllText("$dst\index.html")
$ix = $ix.Replace("</body>", "  <script src=`"./js/demo.js`"></script>`n</body>")
[IO.File]::WriteAllText("$dst\index.html", $ix, (New-Object Text.UTF8Encoding $false))
"snapshot $Name"
