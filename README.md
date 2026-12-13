# Quiz de Cabina · SkyLuxe Airway

Juego de aviación en español para practicar la lectura de seis instrumentos simplificados. Solo para entretenimiento y simulación. No usar para operar aeronaves.

## Partidas

Selecciona un modo y pulsa **Jugar**. Elige respuestas con A, B y C o toca las opciones. En las rondas de identificación, selecciona una esfera directamente o pulsa 1 a 6 en orden de lectura. En las demás rondas puedes pulsar una esfera para verla ampliada. Usa Esc para pausar.

| Modo | Objetivo |
| --- | --- |
| Aprendiz | 8 de 10, sin reloj y con pistas |
| Primer oficial | 8 de 10 con reloj opcional de 30 segundos por pregunta, con 3 vidas |
| Comandante | 12 de 15 con reloj opcional de 15 segundos por pregunta, con 3 vidas |
| Contrarreloj | 10 aciertos en 90 segundos de respuesta |
| Supervivencia | Al menos 15 aciertos antes de perder las 3 vidas |
| Examen | 40 de 50, sin pistas ni límite de tiempo |

En los modos con vidas, la partida termina al perder la última o agotar el mazo. El reloj se detiene durante explicaciones, ampliaciones y pausas. Los aciertos valen 100 puntos, o 50 con pista. Cada acierto consecutivo suma 20 puntos extra hasta un máximo de 100 adicionales. Los récords se guardan por modo en el navegador.

## Contenido

- 300 tarjetas, con 100 por rango. Aprendiz combina identificación, conceptos y lecturas directas. Primer oficial añade interpretación de escalas, rumbo y cálculos sencillos. Comandante combina varios datos en problemas de vuelo y recorridos por tramos.
- Las tarjetas incluyen variantes numéricas. El juego baraja las opciones y evita repetir una tarjeta hasta recorrer el banco del rango dentro de cada modo. El historial se guarda en el navegador cuando el almacenamiento está disponible.
- Contrarreloj, Supervivencia y Examen intercalan los tres rangos. El reloj no cambia el banco de preguntas. Los récords de la versión con niveles se guardan por separado de los anteriores y se diferencian entre partidas con y sin reloj.
- Instrumentos 2D dibujados con Canvas y paisaje exterior decorativo 3D con Three.js 0.180.0 (MIT), cargado desde jsDelivr. Si la descarga o WebGL 2 no están disponibles se proyecta una pista en perspectiva con Canvas. El botón del parabrisas permite cambiar a la vista plana.
- Audio opcional por Web Audio. Imagen de portada y emblema del proyecto SkyLuxe Airway.
- Sin cuentas ni base de datos. No requiere instalar paquetes.

## Desarrollo y publicación

Desde la raíz, ejecuta `python3 -m http.server 8080` y abre http://localhost:8080/. Para probar las reglas y el banco de preguntas, ejecuta `node tests/check.cjs`. Las pruebas simulan los controles y no validan la representación visual de WebGL.

En GitHub Pages selecciona la rama `main` y la carpeta `/(root)` para publicar las actualizaciones del juego.
