# GAMAN — Landing de preventa

Página estática, sin dependencias ni build. Se abre con doble clic en
`index.html` o se sube tal cual a Vercel, Netlify, Hostinger o cualquier hosting.

## Qué hay que rellenar

Todo está en el bloque `GAMAN = { ... }` al principio de
`assets/js/main.js`. No hace falta tocar nada más:

| Campo            | Qué es                                            |
|------------------|---------------------------------------------------|
| `cierrePreventa` | Fecha y hora en que cierra la preventa (el mes va de 0 a 11: enero = 0) |
| `edicion`        | Número de edición (I, II, III…)                   |
| `fechaInicio`    | Fecha de arranque del plan de acción              |
| `pagos`          | Las tres formas de pago del selector (ver abajo)   |
| `plazas`         | Nº de plazas de la edición                        |
| `envio`          | Donde llegan las reservas (por defecto, Netlify)   |

### El selector de pago

`pagos` es una lista y cada entrada tiene tres textos:

- `op` — lo que se lee bajo la barra ("Pago único", "2 plazos"…)
- `cifra` — el número grande ("800 €", "2 × 400 €"…)
- `nota` — la linea pequeña que lo explica

Hoy son tres opciones, todas por un total de 800 €. Puedes añadir o quitar
entradas: la barra se ajusta sola al número que haya. Si cambias el total,
cambia también la frase "Son 800 € en las tres opciones" en `index.html`,
que está escrita a mano porque es una afirmación sobre el precio.

## Como llegan las reservas

La pagina esta preparada para **Netlify Forms**, que es lo que recoge los
envios sin necesidad de servidor ni de programar nada. En `envio` pone
`"netlify"` y con eso basta.

### Que hay que hacer en Netlify

1. Publica la carpeta en Netlify (arrastrandola a su panel, o conectando el
   repositorio). No hace falta configurar nada de construccion: son archivos
   sueltos.
2. Entra en el formulario una vez publicado y envia una reserva de prueba.
3. En el panel de Netlify, **Forms**, aparece un formulario llamado
   `reserva` con ese envio dentro.
4. En **Forms > Settings > Form notifications**, anade una notificacion por
   email con vuestra direccion. A partir de ahi, cada reserva os llega al
   correo ademas de quedar guardada en el panel.

Las reservas quedan guardadas en Netlify aunque el correo falle, y se pueden
descargar en CSV desde ese mismo panel.

### En local no envia

Abriendo la pagina en tu ordenador (`localhost`) el formulario valida los
campos y enseña el mensaje de gracias, pero no manda nada: no hay ningun
Netlify escuchando. Es a proposito, para que no salte un error que no
significa nada. En cuanto este publicada, envia de verdad sola.

### Si algun dia no usais Netlify

En `envio` se puede poner:

- `"netlify"` — lo recoge Netlify (lo que hay ahora).
- `"demo"` — no envia nada, solo valida y da las gracias.
- Una URL, por ejemplo la de Formspree, Make o Zapier — se envia ahi.

### Lo que llega en cada reserva

`nombre`, `email`, `movil` y `consentimiento` (vale `on` cuando han marcado
la casilla: esa es vuestra prueba de que aceptaron las llamadas).

Viaja tambien un campo `empresa` que siempre llega vacio. Es una trampa para
robots: esta fuera de pantalla y una persona no puede verlo ni rellenarlo,
asi que si llega con algo dentro, Netlify descarta ese envio como spam. No lo
quites.

## El video de la portada (VSL)

Esta en YouTube y se cambia en una linea: `video` en `assets/js/main.js`.
Se pone el identificador, que es lo que va despues de `v=` en la direccion
de YouTube. Si en `https://youtu.be/gzN_ECR3gik`, el identificador es
`gzN_ECR3gik`.

Dejandolo vacio (`""`) el video desaparece de la portada.

La miniatura es `assets/img/vsl-portada.webp`. Para cambiarla, sustituid ese
archivo por otro de la misma proporcion (16:9) y cambiadle el nombre, porque
las imagenes cachean un ano: si conserva el nombre, quien ya entro seguira
viendo la vieja.

**YouTube no carga hasta que alguien pulsa play.** Hasta entonces solo se ve
un marco nuestro y Google no recibe nada. Esto se hizo asi por dos motivos:
la portada abre rapido, y quien solo pasa por la web no recibe cookies de
Google. Por eso la politica de cookies puede decir la verdad.

Si algun dia se cambia por un video incrustado a la manera normal, hay que
actualizar la politica de cookies: pasaria a poner cookies de Google a todo
el que entre, sin preguntar.

## El precio, escondido

Ahora mismo la web no ensena precio. Lo controla `mostrarPrecio` en
`assets/js/main.js`:

- `false` (ahora) — se esconden la cifra grande y el selector de plazos, y en
  su sitio sale una linea diciendo que se puede pagar a plazos. Bajo el
  titular pone `desdeSinPrecio`.
- `true` — vuelve todo: la cifra, las tres formas de pago y la linea `desde`.

