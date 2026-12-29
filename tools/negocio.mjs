// Simulación de ingresos del primer año. Cambia los supuestos aquí y corre: node tools/negocio.mjs → docs/SIMULACION.md
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), TRM = 4000; // pesos por dólar: supuesto, actualízalo
export const E = {
  Bajo: { movil: 5000, web: 8000, niveles: 9, ecpm: 1.2, todo: .003, cosm: .002, pc: 150, precio: 4.99, dona: .0003, montoD: 3, fijo: 600 },
  Medio: { movil: 60000, web: 60000, niveles: 14, ecpm: 2.5, todo: .008, cosm: .006, pc: 1500, precio: 4.99, dona: .0006, montoD: 4, fijo: 2500 },
  Alto: { movil: 600000, web: 400000, niveles: 20, ecpm: 4, todo: .014, cosm: .012, pc: 15000, precio: 4.99, dona: .001, montoD: 5, fijo: 20000 }
};
const TIENDA_MOVIL = .85, TIENDA_PC = .70, NETO_PC = .75, COSM = .8; // comisión del 15 % y 30 %; en PC, 25 % menos por devoluciones, descuentos e impuestos
export const cuenta = e => { const anM = e.movil * e.niveles * e.ecpm / 1000, anW = e.web * e.niveles * .6 * e.ecpm * .6 / 1000, todo = e.movil * e.todo * 5 * TIENDA_MOVIL, co = e.movil * e.cosm * COSM * TIENDA_MOVIL, pc = e.pc * e.precio * NETO_PC * TIENDA_PC, d = (e.web + e.movil) * e.dona * e.montoD * .92; const t = anM + anW + todo + co + pc + d; return { 'Anuncios en móvil': anM, 'Anuncios en la web': anW, 'Desbloquear todo (US$ 5)': todo, 'Cosméticos sueltos': co, 'Venta en PC (US$ 4,99)': pc, Donaciones: d, 'Ingreso total': t, 'Costos del año': -e.fijo, 'Queda antes de impuestos': t - e.fijo }; };
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const f = n => (n < 0 ? '−' : '') + '$ ' + Math.abs(Math.round(n)).toLocaleString('es-CO'), k = Object.keys(E), c = k.map(x => cuenta(E[x]));
  let a = 7; const u = () => (a = (a * 48271) % 2147483647) / 2147483647, n = () => Math.sqrt(-2 * Math.log(u())) * Math.cos(6.28318 * u()), ln = (m, s) => m * Math.exp(s * n()), r = []; const M = E.Medio;
  for (let i = 0; i < 20000; i++) r.push(cuenta({ movil: ln(9000, 1.6), web: ln(9000, 1.5), niveles: Math.min(100, ln(12, .4)), ecpm: ln(2, .5), todo: ln(.005, .6), cosm: ln(.004, .7), pc: ln(250, 1.6), precio: M.precio, dona: ln(.0005, .6), montoD: 4, fijo: 1500 })['Queda antes de impuestos']); r.sort((x, y) => x - y); const q = p => f(r[Math.floor(r.length * p)]), pos = Math.round(r.filter(x => x > 0).length / r.length * 100);
  const uno = M.niveles * M.ecpm / 1000, t = `# Simulación de ganancias, primer año

> La calcula \`node tools/negocio.mjs\`. **Son supuestos, no pronósticos.** Cambia los números de ese archivo cuando haya datos reales.
> Montos en dólares. Para pesos se usó una tasa supuesta de $ ${TRM.toLocaleString('es-CO')} por dólar: actualízala.

## Tres escenarios
| | ${k.join(' | ')} |
|---|${k.map(() => '---:|').join('')}
${Object.keys(c[0]).map(x => `| ${/total|Queda/.test(x) ? '**' + x + '**' : x} | ${c.map(y => /total|Queda/.test(x) ? '**' + f(y[x]) + '**' : f(y[x])).join(' | ')} |`).join('\n')}
| En pesos colombianos | ${c.map(y => (y['Queda antes de impuestos'] * TRM / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 1 }).replace('-', '−') + ' millones').join(' | ')} |

## Los supuestos
| | ${k.join(' | ')} |
|---|${k.map(() => '---:|').join('')}
${[['Instalaciones en el celular', 'movil'], ['Jugadores en la web', 'web'], ['Niveles nuevos por jugador (un anuncio cada uno)', 'niveles'], ['Pago por mil anuncios (US$)', 'ecpm'], ['Compran «todo»', 'todo', 1], ['Compran un cosmético', 'cosm', 1], ['Copias en PC', 'pc'], ['Donan', 'dona', 1], ['Costos del año (US$)', 'fijo']].map(([n, z, p]) => `| ${n} | ${k.map(x => p ? (E[x][z] * 100).toLocaleString('es-CO') + ' %' : E[x][z].toLocaleString('es-CO')).join(' | ')} |`).join('\n')}

Comisiones usadas: 15 % en móvil y 30 % en PC. En PC se descuenta otro 25 % por devoluciones, rebajas e impuestos de venta. La web rinde menos por anuncio (60 %) y sus jugadores pasan menos niveles (60 %).

## Veinte mil años simulados
Al variar todo a la vez alrededor de un lanzamiento sin publicidad pagada:
- uno de cada diez años queda por debajo de **${q(.1)}**;
- el año del medio deja **${q(.5)}**;
- uno de cada diez pasa de **${q(.9)}**;
- **${pos} %** de los años cubre sus costos.

## Qué dicen los números
1. **Un jugador medio deja US$ ${uno.toFixed(3).replace('.', ',')} en anuncios.** Con un anuncio por nivel, el tope es de cien por persona. Es un trato honesto y paga poco: no alcanza para comprar publicidad que cueste más que eso por instalación.
2. **Una compra de US$ 5 rinde mucho más que un anuncio.** Vale lo mismo que unos ${Math.round(5 * TIENDA_MOVIL / uno)} jugadores con anuncios.
3. **La copia de PC es la que más rinde por persona**, y por eso conviene llegar a Steam con lista de deseos.
4. **El idioma y el país cambian todo:** mil anuncios pagan varias veces más en Estados Unidos que en América Latina.
5. Nada de esto justifica un crédito ni dejar un trabajo. Justifica publicar, medir ocho semanas y decidir.
`; fs.writeFileSync(R + '/docs/SIMULACION.md', t); console.log(t.slice(0, 2600));
}
