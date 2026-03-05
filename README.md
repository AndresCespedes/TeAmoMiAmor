# Te Amo Amor 💕 - Un Año Juntos

Una landing page romántica creada con Next.js para celebrar el primer aniversario de pareja.

## ✨ Características

- **Diseño romántico** con colores suaves y tipografías elegantes
- **Animaciones fluidas** con Framer Motion
- **Galería de fotos** con arrastrar y soltar para subir fotos
- **Múltiples secciones**: Nuestra Historia, Por Qué Te Amo, Carta de Amor, Tiempo Juntos
- **Responsive** - se ve perfecto en móvil y desktop
- **Listo para Vercel** - despliegue en un clic

## 🚀 Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📸 Carrusel de fotos

Las fotos se muestran en un carrusel elegante. Para añadirlas:

1. **Coloca tus fotos** en la carpeta `public/photos/`
2. **Edita** el archivo `src/components/PhotoGallery.tsx`
3. **Añade los nombres** al array `PHOTOS_FROM_FOLDER`:

```typescript
const PHOTOS_FROM_FOLDER: string[] = [
  "foto1.jpg",
  "foto2.jpg",
  "nuestro-primer-dia.jpg",
];
```

El carrusel tiene:
- **Auto-play** cada 4 segundos (se pausa al pasar el mouse)
- **Flechas** para navegar manualmente
- **Puntos indicadores** para saltar a cualquier foto
- **Clic en la foto** para verla en pantalla completa

## 🌐 Desplegar en Vercel

1. Crea una cuenta en [vercel.com](https://vercel.com)
2. Conecta tu repositorio de GitHub (o sube el proyecto)
3. Vercel detectará automáticamente Next.js
4. ¡Listo! Tu página estará online en segundos

O con la línea de comandos:

```bash
npm i -g vercel
vercel
```

## 💝 Personalizar

- **Mensajes**: Edita los textos en cada componente en `src/components/`
- **Carta de amor**: Modifica `LoveLetter.tsx` con tu mensaje personal
- **Razones**: Añade o cambia las razones en `ReasonsILoveYou.tsx`

¡Feliz aniversario! 💖