No se ha borrado nada. Cuando tengais el precio decidido, cambiais esa
palabra y repasais que `pagos` y `desde` digan las cifras correctas.

## Publicar cambios

La carpeta es un repositorio de git conectado a Netlify. Cada vez que subes
un cambio, Netlify lo publica solo en menos de un minuto. No hay que
arrastrar nada.

Despues de tocar cualquier archivo, desde esta carpeta:

```
git add -A
git commit -m "lo que has cambiado"
git push
```

Y ya esta. En Netlify, en **Deploys**, se ve la publicacion en marcha.

`netlify.toml` lleva la configuracion: cabeceras de seguridad, cuanto tiempo
cachea cada cosa y que las imagenes duren un ano en cache mientras que los
estilos y el codigo se refrescan siempre. Si cambiais una imagen, cambiadle
el nombre, o los visitantes de siempre seguiran viendo la vieja.

`404.html` es la pagina que sale cuando alguien entra a una direccion que no
existe. Netlify la usa sola.

## Paginas legales

Hay tres, enlazadas desde el pie de todas las paginas:

- `privacidad.html` — politica de privacidad
- `aviso-legal.html` — aviso legal
- `cookies.html` — politica de cookies

### Lo que falta rellenar

Busca en esos archivos la palabra **pendiente**: cada hueco sale marcado con
un recuadro de rayas en la propia pagina, para que no se os cuele ninguno al
publicar. Son los mismos datos en los dos primeros archivos:

- Nombre o razon social del titular
- NIF o DNI
- Domicilio
- Correo de contacto
- Telefono (opcional)
- Datos registrales (solo si es sociedad)

Cuando los tengais, sustituid cada `<span class="falta">...</span>` por el
dato, quitando la etiqueta entera.

### El aviso de cookies

Esta en `assets/js/cookies.js` y sale en todas las paginas. Hoy la web **no
pone ninguna cookie**: solo guarda dos marcas tecnicas, la de la animacion de
entrada y la de vuestra respuesta a este aviso.

El aviso esta puesto para el dia que anadais medicion o un pixel de
publicidad. Ese codigo se pega dentro de la funcion `arrancarMedicion`, al
principio del archivo, y asi solo se ejecuta para quien haya pulsado Aceptar.
Ese dia hay que actualizar `cookies.html` con el nombre de la herramienta,
para que sirve y cuanto dura.

La decision se recuerda 12 meses. Para volver a preguntar hay un enlace
**Preferencias de cookies** en el pie de todas las paginas.

## Marca

- **Carbon Gray** `#0d0d0d` · **Accent** `#596571` · **Ice White** `#f1f9ff`
- **Tipografía única: Eurostile Extended** (`assets/fonts/EurostileBQ-Extended.otf`).
  Se usa en toda la página: títulos, cuerpo, botones y datos.
- Los titulares llevan degradado de blanco arriba a gris abajo y tracking
  negativo (`.display` en el CSS).

> **Pendiente:** Eurostile Extended **Black** no está instalada. Los cuatro
> archivos que se probaron eran byte a byte el mismo y venían corruptos (la
> tabla `cmap` está mal formada y Chrome la rechaza). Si aparece una copia
> buena, basta con añadir un segundo `@font-face` con `font-weight:900` y los
> titulares cogerán el peso grueso solos.

## Estructura

```
index.html
assets/
  css/style.css
  js/main.js        ← configuración aquí arriba del todo
  fonts/EurostileBQ-Extended.otf
  img/              ← logo, fondos espaciales, paleta
```

## Secciones

0. **Pantalla de carga** — una cuenta sube hasta +10.000 € y se desploma hasta el
   stop loss; al acabar sale el boton "Deja de quemar tu dinero" y entra la landing.
   Se ve una vez por visita (se recuerda en `sessionStorage`) y se puede saltar.
   Las cifras son un ejemplo y la propia pantalla lo dice.
1. **Hero** — titular, cuenta atras y una luz que respira al fondo
2. **El problema** — tres dolores del alumno
3. **El metodo** — tecnica e identidad, con su icono cada una
4. **Tres frentes** — grabadas · 2 a 1 · sala, cada una con su propia grafica
5. **Estructura** — semana previa + 30 dias + semana extra, con el panel en vivo
6. **De la mano contigo** — Damian y Adrian, con foto y el papel de cada uno
7. **Reserva** — la tarjeta de oferta: precio, seis cosas incluidas y formulario
8. **Acompanamiento** — 3, 6 o 12 meses despues del plan
9. **Scalping GAMAN** — el producto tecnico que se vende aparte
10. **Dudas** — FAQ con objeciones

## El panel "Sesión en curso"

Es una ilustración animada, **no** datos de mercado: dibuja un paseo
aleatorio acotado que se actualiza cada 1,4 s. El propio panel lo dice
("Gráfico ilustrativo · No es una señal"). Solo se mueve mientras se ve en
pantalla y la pestaña está delante. El código está al final de
`assets/js/main.js`.

## Ver en local

```
npx serve -l 4321 .
```

Luego abre http://localhost:4321
