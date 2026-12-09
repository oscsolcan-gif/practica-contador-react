# primera-app · Práctica Contador (Módulo 4: React)

Proyecto creado con Vite (plantilla React con React Compiler, ESLint y DevTools). El componente de la práctica es `src/components/Contador.jsx`; `src/App.jsx` lo usa tres veces.

## Cómo arrancarlo

```
pnpm install
pnpm dev
```

## El componente `Contador`

Tiene un título, el valor actual y cuatro botones: **Decrementar**, **Incrementar**, **Reset** y **Saludar**.

**Saludar no cambia nada en pantalla**: escribe en la **consola del navegador** (F12, pestaña Consola) el mensaje `El valor actual del contador es: X`, donde X es el valor de ese contador en ese momento (punto 4 de la tarea del temario, `handleSaludo`). Cada contador saluda con su propio valor.

### Props

| Prop | Qué hace | Por defecto |
|---|---|---|
| `valor` | Valor con el que arranca el contador y al que vuelve **Reset** | `5` |
| `minimo` | El contador no baja de este valor | sin límite |
| `maximo` | El contador no pasa de este valor | sin límite |
| `paso` | Cuánto suman y restan los botones | `1` |

### Qué pasa en cada caso

- **Versión 1** (solo `valor`, o ninguna prop): Incrementar suma 1, Decrementar resta 1 y Reset vuelve al valor inicial.
- **Versión 2** (con `minimo`, `maximo` y/o `paso`): los botones suman y restan `paso`, y el valor nunca sale de `[minimo, maximo]`. Si un paso se pasaría del límite, el valor queda en el límite.
- En el tope, el botón que ya no puede avanzar se deshabilita (Incrementar en el máximo, Decrementar en el mínimo). Sin `minimo` ni `maximo` no se deshabilita ninguno.
- Si `valor` queda fuera de los límites, el contador arranca en el límite más cercano y Reset vuelve a ese valor.

### Ejemplos (los de `src/App.jsx`)

```jsx
<Contador valor={10} />                                    // arranca en 10
<Contador />                                               // arranca en 5
<Contador valor={10} minimo={0} maximo={20} paso={5} />    // de 5 en 5, entre 0 y 20
```

## Cómo se ha comprobado

- `pnpm lint` (ESLint del proyecto) sin avisos.
- Una batería de pruebas automáticas con jsdom que monta estos mismos ficheros y simula los clics. Comprueba las dos versiones, los límites, el paso, el Reset, los botones deshabilitados y el mensaje de Saludar. Esa batería no forma parte del proyecto.
