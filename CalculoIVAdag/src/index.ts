import { obtenerNombre} from './funciones.js';
import { Iva } from './funciones.js';
import { Total } from './funciones.js'
import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Escribe el nombre del producto: ", (Nombre) => {
    
    let productoTexto = obtenerNombre(Nombre);

    rl.question("Escribe el precio base de " + productoTexto + ": ", (Precio) => {
        
        let precioBase = Number(Precio);

        if (isNaN(precioBase) || precioBase <= 0) {
            console.log("Precio no válido.");
            rl.close();
            return;
        }

        let impuestoIva = Iva(precioBase);
        let precioFinal = Total(precioBase, impuestoIva);

        console.log("Producto comprado: " + productoTexto);
        console.log("Precio Inicial: " + precioBase);
        console.log("IVA por pagar: " + impuestoIva.toFixed(2));
        console.log("Total a Pagar: " + precioFinal.toFixed(2));


        rl.close();
    });
});