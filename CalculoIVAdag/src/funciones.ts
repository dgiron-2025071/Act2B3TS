export function obtenerNombre(nombre: string): string {
    return nombre;
}

export function Iva(montoBase: number, porcentaje: number = 0.12): number {
    let resultadoIva = montoBase * porcentaje;
    return resultadoIva;
}

export function Total(montoBase: number, resultadoIva: number): number {
    let resultadoTotal = montoBase + resultadoIva;
    return resultadoTotal;
}