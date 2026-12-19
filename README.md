# Carta de amor interactiva

Un retrato hecho con miles de “te amo” en 66 idiomas. De lejos se ve la foto y, al acercarte, cada línea es un “te amo” en un idioma distinto.

## Cómo se usa

- **Pellizca con dos dedos** para ampliar o alejar. Con **doble toque** se acerca rápido. En computadora usa la rueda del mouse.
- **Arrastra** con un dedo para moverte por la foto.
- **Toca una frase** para ver en qué idioma está.
- **Lupa**: desliza el dedo sobre la foto para agrandar las palabras y ver el idioma.
- **Color**: desliza el dedo para revelar el color de la foto, con brillo y palabras que flotan.
- **Te amo**: te lleva al “Te amo” principal.
- **Ver todo**: regresa al retrato completo.
- **Auto / B/N / Colores**: cambia el estilo. En *Auto*, las palabras se pintan de colores cuando te acercas mucho.
- **Otra foto**: arma el mosaico con cualquier foto de tu dispositivo. Solo se ve en tu pantalla y no se guarda.

## Publicarlo en GitHub Pages

1. En [github.com](https://github.com), crea un repositorio nuevo y **público**, por ejemplo `carta-de-amor`.
2. Entra al repositorio y toca **Add file → Upload files**. Sube estos archivos:
   `index.html`, `style.css`, `script.js`, `foto-bn.jpg`, `foto-color.jpg` y `README.md`.
3. Toca **Commit changes**.
4. Ve a **Settings → Pages**. En *Build and deployment*, elige **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Toca **Save**.
5. Espera uno o dos minutos. Tu página va a estar en:
   `https://TU-USUARIO.github.io/carta-de-amor/`

Ese es el link que puedes compartir. La foto la puede ver cualquier persona que tenga el link.

## Cambiar la foto

Reemplaza `foto-bn.jpg` (blanco y negro) y `foto-color.jpg` (color) por tus propias fotos, con los mismos nombres. Funcionan mejor en vertical y con la cara al centro. Las fotos actuales miden 907 × 1199 px.

## Archivos

| Archivo | Qué hace |
| --- | --- |
| `index.html` | La página: el lienzo y los botones |
| `style.css` | Los estilos |
| `script.js` | Todo el dibujo y los gestos (Canvas 2D, sin librerías) |
| `foto-bn.jpg`, `foto-color.jpg` | La foto en blanco y negro y en color |

Si abres `index.html` directo desde la computadora con doble clic, es posible que la foto no cargue por la seguridad del navegador. Usa el link de GitHub Pages o un servidor local, por ejemplo `python3 -m http.server`.

## Créditos

La idea viene de un reel de Instagram de arpita_techai. Las tipografías son de Google Fonts.
