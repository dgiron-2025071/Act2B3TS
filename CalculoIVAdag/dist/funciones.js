export function obtenerNombre(nombre) {
    return nombre;
}
export function Iva(montoBase, porcentaje = 0.12) {
    let resultadoIva = montoBase * porcentaje;
    return resultadoIva;
}
export function Total(montoBase, resultadoIva) {
    let resultadoTotal = montoBase + resultadoIva;
    return resultadoTotal;
}
