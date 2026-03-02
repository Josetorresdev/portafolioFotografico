# Documento de Requisitos
## Proyecto: Portafolio Fotográfico Personal

### 1. Introducción
Este documento define los requisitos funcionales y no funcionales para el desarrollo de un sitio web tipo portafolio fotográfico, construido utilizando **Antigravity (Google)**. El objetivo principal es presentar el trabajo fotográfico del autor de forma profesional, emocional y clara, facilitando el contacto con potenciales clientes.

### 2. Objetivo del sistema
Crear una página web simple, visual y efectiva orientada principalmente a la **captación de clientes (70%)** y secundariamente al fortalecimiento de la **marca personal (30%)** del fotógrafo. El sitio debe transmitir confianza, cercanía y emoción, facilitando el contacto directo con potenciales clientes, incluidos turistas.

### 3. Alcance

El sistema incluirá:
- Página web pública.
- Secciones informativas y visuales.
- Galerías fotográficas optimizadas para web.

El sistema **no incluirá**:
- Sistema de pagos.
- Login de usuarios.
- Blog o CMS avanzado.

### 4. Usuarios del sistema
- **Visitante / Cliente potencial**: Personas interesadas en contratar servicios de fotografía familiar, maternidad o parejas.
- **Administrador (Fotógrafo)**: Encargado de subir contenido y mantener la página actualizada.

### 5. Estructura general del sitio
- Home
- Portafolio
- Sobre mí
- Cómo funciona una sesión
- Contacto

El sitio será **bilingüe (Español / Inglés)** y no incluirá sección de precios ni testimonios en su versión inicial.

### 6. Requisitos funcionales
RF-01. El sistema debe mostrar una imagen principal destacada (hero image) en la página de inicio.
RF-02. El sistema debe mostrar un mensaje introductorio breve que describa el estilo y enfoque del fotógrafo.
RF-03. El sistema debe permitir la visualización de galerías fotográficas organizadas por categoría (familia, maternidad, parejas).
RF-04. Cada galería debe permitir la visualización de imágenes en alta calidad optimizadas para web.
RF-05. El sistema debe incluir una sección "Sobre mí" con información del fotógrafo y una imagen personal.
RF-06. El sistema debe incluir una sección "Cómo funciona una sesión" que describa el proceso de trabajo de forma clara.
RF-07. El sistema debe permitir al usuario contactar al fotógrafo mediante un botón de WhatsApp.
RF-08. El sistema debe permitir al usuario acceder al perfil de Instagram del fotógrafo.
RF-09. El sistema debe estar disponible en idioma español e inglés.
RF-10. El sistema no debe mostrar precios ni rangos de precios de los servicios fotográficos.
RF-11. El sistema debe permitir la visualización correcta del contenido en dispositivos móviles.

### 7. Requisitos no funcionales
RNF-01. El sitio debe priorizar tiempos de carga rápidos, especialmente en dispositivos móviles.
RNF-02. Las imágenes deben estar optimizadas para web sin perder calidad visual.
RNF-03. El diseño del sitio debe ser minimalista y centrado en el contenido visual.
RNF-04. La navegación debe ser intuitiva para usuarios no técnicos.
RNF-05. El sitio debe ser responsive y compatible con los navegadores modernos.
RNF-06. El cambio de idioma debe ser claro y accesible desde cualquier sección del sitio.
RNF-07. El sistema debe consumir imágenes desde un servicio externo de almacenamiento y CDN.
RNF-08. El servicio externo de imágenes seleccionado será **Cloudinary**.

### 8. Suposiciones iniciales


- El sitio se desplegará utilizando la plataforma **Vercel**.
- Antigravity se utilizará como herramienta principal para la construcción visual del sitio.
- Las imágenes del portafolio **no se almacenarán directamente en el repositorio ni en Vercel**, sino en un servicio externo de almacenamiento optimizado para imágenes.
- El contenido visual será gestionado manualmente por el fotógrafo.

### 9. Decisiones definidas

- El objetivo del sitio es principalmente la captación de clientes (70%) y secundariamente la marca personal (30%).
- El contacto principal será vía WhatsApp, con enlace adicional a Instagram.
- El sitio será bilingüe (Español / Inglés) para atender clientes locales y turistas.
- No se mostrarán precios ni rangos de precios; todo contacto se gestionará de forma directa.
- No se incluirá sección de testimonios en la versión inicial.
- La ubicación del fotógrafo será implícita o mostrada de forma muy discreta.

### 10. Lineamientos de diseño y estilo
- Diseño minimalista, limpio y elegante.
- Priorizar siempre la imagen sobre el texto.
- Uso de espacios en blanco para dar respiro visual.
- Tipografías simples y legibles.
- Paleta de colores neutra y cálida.
- No utilizar sliders o carruseles pesados.
- Evitar saturar el sitio con demasiadas secciones o elementos.
- Navegación clara y sin distracciones.
- El tono del contenido debe ser cercano, humano y emocional.

---
Documento en construcción. Este contenido será refinado progresivamente.

