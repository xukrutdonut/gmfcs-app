# Aplicación GMFCS-ER

Aplicación web para la evaluación del Sistema de Clasificación de la Función Motora Gruesa (GMFCS-ER - Expanded & Revised).

## Características

- ✅ Formularios por grupos de edad (0-2, 2-4, 4-6, 6-12, 12-18 años)
- ✅ Cálculo automático del nivel GMFCS (I-V)
- ✅ Interfaz en español
- ✅ Dockerizada para fácil deployment
- ✅ Responsiva para móviles y tablets

## Uso

### Con Docker

```bash
# Construir y ejecutar
docker-compose up --build

# Solo ejecutar (si ya está construida)
docker-compose up
```

### Sin Docker

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start
```

La aplicación estará disponible en: http://localhost:3000

## Estructura del Proyecto

```
gmfcs-app/
├── src/
│   └── server.js          # Servidor Express
├── views/
│   └── index.ejs          # Plantilla HTML
├── public/
│   ├── style.css          # Estilos CSS
│   └── script.js          # JavaScript del frontend
├── Dockerfile             # Configuración Docker
├── docker-compose.yml     # Configuración Docker Compose
└── package.json           # Dependencias Node.js
```

## Funcionamiento

1. **Selección de Edad**: El usuario selecciona el grupo de edad apropiado
2. **Cuestionario**: Se presenta un formulario con preguntas específicas para la edad
3. **Evaluación**: El sistema calcula el nivel GMFCS basado en las respuestas
4. **Resultado**: Se muestra el nivel (I-V) con la descripción correspondiente

## Niveles GMFCS

- **Nivel I**: Camina sin limitaciones
- **Nivel II**: Camina con limitaciones
- **Nivel III**: Camina usando dispositivo de ayuda para la movilidad
- **Nivel IV**: Automovilidad con limitaciones; puede usar movilidad asistida
- **Nivel V**: Transportado en silla de ruedas manual

## Tecnologías

- **Backend**: Node.js + Express
- **Frontend**: HTML5 + CSS3 + JavaScript
- **Template Engine**: EJS
- **Containerización**: Docker + Docker Compose

## Licencia

Basado en GMFCS-ER © CanChild Centre for Childhood Disability Research, McMaster University