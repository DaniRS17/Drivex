# DriveX · Rent a Car

Web de alquiler de autos para Lima, Perú. Usa Next.js con App Router, TypeScript, React y Tailwind CSS. El catálogo funciona sin cuentas externas y permite cotizar en soles. Los datos comerciales son ilustrativos.

## Subir a GitHub y desplegar en Vercel

1. Extrae el ZIP en una carpeta vacía. Abre la carpeta donde aparecen `package.json`, `src` y `public`.
2. Crea un repositorio vacío en [GitHub](https://github.com/new). Usa **uploading an existing file** y arrastra el contenido extraído, conservando la estructura. Comprueba que `package.json` esté directamente en la raíz. Confirma con **Commit changes**. Si prefieres Git usa los comandos de abajo.
3. En [Vercel](https://vercel.com/new), importa el repositorio. Elige **Next.js**, directorio raíz `./`, Node.js 22.x o 24.x y los ajustes de compilación predeterminados. El script de producción usa Webpack.
4. En **Environment Variables** añade `NEXT_PUBLIC_WHATSAPP` con el número comercial, solo dígitos y prefijo internacional. Para Perú escribe 51 seguido de nueve dígitos. Es un dato público. No pongas tokens ni contraseñas. Si lo omites, WhatsApp abrirá el selector de contactos. Vuelve a desplegar después de cambiarlo.
5. Pulsa **Deploy**. Verifica desde un celular que la consulta apunta al número correcto antes de compartir el sitio.

### Alternativa con Git

Ejecuta estos comandos desde la raíz del proyecto después de crear el repositorio vacío. Sustituye TU_USUARIO y el nombre del repositorio según corresponda.

```sh
git init
git add .
git commit -m "DriveX Luxury Gold"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/drivex.git
git push -u origin main
```

## Desarrollo local

Usa Node.js 22.18 o posterior y npm. Si quieres configurar WhatsApp localmente, copia `.env.example` como `.env.local` y completa el valor.

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para probar la compilación final detén el servidor de desarrollo y ejecuta lo siguiente.

```sh
npm test
npm run build
npm run typecheck
npm start
```

## Arquitectura

| Archivo | Qué modificar |
| --- | --- |
| src/app/layout.tsx | Idioma, título, descripción y tipografías locales |
| src/app/page.tsx | Orden de secciones, proceso, preguntas, promociones por consulta y pie |
| src/app/globals.css | Paleta, composición, animaciones y cortes para móvil |
| src/app/icon.svg | Icono de pestaña |
| src/components/Hero.tsx | Navegación, portada, carrusel de tres vehículos y animaciones |
| src/components/Catalog.tsx | Formulario, filtros, orden y tarjetas |
| src/data/catalog.ts | Vehículos, precios diarios, lugares, categorías y preguntas |
| src/lib/quote.ts | Fechas de Lima, días, moneda y enlace de WhatsApp |
| public/autos | Fotos locales. El nombre de cada JPG coincide con el id numérico del auto |
| tests/quote.mjs | Pruebas de fechas, precio y codificación de mensajes |

El servidor genera la página inicial al compilar. React gestiona las interacciones en el navegador. La tarifa se calcula por diferencia entre fechas, con devolución a la misma hora y un mínimo de un día. La búsqueda filtra categorías. Las fechas sirven para calcular el importe. No hay consulta de stock, bloqueo de vehículos, base de datos, pagos, registro de clientes ni panel administrativo. Enviar el mensaje requiere la intervención del visitante.

## Diseño Luxury Gold

Negro #080808, champán #C9A96E, bronce #987545, gris cálido #AAA59D y marfil #F8F6F0. Manrope para titulares, Inter para texto y Space Grotesk para el logotipo y las cifras. Fontsource sirve las fuentes desde el proyecto. Los iconos son de Lucide.

GSAP y ScrollTrigger animan la entrada de titulares, la profundidad de la portada y la aparición de secciones. Motion controla las transiciones de fotos y tarjetas. Lenis suaviza el desplazamiento. CSS aporta zoom de cámara, microinteracciones y apertura de la cotización. Se respeta la preferencia de movimiento reducido. Las fotos son bidimensionales.

## Antes del lanzamiento comercial

- Sustituye la flota, lugares, condiciones y precios de muestra. Conserva al menos tres modelos para el carrusel actual. Reemplaza las fotos con imágenes propias de tus unidades. Los fondos de experiencia y contacto usan 2.jpg y 9.jpg.
- Revisa la marca y el dominio. Completa los datos de la empresa, condiciones de alquiler, privacidad y canales de atención que correspondan a tu operación.
- Comprueba el contacto de WhatsApp, el cálculo por día y la información de garantía, kilometraje y seguro. Después de validar los datos, actualiza la nota de ejemplo de Catalog.tsx.
- No se incluyen testimonios inventados ni descuentos ficticios. El enlace de promociones prepara una consulta.

## Créditos de las fotos de demostración

Imágenes de Unsplash. [Licencia](https://unsplash.com/license). Referencias originales por archivo.

- [2.jpg](https://images.unsplash.com/photo-1533473359331-0135ef1b58bf)
- [8.jpg](https://images.unsplash.com/photo-1503376780353-7e6692767b70)
- [9.jpg](https://images.unsplash.com/photo-1552519507-da3b142c6e3d)
- [12.jpg](https://images.unsplash.com/photo-1617788138017-80ad40651399)
- [14.jpg](https://images.unsplash.com/photo-1559416523-140ddc3d238c)

## Actualización de reservas

- El catálogo incluye 114 modelos referenciales. El orden recomendado sigue la lista en `src/data/catalog.ts`. También se puede ordenar por tarifa y capacidad.
- `src/components/Calendar.tsx` permite seleccionar el intervalo. Al cambiar el día de recojo elige también la devolución. La fecha mínima es la de Lima.
- `src/components/Reservation.tsx` muestra la ficha y los tres pasos de la solicitud. Se puede volver y modificar la información. El delivery se cotiza aparte. El resumen solo incluye la tarifa del vehículo.
- Los datos personales del formulario se mantienen en memoria. El usuario debe copiar la solicitud y pegarla en el chat de la agencia. No se envían automáticamente. El portapapeles conserva la copia hasta que se reemplace. No hay bloqueo de stock ni registro de reservas en servidor.

### Fotos de demostración adicionales

- [3.jpg](https://images.unsplash.com/photo-1519641471654-76ce0107ad1b)
- [7.jpg](https://images.unsplash.com/photo-1494976388531-d1058494cdd8)
- [10.jpg](https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6)
- [13.jpg](https://images.unsplash.com/photo-1502877338535-766e1452684a)
- [15.jpg](https://images.unsplash.com/photo-1511919884226-fd3cad34687c)

## Flota y cobertura · 18 de diciembre de 2026

Las tarifas en PEN son referencias estáticas para cotización, no contratos con las agencias citadas. En src/data/catalog.ts cada fila contiene marca, modelo, segmento, clave de tarifa y foto. Una tarifa de modelo lleva el enlace a la agencia, y puede corresponder a otra versión, promoción o plaza. Si no tiene precio específico, se identifica el vehículo usado para estimar la tarifa. Los deportivos sin comparable se cotizan por contacto. No incluye traslados entre ciudades. Confirma cobertura, kilometraje, seguro, versión, plazas y tarifas antes de aceptar solicitudes.

La hoja de miniaturas flota.webp está indexada por src/data/photos.json. Los créditos están en FOTOS.md. La hoja studio.webp usa los IDs de src/data/studio.json y tiene prioridad. Si falta la imagen se muestra el nombre. Los enlaces de tarifas se mantienen solo en los datos internos. Sustituye las imágenes de referencia por fotos propias de las unidades y revisa las autorizaciones de uso antes de la explotación comercial.

Los dos selectores de zona de Locations.tsx y Catalog.tsx comparten un único valor con Reservation.tsx. Lima (provincias) se distingue de los 43 distritos de la capital. Callao y el aeropuerto tienen entradas propias. Estas opciones solicitan coordinación y no implican sedes en los destinos.

## Paso 4 · Tarjeta

La configuración por defecto es una simulación local. Las tarjetas son ejemplos fijos de [Mercado Pago Perú](https://www.mercadopago.com.pe/developers/es/docs/your-integrations/test/cards). El botón simula el resultado sin enviar la solicitud ni capturar números de tarjeta. WhatsApp sigue disponible en el paso 3. Los modelos sin tarifa solo se cotizan.

Para probar el [Card Payment Brick](https://www.mercadopago.com.pe/developers/es/docs/checkout-bricks/card-payment-brick/default-rendering) en Preview, configura MP_MODE=test, MP_PUBLIC_KEY y MP_ACCESS_TOKEN de prueba (TEST-) en Vercel y vuelve a desplegar. El Access Token es secreto, solo para el servidor. Comprueba aprobación, rechazo, estado pendiente y que la operación aparezca en la cuenta del comercio peruano en PEN.

MP_MODE=live habilita cobros con credenciales de producción. Antes de activarlo, confirma tarifas, disponibilidad y política de cancelación. El importe corresponde al alquiler completo sin delivery. La operación lleva la solicitud y dirección de facturación en metadata de Mercado Pago. No hay bloqueo de inventario, emisión de comprobantes ni conciliación automática por webhook. Los pagos pendientes requieren verificación manual por external_reference antes de repetir el cobro. La clave de idempotencia identifica un intento, no une solicitudes independientes. Un pago aprobado no confirma la disponibilidad.
