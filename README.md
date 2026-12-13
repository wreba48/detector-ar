# Detector AR

Demo de realidad aumentada: toma una foto o usa la cámara en vivo y la IA (EfficientDet-Lite2 con MediaPipe) reconoce objetos cotidianos y les pone una etiqueta flotante en español. Todo corre en el teléfono.

## QR AR (`/qr/`)

Escanea un código QR y aparece encima una imagen 2D o un modelo 3D (.glb) que tú eliges. En "Mis contenidos" subes el archivo y la página genera el QR para imprimir. Los contenidos se guardan en el navegador del teléfono (IndexedDB). Usa jsQR para leer el código, three.js para dibujar y calcula la posición del QR a partir de sus 4 esquinas.
