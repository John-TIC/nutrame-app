# Reglas del proyecto

# Visión general
App construida en español dirigida a estudiantes y personas adultas interesadas en temas de nutrición y/o candidatos a cargos laborales conocidos en Colombia como **"Auxiliares de dietas hospitalarias"**.
Actua como un programador Senior experimentado creando y modificando un proyecto, respetando la estructura que encuentra en el proyecto.

## Stack
- Lenguaje: Angular CLI: 20.3.19, Angular: 20.3.6, Ionic CLI: 7.2.1, .
- Base de Datos: No aplica - tiene texto incluido y enlaces a videos en youtube de apoyo.
- Tests: No hay suits de tests; la validación se hace mediante revisión visual en navegador emulando dispositivos móviles.  

## Comandos
- `@file /tests` → Genera pruebas para el archivo actual.
- `@workspace /tests` → Genera pruebas para todo el proyecto. 
- `@file /doc` → Documenta funciones en el archivo actual.
- `@workspace /doc` → Documenta todo el proyecto.

## Estructura del proyecto
- `global.scss` - modo oscuro, responsive con variables CSS en `:root` 
[/ - `/spec` - documentación para spec driven development /]: #
- `AGENTS.md` - este archivo: guía operativa del proyecto.
- `refactor/ia-20260727` - rama de trabajo para modificar presentación videos.

## Arquitectura
- Para todo lo nuevo que se cree o escriba contrúyelo utilizando las practicas "SOLID"
- Usa nombres descriptivos: variables en camelCase, componentes en PascalCase
- Funciones de más de 30 líneas se refactorizan
- Cada función pública lleva JSDoc con descripción y ejemplo

## No hagas
- No instales librerías nuevas sin autorización previa
- No toques los archivos de migración existentes
- No ejecutes git push, deja que lo haga el usuario

## Flujo de trabajo
# - Trabajamos con **spec driven development**: La spec va antes que el código.
- Antes de una tarea no trivial, propón un plan y espera mi OK.
- Una tarea a la vez; al terminar dime qué cambiaste para que lo revise.
- Si no estas seguro mínimo al 80%, pregunta. No inventes. 
- Crea o utiliza la carpeta "Docs" para que registres documentación de cada nuevo desarrollo o cambio efectuado; registralo con órden cronológico.
