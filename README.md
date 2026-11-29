# Relevo: landing page

Landing para promocionar la app Relevo. React + Vite + JavaScript + Tailwind CSS v4, misma estructura que ViveBien.

## Estructura de la página (orden en `src/App.jsx`)

1. `Hero.jsx`: título, subtítulo y vista de la app
2. `ContactForm.jsx`: formulario de contacto (Netlify Forms)
3. `CTABanner.jsx`: llamada a la acción
4. `Servicio.jsx`: qué es Relevo (avisa, asigna, entrega)
5. `Beneficios.jsx`: seis beneficios
6. `Testimonios.jsx`: lo que pidieron expertos y usuarios, y resultados de la prueba
7. `Cierre.jsx`: argumento final
8. `Footer.jsx`: redes sociales y contador de visitas (`VisitCounter.jsx`)

Para cambiar el orden de las secciones, mueve las líneas en `App.jsx`.

## Local

```bash
npm install
npm run dev
```

## Netlify

- Con Git: *Add new site > Import an existing project*. Build `npm run build`, carpeta `dist`.
- Sin Git: `npm run build` y arrastra `dist/` a https://app.netlify.com/drop

### Formulario
Funciona solo ya desplegado en Netlify (en localhost mostrará el mensaje de error, es normal).
Las respuestas se ven en Netlify > tu sitio > **Forms**. Si cambias los campos de `ContactForm.jsx`,
cambia también el formulario oculto de `index.html`.

### Contador de visitas
Usa `countapi.mileshilliard.com` (gratuito, sin registro, datos públicos). Cuenta una vez por sesión
del navegador. Si el servicio no responde, el contador se oculta. La clave está en `VisitCounter.jsx`.

## Pendientes antes de publicar

- Redes sociales: completa las URLs en `src/config.js`.
- Testimonios: son paráfrasis del juicio de expertos y del focus group, atribuidas por rol.
  Cámbialas por testimonios reales de clientes cuando los tengas.
- Costos: la landing no menciona precios a propósito. Se pueden agregar como una sección nueva más adelante.
