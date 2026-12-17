// ===== Ajustes de "Foto con personaje AR" =====
// Cambia estos valores y sube los archivos a la carpeta foto/ del repositorio.
export default {
  // Nombre que aparece en la pantalla del stand y al compartir.
  evento: 'Nombre del evento',

  // Personaje 3D en formato .glb (súbelo a foto/ y cambia el nombre aquí).
  modelo: 'personaje.glb',
  // Tamaño inicial del personaje (1 = normal). Cada visitante lo puede cambiar con dos dedos.
  escala: 1,

  // Marco PNG de 1080 x 1920 px (vertical), con el centro transparente.
  marco: 'marco.png',

  // Texto que se envía junto a la foto al compartir.
  textoCompartir: '¡Mira mi foto con el personaje AR! #MiFotoAR',

  // Contador global de fotos (servicio gratuito Abacus, sin cuenta).
  // Cambia "clave" para empezar un contador nuevo en otro evento.
  contador: {
    servicio: 'https://abacus.jasoncameron.dev',
    espacio: 'detector-ar-foto-k7q2',
    clave: 'feria',
  },
};
