$src = "C:\Users\musta\.gemini\antigravity-ide\brain\c77cefce-1d4d-48db-8100-5bc106899df3"
$dst = "c:\Users\musta\OneDrive\Belgeler\GitHub\menderesdemir\assets"

Copy-Item "$src\hero_bg_1784277804291.png" -Destination "$dst\hero_bg.png" -Force
Copy-Item "$src\ferforje_korkuluk_1784277907844.png" -Destination "$dst\ferforje_korkuluk.png" -Force
Copy-Item "$src\celik_konstruksiyon_1784277916813.png" -Destination "$dst\celik_konstruksiyon.png" -Force
Copy-Item "$src\prefabrik_ev_1784277924807.png" -Destination "$dst\prefabrik_ev.png" -Force
Copy-Item "$src\hakkimizda_1784277940377.png" -Destination "$dst\hakkimizda.png" -Force
Copy-Item "$src\merdiven_korkuluk_1784277948222.png" -Destination "$dst\merdiven_korkuluk.png" -Force
Write-Output "All images copied successfully!"
