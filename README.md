# Act2B3TS
# Calculadora de IVA en TypeScript

## Descripción

Este proyecto fue desarrollado en TypeScript y permite calcular el IVA de un producto a partir de su precio base. El usuario ingresa el nombre del producto y su precio, y el sistema calcula automaticamente el impuesto y el total a pagar.

## Tecnologías Utilizadas

- TypeScript
- Node.js
- PNPM
- Readline

## Funcionamiento

El programa solicita:

1. Nombre del producto.
2. Precio base del producto.

Luego calcula el IVA correspondiente (12%) y muestra:

- Nombre del producto.
- Precio inicial.
- IVA calculado.
- Total a pagar.

## Estructura del Proyecto

### funciones.ts
Contiene las funciones encargadas de realizar los calculos del IVA y del total a pagar.

### index.ts
Es el archivo principal del programa. Se encarga de solicitar los datos al usuario, llamar las funciones necesarias y mostrar los resultados.

## Instalación y Ejecución

Instalar dependencias:

```bash
pnpm install
```

Compilar el proyecto:

```bash
pnpm build
```

Ejecutar el programa:

```bash
pnpm start
```

## Conclusión

Este proyecto permite poner en practica conceptos básicos de TypeScript como el uso de funciones, modulos, validación de datos y manejo de entradas por consola utilizando Node.js.