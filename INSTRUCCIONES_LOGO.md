# Instrucciones para agregar el logo de Solvex Global

## 1. Ubicación del logo

Para agregar el logo de Solvex Global, sigue estos pasos:

### Opción A: Reemplazar el emoji de bandera en el Navbar
1. Abre el archivo: `components/Navbar.tsx`
2. Encuentra esta sección (línea ~30):
```tsx
<div className="h-10 w-10 rounded-full bg-solvex-cyan flex items-center justify-center">
  <span className="text-solvex-dark font-bold text-xl">🇵🇱</span>
</div>
```
3. Reemplázala con:
```tsx
<div className="h-10 w-10 rounded-full bg-solvex-cyan flex items-center justify-center overflow-hidden">
  <img 
    src="/logo-solvex.png" 
    alt="Solvex Global Logo" 
    className="h-full w-full object-cover"
  />
</div>
```

### Opción B: Reemplazar el emoji de bandera en el Footer
1. Abre el archivo: `components/Footer.tsx`
2. Encuentra esta sección (línea ~20):
```tsx
<div className="h-12 w-12 rounded-full bg-solvex-cyan flex items-center justify-center">
  <span className="text-solvex-dark font-bold text-2xl">🇵🇱</span>
</div>
```
3. Reemplázala con:
```tsx
<div className="h-12 w-12 rounded-full bg-solvex-cyan flex items-center justify-center overflow-hidden">
  <img 
    src="/logo-solvex.png" 
    alt="Solvex Global Logo" 
    className="h-full w-full object-cover"
  />
</div>
```

## 2. Agregar la imagen del logo

1. Coloca tu archivo de logo en la carpeta `public/` con el nombre `logo-solvex.png`
2. Formatos recomendados:
   - PNG con fondo transparente
   - Tamaño: 512x512 píxeles mínimo
   - Relación de aspecto: 1:1 (cuadrado)

## 3. Si prefieres usar un SVG

1. Coloca el archivo `logo-solvex.svg` en la carpeta `public/`
2. Modifica el código para usar:
```tsx
<div className="h-10 w-10 rounded-full bg-solvex-cyan flex items-center justify-center p-2">
  <img 
    src="/logo-solvex.svg" 
    alt="Solvex Global Logo" 
    className="h-full w-full"
  />
</div>
```

## 4. Si el logo tiene colores diferentes

Si el logo tiene colores que no combinan con el fondo cyan, puedes:

### Opción 1: Quitar el fondo cyan
```tsx
<div className="h-10 w-10 flex items-center justify-center">
  <img 
    src="/logo-solvex.png" 
    alt="Solvex Global Logo" 
    className="h-8 w-8"
  />
</div>
```

### Opción 2: Usar fondo blanco
```tsx
<div className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
  <img 
    src="/logo-solvex.png" 
    alt="Solvex Global Logo" 
    className="h-6 w-6"
  />
</div>
```

## 5. Para el Favicon (icono del navegador)

1. Reemplaza el archivo `app/favicon.ico` con tu logo en formato .ico
2. O modifica `app/layout.tsx` para usar:
```tsx
export const metadata: Metadata = {
  title: "Vamos a Polonia | Permiso de Trabajo + Legalización Inicial",
  description: "Paquete completo para trabajar y legalizarte en Polonia...",
  icons: {
    icon: "/logo-solvex.png", // o .ico
  },
};
```

## Resumen de cambios realizados en esta actualización:

1. ✅ **Contador animado**: Los números (98%, 500+, etc.) ahora inician en 0 y suben animadamente
2. ✅ **Animación de escritura**: Los beneficios en el Hero aparecen como si se estuvieran escribiendo
3. ✅ **Video de YouTube**: El fondo del Hero ahora muestra un video de Polonia (https://youtu.be/jJoEJo1R3uk)
4. ✅ **Formulario a WhatsApp**: Al enviar el formulario, redirige directamente al WhatsApp de Solvex Global (+1 (978) 387-8325)
5. ✅ **Número actualizado**: El número de WhatsApp en el Footer ha sido actualizado
6. 📋 **Instrucciones para logo**: Este archivo contiene todas las instrucciones para agregar el logo

## Para probar el formulario:

1. Completa los campos en el formulario
2. Haz clic en "Solicitar Evaluación Gratis"
3. Se abrirá WhatsApp con un mensaje predefinido que incluye:
   - Tu nombre
   - Tu número de WhatsApp
   - Tu profesión/oficio

¡La landing page está lista para producción!