# TeamCardApp

Mini app de tarjetas de presentación básicas creada con Angular.

## Descripción

TeamCardApp es una aplicación pequeña que permite mostrar tarjetas de presentación básicas (nombre, puesto, contacto y enlaces sociales) usando componentes reutilizables. Está pensada como ejemplo o prototipo para aprender a crear componentes visuales y manejar datos simples en Angular.

## Características

- Visualización de tarjetas de presentación con diseño responsivo.
- Componente reutilizable para cada tarjeta.
- Estructura sencilla para integrar datos locales o servicios.

## Tecnologías

- Angular
- TypeScript
- HTML / CSS

## Instalación y desarrollo

1. Instala dependencias:

```bash
npm install
```

2. Ejecuta el servidor de desarrollo:

```bash
ng serve
```

3. Abre `http://localhost:4200/` en tu navegador.

## Construir para producción

```bash
ng build --prod
```

Los artefactos de compilación se colocarán en la carpeta `dist/`.

## Tests

Ejecuta los tests unitarios con:

```bash
ng test
```

## Estructura relevante

- `src/app/components/` — componentes reutilizables (por ejemplo, el componente de tarjeta).
- `src/app/pages/` — páginas de la aplicación (por ejemplo, la página principal donde se listan las tarjetas).


