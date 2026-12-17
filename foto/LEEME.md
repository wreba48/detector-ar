# Foto con personaje AR

- Se abre desde el botón "Tómate una foto" de la cámara del QR, con el mismo contenido de ese QR. El contador se ve en el editor (qr/?editar, pestaña Contador).
- Para cambiar personaje, marco o nombre del evento edita `config.js`.
  - Personaje: un archivo `.glb` (por ejemplo de Poly Pizza o Sketchfab). Si trae animaciones, el botón de la derecha las va cambiando.
  - Marco: PNG de 1080 x 1920 px con el centro transparente.
- Contador: servicio gratuito Abacus (abacus.jasoncameron.dev), sin cuenta ni token. Cuenta las fotos de cada día y el total. Para empezar en cero en otro evento cambia `contador.clave`.
- Personaje de ejemplo: RobotExpressive de Tomás Laulhé (Quaternius), licencia CC0.
