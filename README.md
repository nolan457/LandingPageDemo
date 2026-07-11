# Biker Brothers - Landing Page

Una landing page moderna y responsiva para la comunidad de motociclistas **Biker Brothers**. Esta plataforma permite a los miembros acceder a servicios de guía de viajes, taller mecánico y equipamiento para motociclistas.

Pagina: https://nolan457.github.io/LandingPageDemo/

---

## 🚀 Características

- ✅ **Diseño Responsivo**: Compatible con dispositivos móviles, tablets y escritorio
- 🎨 **Interfaz Moderna**: Estilos elegantes con Tailwind CSS
- 📱 **Header Sticky**: Navegación siempre visible al desplazarse
- 🛣️ **Secciones Principales**:
  - Inicio con hero image
  - Acerca de la comunidad
  - Servicios dinámicos (Guía de Viaje, Taller, Equipamiento)
  - Contacto
- ⚡ **Carga Rápida**: Optimizada con CSS compilado

---

## 📋 Requisitos Previos

- [Node.js](https://nodejs.org/) (versión 16 o superior)
- npm (incluido con Node.js)

---

## 📦 Instalación

1. **Clonar o descargar el repositorio**:
   ```bash
   git clone <URL-del-repositorio>
   cd LandingPageDemo
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Compilar estilos Tailwind** (primero):
   ```bash
   npm run build
   ```

---

## 🔧 Uso

### Modo Desarrollo
Para trabajar en desarrollo con compilación automática:
```bash
npm run dev
```
Esto vigila los cambios en `src/css/style.css` y recompila automáticamente a `dist/style.css`.

### Compilación de Producción
Para generar los estilos finales:
```bash
npm run build
```

### Abrir la Landing Page
1. Navega a la carpeta del proyecto
2. Abre `src/index.html` en tu navegador web
3. ¡Disfruta! 🏍️

---

## 📁 Estructura del Proyecto

```
LandingPageDemo/
├── src/
│   ├── index.html              # Página principal HTML
│   ├── css/
│   │   └── style.css           # Estilos personalizados
│   ├── js/
│   │   └── ServiceData.js      # Datos dinámicos de servicios
│   └── img/                    # Imágenes del proyecto
├── dist/
│   └── style.css               # Estilos compilados (generado)
├── package.json                # Configuración del proyecto
├── tailwind.config.js          # Configuración de Tailwind
├── LICENSE                     # Licencia del proyecto
└── README.md                   # Este archivo
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Descripción |
|-----------|-----------|
| **HTML5** | Estructura semántica y accesible |
| **Tailwind CSS** | Framework de CSS utilitario |
| **JavaScript (ES Modules)** | Lógica interactiva del sitio |
| **npm** | Gestor de dependencias |

---

## 🎯 Funcionalidades Principales

### 1. Navegación
- Header sticky con navegación principal
- Enlaces a secciones: Inicio, Acerca de, Servicios, Contacto
- Efectos hover para mejor UX

### 2. Servicios Dinámicos
Los servicios se cargan dinámicamente desde `ServiceData.js`:
- **Guía de Viaje**: Destinos, rutas y restaurantes
- **Taller**: Repuestos y mantenimiento
- **Equipamiento**: Botas, guantes y cascos

### 3. Diseño Responsivo
- Menú adaptativo (oculto en móviles)
- Grid de servicios flexible
- Espaciado y tipografía escalables

---

## 🔄 Scripts Disponibles

- `npm run dev` - Inicia modo desarrollo con watch
- `npm run build` - Compila Tailwind CSS para producción
- `npm test` - Ejecuta pruebas (próximamente)

---

## 📝 Notas de Desarrollo

- **Tailwind CSS**: Se compila desde `src/css/style.css` hacia `dist/style.css`
- **Importar estilos**: En `index.html` se referencia `../dist/style.css`
- **JavaScript**: Utiliza módulos ES (type: "module" en package.json)
- **Imágenes**: Ubicadas en `src/img/`, referencias relativas en el código

---

## 🚀 Despliegue

Para desplegar esta landing page en producción:

1. Ejecuta `npm run build` para compilar los estilos
2. Copia los archivos a tu servidor web:
   - `src/index.html`
   - `src/js/` (carpeta completa)
   - `src/img/` (carpeta completa)
   - `dist/style.css`

3. Asegúrate de mantener la estructura de directorios relativa

---

## 📄 Licencia

Este proyecto está bajo la licencia **ISC**. Ver archivo `LICENSE` para más detalles.

---

## 👥 Contribuciones

Las contribuciones son bienvenidas. Para reportar bugs o sugerir mejoras, abre un issue en el repositorio.

---

## 📞 Contacto

Para más información sobre **Biker Brothers** o consultas sobre este proyecto, contacta a través de la sección de contacto en la landing page.

---

*Hecho con ❤️ para la comunidad de motociclistas* 🏍️
