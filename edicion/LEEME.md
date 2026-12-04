<!-- 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO -->
# Edición del video completo (monitoria · despedida de Helena)

Los clips NO se guardan en el repo (pesan ~4 GB). Todo trabaja en una carpeta `clips/` al lado del repo.

1. **Bajar los clips** de Drive (la carpeta debe estar compartida "cualquiera con el enlace"); `drive.tsv` = id y nombre:
   ```bash
   mkdir -p ../clips/raw && while IFS=$'\t' read id n; do curl -L -o "../clips/raw/$n.mp4" "https://drive.usercontent.google.com/download?id=$id&export=download&confirm=t"; done < edicion/drive.tsv
   ```
2. **Subtítulos**: `transcribir.py` (faster-whisper, modelo large-v3-turbo) escribe `clips/subs/<nombre>.json`.
   Los errores de transcripción se corrigen en `CORRECCIONES` dentro de `armar.py`.
3. **Transición** (cenefa azul): `node edicion/transicion.cjs` → `clips/stinger/s000.png…s035.png`.
4. **Fuentes** para los subtítulos: instancias estáticas de Plus Jakarta Sans en `clips/fonts/PJS-500.ttf`, `PJS-700.ttf` y `PJS-800.ttf`
   (`fonttools varLib.instancer app/public/fonts/PlusJakartaSans.ttf wght=800 -o PJS-800.ttf`).
5. **Orden y nombres**: `orden.tsv`.
6. **Armar**: `python3 edicion/armar.py --clips ../clips` → `out/video-completo.mp4`.
   Para revisar un solo clip: `--solo 3`.
