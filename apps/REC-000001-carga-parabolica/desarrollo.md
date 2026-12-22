# Viga con carga q = 200·x² N/m (L = 10 m)



Mecánica de Sólidos · Fuerzas cortantes y momentos flectores en vigas · Mathcad



## Errores en la solución mostrada



1. **Límite superior del centroide.** La integral va de 0 a **8** y debe ir de 0 a **10**. Por eso sale 3.072 m. El valor correcto es x̄ = 200·(10⁴/4) / 66 667 = **7.5 m**. Además, en una carga que crece hacia B el centroide tiene que quedar más cerca de B que de A, así que 3.07 m ya era sospechoso.

2. **Ecuación de fuerzas en Y.** Aparece un "−15.997" que no corresponde a ninguna carga. La ecuación correcta es ΣFy = Ay + By − Feq = 0.

3. **Reacciones.** Como consecuencia de los dos errores anteriores, By y Ay salen mal (By = 20 480 y Ay = 66 650). Además faltan las unidades (N).

4. **Momento flector M(x).** Multiplican la fuerza acumulada por la distancia del centroide medida desde A (3x/4). El brazo correcto es la distancia desde el corte hasta el centroide de la carga a su izquierda, que es x − 3x/4 = **x/4**. Por eso les sale 50x⁴ y debe ser **16.667x⁴**.

5. **Errores de captura en Mathcad.** Escriben "0\<X>10" y debe ser 0 < x < 10. Además, el rango "x := 0, 0.1‥100" debería ser 0, 0.1‥10. Las gráficas que muestran (M hasta 3.5×10⁵, V siempre positivo) no cumplen las condiciones de frontera.



## Solución correcta



### Fuerza equivalente



Feq = ∫₀¹⁰ 200x² dx = 200·10³/3 = **66 666.7 N**



### Centroide



x̄ = ∫₀¹⁰ x·200x² dx / Feq = 500 000 / 66 666.7 = **7.5 m** (desde A)



### Reacciones



- ΣM\_A = 0 → By·10 = Feq·7.5 → **By = 50 000 N**

- ΣFy = 0 → Ay = Feq − By = **16 666.7 N**



### Cortante (un solo rango, 0 < x < 10 m)



V(x) = Ay − ∫₀ˣ 200s² ds = **16 666.7 − 66.667·x³** (N)



### Momento flector



M(x) = Ay·x − ∫₀ˣ 200s²(x − s) ds = **16 666.7·x − 16.667·x⁴** (N·m)



### Comprobaciones



- V(0) = Ay = 16 666.7 N

- V(10) = −50 000 N = −By ✓

- M(0) = 0 y M(10) = 166 667 − 166 667 = 0 ✓



### Máximo momento



Ocurre donde V = 0, es decir x³ = 250, así que **x = 6.30 m**. Ahí M\_máx = 12 500·6.30 ≈ **78 745 N·m**.



## Tabla para los diagramas



| x (m) | 0 | 2 | 4 | 6 | 6.30 | 8 | 10 |

| --- | --- | --- | --- | --- | --- | --- | --- |

| V (N) | 16 667 | 16 133 | 12 400 | 2 267 | 0 | −17 467 | −50 000 |

| M (N·m) | 0 | 33 067 | 62 400 | 78 400 | 78 745 | 65 067 | 0 |



## Diagramas de V(x) y M(x)



*Chart: El cortante baja de +16 667 N a −50 000 N y se anula en x = 6.30 m (calculado con V(x) = 16 666.7 − 66.667·x³ · 22 puntos entre 0 y 10 m)*



*Chart: El momento flector máximo es 78 745 N·m, en x = 6.30 m (calculado con M(x) = 16 666.7·x − 16.667·x⁴ · 22 puntos entre 0 y 10 m)*



## Forma de los diagramas



- **Cortante:** es una curva cúbica decreciente. Parte de +16 667 N con pendiente casi nula, porque q(0) = 0. Cruza el cero en x = 6.30 m y termina en −50 000 N con pendiente muy fuerte, porque q(10) = 20 000 N/m. Se cierra en −By.

- **Momento:** es una curva de cuarto grado. Parte de 0 y crece casi linealmente al inicio. Alcanza su máximo (≈ 78.7 kN·m) en x = 6.30 m, donde V = 0 y la tangente es horizontal. Después desciende con concavidad hacia abajo hasta 0 en B.



## Cómo corregirlo en Mathcad



Usa x̄ con límite 10, By := Feq·7.5 m / 10 m, Ay := Feq − By, V(x) := Ay − ∫₀ˣ 200s² ds y M(x) := Ay·x − 200·x⁴/12, con x := 0, 0.1‥10.
