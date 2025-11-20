# Math Utils

Una librería simple de utilidades matemáticas para operaciones básicas: suma, resta, multiplicación y división.

## 📦 Instalación

```bash
npm install @mosquetero/math-utils
```

O si prefieres clonar el repositorio:

```bash
git clone <repository-url>
cd librarys
```

## 🚀 Uso

### Importación individual

```javascript
import { add, subtract, multiply, divide } from '@mosquetero/math-utils';

// Suma
const resultado = add(5, 3);
console.log(resultado); // 8

// Resta
const diferencia = subtract(10, 4);
console.log(diferencia); // 6

// Multiplicación
const producto = multiply(3, 4);
console.log(producto); // 12

// División
const cociente = divide(20, 4);
console.log(cociente); // 5
```

### Importación por defecto

```javascript
import mathUtils from '@mosquetero/math-utils';

console.log(mathUtils.add(2, 3));      // 5
console.log(mathUtils.subtract(10, 3)); // 7
console.log(mathUtils.multiply(4, 5));  // 20
console.log(mathUtils.divide(15, 3));   // 5
```

## 📚 API

### `add(a, b)`

Suma dos números.

**Parámetros:**
- `a` (number): Primer número
- `b` (number): Segundo número

**Retorna:** (number) La suma de `a` y `b`

**Ejemplo:**
```javascript
add(2, 3); // 5
```

### `subtract(a, b)`

Resta el segundo número del primero.

**Parámetros:**
- `a` (number): Primer número (minuendo)
- `b` (number): Segundo número (sustraendo)

**Retorna:** (number) La diferencia de `a` y `b`

**Ejemplo:**
```javascript
subtract(5, 3); // 2
```

### `multiply(a, b)`

Multiplica dos números.

**Parámetros:**
- `a` (number): Primer número
- `b` (number): Segundo número

**Retorna:** (number) El producto de `a` y `b`

**Ejemplo:**
```javascript
multiply(4, 3); // 12
```

### `divide(a, b)`

Divide el primer número por el segundo.

**Parámetros:**
- `a` (number): Primer número (dividendo)
- `b` (number): Segundo número (divisor)

**Retorna:** (number) El cociente de `a` y `b`

**Lanza:** (Error) Si el divisor es cero

**Ejemplo:**
```javascript
divide(10, 2); // 5

// División por cero
divide(10, 0); // Error: Division by zero is not allowed
```

## 🧪 Tests

Para ejecutar los tests de la librería:

```bash
npm test
```

O directamente con Node.js:

```bash
node src/index.test.js
```

Los tests cubren todas las funciones matemáticas incluyendo casos edge como:
- Números positivos y negativos
- Números decimales
- División por cero (validación de error)
- Exportación individual y por defecto

## 🛠️ Desarrollo

Esta librería utiliza módulos ES6 (`type: "module"`), por lo que es compatible con Node.js 14+ y navegadores modernos que soporten ES modules.

## 📝 Licencia

MIT

## 👤 Autor

Fredy Herrera

## 🔑 Palabras Clave

math, addition, subtraction, multiplication, division, utility

