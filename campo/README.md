# CeraMetric Campo

**Para la foto que se saca en plena excavación.** La cerámica está sobre tierra, piedras y raíces, y ninguna detección automática la separa bien. Con esta app encerrás con el dedo lo que sirve —las piezas y la escala— y todo lo demás queda en blanco liso. Esa foto limpia se abre después en [CeraMetric](../) para calibrar y medir.

### ▶ [Abrir CeraMetric Campo](https://emilios81.github.io/cerametric/campo/)

Se instala en el celular como una app (en Chrome: menú **⋮ → Instalar app** o **Agregar a la pantalla principal**; en iPhone, desde Safari: **Compartir → Agregar a inicio**). Una vez abierta funciona **sin señal**. La foto no se sube a ningún lado: todo se procesa en el celular.

## Cómo se usa

1. **Sacar foto** o **Abrir de la galería**.
2. **Dejar**: encerrá cada pieza siguiendo su borde, y encerrá la escala. Con **dos dedos** acercás y movés la foto. La forma de la zona se elige en el botón de al lado:
   - **mano alzada**, para seguir el borde de una pieza;
   - **rectángulo**, para la escala;
   - **óvalo**, solo si calza justo en una pieza redondeada.
3. **Quitar**: si adentro de una zona quedó algo que sobra —una piedra, una raíz, una sombra pegada—, encerralo y se va. Quitar gana siempre sobre dejar.
4. Cada zona tiene una **×** para borrarla; la flecha deshace el último cambio y el ojo muestra cómo va a quedar.
5. **Guardar**: elegís fondo **blanco** (cerámica oscura) o **negro** (cerámica clara), opcionalmente una **sigla o UE** que va al nombre del archivo, y **Descargar** o **Compartir**.
6. En CeraMetric: abrí la foto, elegí **Tipo de fondo: Claro** (o **Oscuro** si guardaste en negro), marcá y calibrá la escala, y detectá como siempre.

> Si la mandás por WhatsApp, mandala **como documento**: como foto, WhatsApp la comprime y la achica.

## Lo que hay que saber para que mida bien

**Sobre tierra, la línea que trazás es el borde que se va a medir.** CeraMetric no distingue la tierra que quedó adentro de la zona de la cerámica: todo lo que no es fondo liso cuenta como pieza. Por eso hay que acercarse y seguir el borde bien pegado. En la prueba, un tiesto trazado pegado al borde midió 49.89 cm² (real: 50.27) y 9.97 × 6.39 cm (real: 10 × 6.4); el mismo tipo de pieza encerrada con un óvalo holgado midió 45.22 cm² para una pieza de 27.28, porque se llevó la tierra de alrededor.

**No redibuja nada.** A diferencia de sacar el fondo con una IA generativa, esta app copia los píxeles marcados tal cual —en la prueba, 1.103.846 de 1.103.846 idénticos al original— y pinta el resto de un color parejo. Las piezas y la escala conservan su tamaño exacto.

**Fotos muy grandes.** Un lienzo de Safari en iPhone no admite más de 16.7 millones de píxeles, así que una foto de 48 o 50 MP se achica **entera**, con el mismo factor en los dos sentidos, a unos 16 MP. La escala sigue valiendo porque se achica todo junto (en la prueba, la proporción entre una pieza y la regla quedó en 0.5002 contra 0.5 real). La app avisa cuando lo hace.

**La foto se guarda en PNG**, que no comprime con pérdida: un JPG dejaría manchas justo en el borde recién recortado.

**Cómo fotografiar.** Desde arriba, con el celular paralelo al suelo: una foto inclinada achica lo que queda lejos y eso no se corrige después. La escala va al lado de las piezas y al mismo nivel.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Toda la app |
| `manifest.webmanifest` | Nombre, colores e íconos para instalarla |
| `sw.js` | Guarda la app en el celular para usarla sin señal |
| `icono.svg`, `icono-192.png`, `icono-512.png` | Íconos |

> **Al publicar un cambio, subí la versión en `sw.js`** (`const V="cm-campo-v1.0"`): si no, los celulares que ya la tienen instalada siguen usando la copia vieja.
