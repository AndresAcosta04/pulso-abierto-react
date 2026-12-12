# Pulso Abierto

## Descripción

Pulso Abierto es una aplicación web desarrollada como proyecto
integrador de la materia Programación Web de TECLAB.

Permite consultar información sobre criptomonedas mediante
la API pública de CoinGecko.

El proyecto fue desarrollado utilizando React y TypeScript,
incorporando componentes reutilizables, navegación,
formularios, gestión de estado y pruebas automatizadas.

## Funcionalidades principales

- Consulta de precios de Bitcoin, Ethereum y Solana.
- Visualización de nombre, símbolo, imagen y precio.
- Búsqueda de criptomonedas mediante un formulario controlado.
- Ordenamiento de resultados.
- Navegación entre el listado y las páginas de detalle.
- Selección y eliminación de criptomonedas favoritas.
- Persistencia de favoritos después de recargar la aplicación.
- Validación de datos.
- Interfaz adaptable a dispositivos móviles y de escritorio.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- Zustand
- Zod
- Vitest
- Testing Library
- HTML y CSS
- Git y GitHub
- Vercel

## Requisitos previos

Para ejecutar el proyecto es necesario contar con:

- Node.js y npm.
- Un navegador web.
- Un editor de código, como Visual Studio Code.

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/AndresAcosta04/pulso-abierto-react.git
```

### 2. Acceder al proyecto

```bash
cd pulso-abierto-react
```

### 3. Instalar las dependencias

```bash
npm install
```

## Ejecución en desarrollo

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir la dirección local indicada por Vite.

Normalmente:

http://localhost:5173/

## Pruebas automatizadas

El proyecto utiliza Vitest y Testing Library.

Para ejecutar las pruebas:

```bash
npm run test
```

Durante la verificación de la API 4 se obtuvo:

- 2 archivos de pruebas aprobados.
- 4 pruebas automatizadas aprobadas.

## Análisis estático

El proyecto utiliza Oxlint para analizar el código.

Ejecutar:

```bash
npm run lint
```

Resultado obtenido:

- 0 errores.
- 2 advertencias.

Las advertencias no impidieron generar
la versión productiva.

## Build productivo

Para generar la versión de producción:

```bash
npm run build
```

Este comando ejecuta la compilación de TypeScript
y posteriormente genera el build mediante Vite.

El resultado se almacena en:

```text
dist/
```

La generación del build fue comprobada correctamente.

## Preview de producción

Para comprobar localmente la versión compilada:

```bash
npm run preview
```

Abrir la dirección indicada por Vite.

Normalmente:

http://localhost:4173/

## Gestión de favoritos

La aplicación utiliza Zustand para administrar
el estado compartido de los favoritos.

Los datos seleccionados se conservan mediante
almacenamiento local del navegador.

Esto permite mantener los favoritos después
de recargar la aplicación.

## Consumo de la API

Pulso Abierto utiliza la API pública de CoinGecko
para consultar información de criptomonedas.

Las solicitudes se encuentran organizadas mediante
funciones de servicio.

## Mejora de mantenibilidad

### Problema identificado

Durante la preparación de la versión productiva
se detectó un problema en la carga de la configuración
de PostCSS.

El error impedía completar correctamente
el proceso de compilación de Vite.

### Modificación realizada

Se incorporó en la raíz del proyecto el archivo:

```text
postcss.config.js
```

Con el siguiente contenido:

```javascript
export default {}
```

Esta modificación permitió resolver el error
de configuración sin alterar las funcionalidades
principales de la aplicación.

### Comprobación de regresiones

Después de realizar el cambio:

- Se ejecutó correctamente npm run build.
- Se ejecutaron las pruebas automatizadas.
- Las 4 pruebas finalizaron correctamente.
- Se ejecutó npm run lint sin errores.
- Se comprobó la versión productiva mediante preview.

La modificación no incorporó nuevas funcionalidades.

## Control de versiones

El proyecto utiliza Git para registrar
los cambios realizados durante el desarrollo.

La versión final se encuentra almacenada
en un repositorio público de GitHub.

El repositorio incluye el código fuente,
las configuraciones necesarias y la documentación.

La carpeta node_modules y los archivos generados
durante la compilación se excluyen mediante .gitignore.

## Repositorio de GitHub

https://github.com/AndresAcosta04/pulso-abierto-react

## Aplicación publicada

La aplicación se encuentra publicada en Vercel.

URL pública:

https://pulso-abierto-react-six.vercel.app/

## Despliegue en Vercel

La publicación se realizó utilizando
el repositorio de GitHub del proyecto.

Configuración:

- Framework: Vite.
- Rama principal: main.
- Directorio raíz: ./
- Comando de compilación: npm run build.
- Directorio de salida: dist.

El despliegue productivo finalizó correctamente.

## Verificación final

**Fecha de verificación:** 11/12/2026

### Pruebas ejecutadas

- npm run test: correcto.
- 2 archivos de pruebas aprobados.
- 4 pruebas automatizadas aprobadas.
- npm run lint: ejecutado.
- Resultado: 0 errores y 2 advertencias.

### Build productivo

- npm run build: correcto.
- Carpeta dist generada correctamente.

### Preview

- npm run preview: ejecutado.
- Aplicación comprobada localmente.

### Despliegue

- Repositorio publicado en GitHub.
- Versión productiva desplegada en Vercel.
- URL pública disponible.
- Aplicación cargada correctamente desde Vercel.
- Consulta de criptomonedas comprobada.

### Resultado final

Pulso Abierto cuenta con una versión productiva
publicada y accesible mediante una URL pública.

El proyecto dispone de documentación técnica
para su instalación, ejecución y mantenimiento.