# Portafolio de propuestas web · Fundaciones

Tres propuestas de **sitio web informativo con blog** para fundaciones sin fines de lucro.
Cada propuesta es una dirección creativa completa y navegable, con la misma calidad de oficio
pero una personalidad visual distinta. Sitio estático (HTML/CSS/JS), sin build, listo para desplegar.

## 🔗 Demo en vivo

Showcase: **https://carloshugoeg.github.io/propuestas-web-fundaciones/**

## Las tres propuestas

| # | Propuesta | Causa | Estética y elemento distintivo |
|---|-----------|-------|--------------------------------|
| 01 | **Marea Viva** | Conservación de océanos y costas | Cinematográfica y oscura · *spotlight* que sigue al cursor + parallax · acento coral |
| 02 | **Semilla** | Educación de la primera infancia | Cálida y editorial · título revelado letra por letra + formas orgánicas · serif Fraunces |
| 03 | **Voz Digna** | Derechos humanos y justicia social | Audaz y urgente · palabra que crece a pantalla completa con el scroll + *ticker* · negro y amarillo ácido |

Cada sitio incluye: portada informativa, programas, impacto con contadores animados,
calculadora "tu aporte = ___", donación (único/mensual con montos por impacto),
**blog** (índice + artículo de ejemplo), formularios y footer completo.

## Estructura

```
index.html              Showcase del portafolio
marea-viva/   index.html · blog.html · articulo.html · assets/
semilla/      index.html · blog.html · articulo.html · assets/
voz-digna/    index.html · blog.html · articulo.html · assets/
assets/       estilos y script del showcase
```

## Cómo verlo en local

Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Características

- 100% responsive (móvil, tablet, escritorio)
- Accesibilidad WCAG AA · navegación por teclado · `prefers-reduced-motion`
- Imágenes con *lazy loading* y texto alternativo
- Tipografías vía Google Fonts · sin dependencias ni paso de compilación

## Notas

- El contenido del blog y las fotografías son de ejemplo (demostración).
- En el proyecto final, el blog se conecta a un CMS para publicar sin código y la donación a una pasarela real (Stripe / PayPal).
