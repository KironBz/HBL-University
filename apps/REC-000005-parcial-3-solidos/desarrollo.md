## Ejercicio 1

Una viga de polímero laminado de sección transversal cuadrada es fabricada con tres tiras unidas con pegamento, cada una con una sección transversal de 10 mm x 30 mm. La viga tiene un peso total de 3.2 N y está simplemente apoyada con el claro L = 320 mm. Considerando el peso de la viga (q) y la carga P = 45 kN calcula el esfuerzo cortante máximo y el esfuerzo normal máximo.



**1. Datos** (convierte todo a N y mm)

- b = h = 30 mm; L = 320 mm

- P = 45 kN = 45 000 N

- W = 3.2 N, entonces q = W/L = 3.2/320 = 0.01 N/mm



**2. Reacciones** (ΣF_y = 0; por simetría R_A = R_B)

2R = P + qL = 45 000 + (0.01)(320) = 45 003.2

R = **22 501.6 N**



**3. Método de secciones** (corte en 0 < x < L/2)

V(x) = R − qx

M(x) = Rx − qx²/2



- En x = 0: V = 22 501.6 N, así que **V_máx = 22 501.6 N**

- En x = L/2 = 160 mm, V cambia de signo por P (ahí está el máximo de M):

M = (22 501.6)(160) − (0.01)(160)²/2

M = 3 600 256 − 128

**M_máx = 3 600 128 N·mm**



**4. Propiedades de la sección**

- I = bh³/12 = (30)(30)³/12 = (30)(27 000)/12 = **67 500 mm⁴**

- c = h/2 = **15 mm**

- A = (30)(30) = 900 mm²



**5. Esfuerzo normal máximo** (fórmula de la flexión, en fibras extremas)

σ = M·c / I

σ = (3 600 128)(15) / 67 500

σ = 54 001 920 / 67 500

**σ_máx = 800 MPa** (N/mm² = MPa)



**6. Esfuerzo cortante máximo** (fórmula del cortante, en el eje neutro)

τ = V·Q / (I·b)



Q = A'·ȳ', donde A' es el área arriba del eje neutro:

Q = (30 × 15)(7.5) = (450)(7.5) = 3 375 mm³



τ = (22 501.6)(3 375) / (67 500 × 30)

τ = 75 942 900 / 2 025 000

**τ_máx = 37.5 MPa**



Comprobación con la fórmula para rectángulo: τ_máx = 3V/(2A) = 3(22 501.6)/(2 × 900) = 37.5 MPa ✓



**7. Resultados**



| | Valor | Dónde |

|---|---|---|

| σ_máx | 800 MPa | Fibras extremas, centro del claro |

| τ_máx | 37.5 MPa | Eje neutro, en los apoyos |



**8. Esfuerzo en las uniones pegadas** (por si lo piden)

Las uniones están a y = 5 mm del eje neutro:

Q = (30 × 10)(10) = 3 000 mm³

τ = (22 501.6)(3 000)/(67 500 × 30) = **33.3 MPa**



Revisa el valor de P en tu hoja: 45 kN da 800 MPa, que es irreal para un polímero. Si dice 4.5 kN, los resultados serían σ ≈ 80 MPa y τ ≈ 3.75 MPa, con exactamente el mismo procedimiento.

## Ejercicio 2

Una viga de sección transversal I como se muestra en la figura, soporta una carga distribuida y una carga concentrada. a) Determina el máximo esfuerzo de flexión, b) determina el esfuerzo cortante máximo.

### 1. Datos del problema



**Geometría de la viga y cargas (en el plano):**



* Apoyo articulado (pasador) en $A$ ($x = 0\text{ m}$).

* Par concentrado en $B$ ($x = 2\text{ m}$): $M_B = 4\text{ kN}\cdot\text{m}$ (sentido horario).

* Punto $C$ ($x = 3\text{ m}$): sin carga externa.

* Apoyo de rodillo en $D$ ($x = 4\text{ m}$).

* Carga uniformemente distribuida de $D$ a $E$ ($x = 4\text{ m}$ a $x = 6\text{ m}$): $w = 1\text{ kN/m}$ (hacia abajo).

* Longitud total de la viga: $L = 6\text{ m}$.



**Sección transversal compuesta (perfil I simétrico):**



* **Alma / perfil I interior:**

* Altura libre del alma: $h_w = 240\text{ mm}$

* Espesor del alma: $t_w = 12\text{ mm}$

* Patines del perfil I interior (superior e inferior): espesor $t_{f1} = 20\text{ mm}$, ancho $b_{f1} = 120\text{ mm}$ (se deduce de la cota central, aunque las placas exteriores abarcan todo el ancho de $200\text{ mm}$).




* **Placas de refuerzo exteriores (superior e inferior, atornilladas):**

* Espesor de cada placa: $t_p = 16\text{ mm}$

* Ancho de cada placa: $b_p = 200\text{ mm}$




* *Nota sobre la geometría:* Al observar el dibujo de la sección transversal, las placas superiores e inferiores están unidas al perfil I con pernos (las cotas $60 - 120 - 60$ suman $240\text{ mm}$, pero la cota inferior del perfil marca $200\text{ mm}$, por lo que se toma $b_p = 200\text{ mm}$ para la placa y $b_{f1} = 120\text{ mm}$ para el ancho total de los patines del perfil I interior, con un espesor de patín de $20\text{ mm}$ y un alma de $240\text{ mm} \times 12\text{ mm}$).



---



### 2. Identificación del problema



* **Fenómenos mecánicos:** Estática de vigas (equilibrio), flexión no uniforme (diagramas $V$ y $M$), esfuerzo normal por flexión y esfuerzo cortante transversal en vigas compuestas.

* **Temas del programa:** Ecuaciones de equilibrio, momento de inercia de áreas compuestas (teorema de ejes paralelos), diagramas de fuerza cortante y momento flexionante, fórmula de la flexión y fórmula del cortante (Jourawski).

* **Incógnitas:**

* a) Esfuerzo normal máximo de flexión ($\sigma_{\text{máx}}$).

* b) Esfuerzo cortante máximo ($\tau_{\text{máx}}$).





---



### 3. Planteamiento



1. **Equilibrio global:** $\sum M_A = 0$ y $\sum F_y = 0$ para obtener las reacciones $A_y$ y $D_y$.

2. **Cargas internas críticas:** Determinar $\vert{}M\vert{}_{\text{máx}}$ y $\vert{}V\vert{}_{\text{máx}}$ mediante el método de áreas o tramos.

3. **Propiedades geométricas:** Por simetría respecto al eje horizontal, el eje neutro (E.N.) pasa por el centroide geométrico ($y = 0$).

* Distancia máxima a la fibra extrema:



$$c = \frac{h_w}{2} + t_{f1} + t_p$$






4. **Esfuerzos:**

* Flexión: $\sigma_{\text{máx}} = \dfrac{\vert{}M\vert{}_{\text{máx}}\, c}{I}$

* Cortante: $\tau_{\text{máx}} = \dfrac{\vert{}V\vert{}_{\text{máx}}\, Q_{\text{máx}}}{I\, t_w}$





**FORMULAZO UTILIZADO:** Momento de inercia de perfil I simétrico por descomposición en rectángulos centrados en el E.N.



* **¿Por qué se utiliza?** Al ser la sección doblemente simétrica respecto al E.N., todos los pares de placas/patines se suman como $2\left(\frac{bh^3}{12} + Ad^2\right)$, evitando calcular $\bar{y}$ y simplificando el álgebra.

* **Condiciones:** Sección simétrica respecto al eje neutro horizontal.



---



### 4. Desarrollo matemático



#### Paso 1: Reacciones en los apoyos



Resultante de la carga distribuida en $DE$:




$$W = w \cdot L_{DE} = (1\text{ kN/m})(2\text{ m}) = 2\text{ kN} \quad (\text{ubicada en } x = 5\text{ m})$$



Equilibrio de momentos respecto a $A$ (antihorario $+$):




$$\sum M_A = 0 \implies -4\text{ kN}\cdot\text{m} + D_y(4\text{ m}) - (2\text{ kN})(5\text{ m}) = 0$$



$$4 D_y = 14 \implies D_y = 3.5\text{ kN}\ \uparrow$$



Equilibrio de fuerzas verticales:




$$\sum F_y = 0 \implies A_y + D_y - W = 0 \implies A_y + 3.5 - 2 = 0 \implies A_y = -1.5\text{ kN} = 1.5\text{ kN}\ \downarrow$$



---



#### Paso 2: Diagramas de fuerza cortante ($V$) y momento flexionante ($M$)



* **Fuerza cortante $V(x)$:**

* Tramo $A \to D$ ($0 < x < 4\text{ m}$): $V = A_y = -1.5\text{ kN}$

* En $D$ ($x = 4\text{ m}$): $V_D^+ = -1.5 + 3.5 = +2.0\text{ kN}$

* Tramo $D \to E$ ($4 < x < 6\text{ m}$): baja linealmente con pendiente $-1\text{ kN/m}$ hasta $V_E = 2.0 - 1(2) = 0\text{ kN}$.




$$\implies \mathbf{\vert{}V\vert{}_{\text{máx}} = 2.0\text{ kN}} \quad (\text{en } D^+)$$




* **Momento flexionante $M(x)$ (por áreas):**

* $M_A = 0$

* $M_B^- = (-1.5\text{ kN})(2\text{ m}) = -3.0\text{ kN}\cdot\text{m}$

* En $B$, el par horario de $4\text{ kN}\cdot\text{m}$ produce un salto positivo de $+4\text{ kN}\cdot\text{m}$:



$$M_B^+ = -3.0 + 4.0 = +1.0\text{ kN}\cdot\text{m}$$




* $M_D = M_B^+ + (-1.5\text{ kN})(2\text{ m}) = 1.0 - 3.0 = -2.0\text{ kN}\cdot\text{m}$

* $M_E = M_D + \frac{1}{2}(2.0\text{ kN})(2\text{ m}) = -2.0 + 2.0 = 0\text{ kN}\cdot\text{m}$ (cierra exactamente).




$$\implies \mathbf{\vert{}M\vert{}_{\text{máx}} = 3.0\text{ kN}\cdot\text{m} = 3 \times 10^6\text{ N}\cdot\text{mm}} \quad (\text{en } B^-)$$





---



#### Paso 3: Propiedades geométricas de la sección transversal



* **Distancia máxima al eje neutro:**



$$c = 120\text{ mm} + 20\text{ mm} + 16\text{ mm} = \mathbf{156\text{ mm}}$$




* **Momento de inercia $I$ (respecto al E.N.):**

1. **Alma** ($12 \times 240\text{ mm}$):



$$I_w = \frac{1}{12}(12)(240)^3 = 13.824 \times 10^6\text{ mm}^4$$




2. **Dos patines del perfil I** ($120 \times 20\text{ mm}$, $d_1 = 120 + 10 = 130\text{ mm}$):



$$I_{f1} = 2\left[\frac{1}{12}(120)(20)^3 + (120)(20)(130)^2\right] = 2[80\,000 + 40\,560\,000] = 81.280 \times 10^6\text{ mm}^4$$




3. **Dos placas exteriores** ($200 \times 16\text{ mm}$, $d_2 = 120 + 20 + 8 = 148\text{ mm}$):



$$I_p = 2\left[\frac{1}{12}(200)(16)^3 + (200)(16)(148)^2\right] = 2[68\,266.7 + 70\,092\,800] = 140.322 \times 10^6\text{ mm}^4$$






$$I = I_w + I_{f1} + I_p = (13.824 + 81.280 + 140.322) \times 10^6 = \mathbf{235.426 \times 10^6\text{ mm}^4}$$





---



#### Paso 4: Cálculo de esfuerzos



* **a) Esfuerzo normal máximo de flexión ($\sigma_{\text{máx}}$):**



$$\sigma_{\text{máx}} = \frac{\vert{}M\vert{}_{\text{máx}}\, c}{I} = \frac{(3 \times 10^6\text{ N}\cdot\text{mm})(156\text{ mm})}{235.426 \times 10^6\text{ mm}^4} = \mathbf{1.99\text{ MPa}}$$




* **b) Esfuerzo cortante máximo ($\tau_{\text{máx}}$):**

Ocurre en el eje neutro ($y = 0$), donde $t = t_w = 12\text{ mm}$ y $Q = Q_{\text{máx}}$ (mitad superior de la sección):



$$Q_{\text{máx}} = A_{\text{placa}}\, d_2 + A_{\text{patín}}\, d_1 + A_{\text{½ alma}}\, d_{\text{½ alma}}$$




$$Q_{\text{máx}} = (200 \cdot 16)(148) + (120 \cdot 20)(130) + (12 \cdot 120)(60)$$




$$Q_{\text{máx}} = 473\,600 + 312\,000 + 86\,400 = \mathbf{872\,000\text{ mm}^3}$$




$$\tau_{\text{máx}} = \frac{\vert{}V\vert{}_{\text{máx}}\, Q_{\text{máx}}}{I\, t_w} = \frac{(2000\text{ N})(872\,000\text{ mm}^3)}{(235.426 \times 10^6\text{ mm}^4)(12\text{ mm})} = \mathbf{0.617\text{ MPa}}$$





---



### 5. Resultados finales



* **a) Esfuerzo normal máximo de flexión:** $\sigma_{\text{máx}} = \mathbf{1.99\text{ MPa}}$ (en la sección $B^-$, en las fibras extremas superior a tensión e inferior a compresión).

* **b) Esfuerzo cortante máximo:** $\tau_{\text{máx}} = \mathbf{0.617\text{ MPa}}$ (en la sección $D^+$, en el eje neutro del alma).



---



### 6. Verificación



* **Equilibrio:** $\sum F_y = -1.5 + 3.5 - 2.0 = 0\text{ kN}$ ✓ y el diagrama de momentos cierra exactamente en $M_E = 0$ ✓.

* **Unidades:** $\frac{(\text{N}\cdot\text{mm})(\text{mm})}{\text{mm}^4} = \frac{\text{N}}{\text{mm}^2} = \text{MPa}$ ✓ y $\frac{(\text{N})(\text{mm}^3)}{(\text{mm}^4)(\text{mm})} = \frac{\text{N}}{\text{mm}^2} = \text{MPa}$ ✓.

* **Coherencia física:** Como suele ocurrir en vigas esbeltas de sección I, $\sigma_{\text{máx}} > \tau_{\text{máx}}$ ($1.99\text{ MPa}$ frente a $0.617\text{ MPa}$).




## Ejercicio 3

Obten todo lo posible con la imagen y los datos en ella.
### 1. Datos del problema

A partir de la imagen del ejercicio 3:



-   **Diámetro de la flecha (sólida):** $d = 25\text{ mm} = 0.025\text{ m}$

-   **Radio de la flecha:** $c = r = \frac{d}{2} = 12.5\text{ mm} = 0.0125\text{ m}$

-   **Longitud desde el extremo libre hasta la sección de los puntos $A$ y $B$:** $L = 450\text{ mm} = 0.45\text{ m}$

-   **Cargas aplicadas en el extremo libre:**

    -   Fuerza vertical hacia abajo: $F = 800\text{ N}$

    -   Par de torsión (alrededor del eje longitudinal de la flecha): $T = 45\text{ N}\cdot\text{m}$

    -   Momento flexionante aplicado en el extremo libre: $M_0 = 300\text{ N}\cdot\text{m}$ (flecha de doble punta alineada con el eje horizontal/transversal, es decir, flexiona en el mismo plano vertical que la fuerza $F$ o en el eje perpendicular al longitudinal).

-   **Puntos de análisis en la sección transversal:**

    -   **Punto $A$:** En la fibra superior (sobre el eje vertical $y$).

    -   **Punto $B$:** En el costado derecho (sobre el eje horizontal $z$, eje neutro de la flexión causada por $F$).


### 2. Identificación del problema

-   **Fenómenos mecánicos:** Cargas combinadas en una flecha circular sólida en voladizo (empotrada en la brida). Intervienen:

    1.  **Flexión** (provocada por la fuerza $F$ y el par $M_0$).

    2.  **Cortante transversal** (provocado por la fuerza $F$).

    3.  **Torsión** (provocada por el par $T$).

    4.  **Transformación de esfuerzos en el plano (Círculo de Mohr):** Esfuerzos principales ($\sigma_1, \sigma_2$) y esfuerzo cortante máximo ($\tau_{\text{máx}}$) en los puntos $A$ y $B$.

-   **Temas del programa:** Ecuaciones de equilibrio, momentos de inercia, torsión, esfuerzos en vigas, cargas combinadas, principio de superposición y Círculo de Mohr.

-   **Convención de ejes adoptada:**

    -   Eje $x$: longitudinal (de la sección hacia el extremo libre).

    -   Eje $y$: vertical hacia arriba.

    -   Eje $z$: horizontal saliendo hacia el costado derecho (donde está $B$).


### 3. Planteamiento

Se realiza un corte en la sección transversal que contiene a $A$ y $B$ para hallar las cargas internas resultantes ($V$, $T$ y $M$). Luego se calculan las propiedades geométricas de la sección circular sólida y se aplican las ecuaciones de esfuerzo normal y cortante por superposición en cada punto.



**FORMULAZO UTILIZADO:** Fórmulas directas de esfuerzos y esfuerzos principales en sección circular sólida.



-   **¿Por qué se utiliza?** Permite calcular directamente los esfuerzos normales, cortantes y principales sin desarrollar integrales de área ni trazar gráficamente el Círculo de Mohr desde cero.

-   **Condiciones:** Sección transversal circular sólida, material homogéneo, isótropo y comportamiento elástico lineal.


Ecuaciones a usar:



-   Propiedades: $I = \frac{\pi d^4}{64}$, $\quad J = \frac{\pi d^4}{32}$, $\quad A = \frac{\pi d^2}{4}$

-   Esfuerzo normal por flexión: $\sigma_x = \frac{M c}{I} = \frac{32 M}{\pi d^3}$

-   Esfuerzo cortante por torsión: $\tau_T = \frac{T c}{J} = \frac{16 T}{\pi d^3}$

-   Esfuerzo cortante transversal máximo (en el eje neutro de flexión): $\tau_V = \frac{4 V}{3 A}$

-   Esfuerzos principales y cortante máximo en el plano:

    $$\sigma_{1,2} = \frac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}, \qquad \tau_{\text{máx}} = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}$$


### 4. Desarrollo matemático

#### A. Propiedades geométricas de la sección ($d = 0.025\text{ m}$)

$$A = \frac{\pi (0.025\text{ m})^2}{4} = 4.9087 \times 10^{-4}\text{ m}^2$$

$$I = \frac{\pi (0.025\text{ m})^4}{64} = 1.9175 \times 10^{-8}\text{ m}^4$$

$$J = 2I = \frac{\pi (0.025\text{ m})^4}{32} = 3.8350 \times 10^{-8}\text{ m}^4$$

#### B. Cargas internas en la sección de $A$ y $B$

Equilibrio estático del segmento libre ($L = 0.45\text{ m}$):



-   **Fuerza cortante vertical:**

    $$\sum F_y = 0 \implies V = 800\text{ N}$$

-   **Par de torsión:**

    $$\sum T_x = 0 \implies T = 45\text{ N}\cdot\text{m}$$

-   **Momento flexionante:** La fuerza de $800\text{ N}$ produce un momento alrededor del eje $z$ de:

    $$M_F = F \cdot L = (800\text{ N})(0.45\text{ m}) = 360\text{ N}\cdot\text{m}$$

    El par aplicado $M_0 = 300\text{ N}\cdot\text{m}$ actúa en el mismo eje/plano sumándose al momento de la fuerza (según la regla de la mano derecha en la flecha de doble punta que apunta hacia el lado izquierdo/negativo del eje $z$):

    $$M_z = M_F + M_0 = 360\text{ N}\cdot\text{m} + 300\text{ N}\cdot\text{m} = 660\text{ N}\cdot\text{m}$$


#### C. Análisis de esfuerzos en el **Punto $A$** (fibra superior)

En la fibra superior ($y = +c$):



-   **Esfuerzo normal (a tensión):**

    $$\sigma_A = \frac{M_z c}{I} = \frac{32(660\text{ N}\cdot\text{m})}{\pi (0.025\text{ m})^3} = 4.3025 \times 10^8\text{ Pa} = \mathbf{430.25\text{ MPa}}$$

-   **Esfuerzo cortante por flexión:** $\tau_{V,A} = 0$ (por ser borde libre).

-   **Esfuerzo cortante por torsión:**

    $$\tau_A = \frac{T c}{J} = \frac{16(45\text{ N}\cdot\text{m})}{\pi (0.025\text{ m})^3} = 1.4668 \times 10^7\text{ Pa} = \mathbf{14.67\text{ MPa}}$$

-   **Esfuerzos principales en $A$** ($\sigma_x = 430.25\text{ MPa}$, $\sigma_y = 0$, $\tau_{xy} = 14.67\text{ MPa}$):

    $$\tau_{\text{máx},A} = \sqrt{\left(\frac{430.25 - 0}{2}\right)^2 + (14.67)^2} = \sqrt{(215.125)^2 + 215.209} = \mathbf{215.62\text{ MPa}}$$

    $$\sigma_{1,A} = 215.125 + 215.62 = \mathbf{430.75\text{ MPa}}$$

    $$\sigma_{2,A} = 215.125 - 215.62 = \mathbf{-0.50\text{ MPa}}$$

-   **Orientación de los planos principales en $A$:**

    $$\tan(2\theta_{p,A}) = \frac{2\tau_{xy}}{\sigma_x - \sigma_y} = \frac{2(14.67)}{430.25} = 0.06819 \implies \theta_{p,A} = \mathbf{1.95^\circ}$$


#### D. Análisis de esfuerzos en el **Punto $B$** (costado derecho, eje neutro)

En el eje neutro ($y = 0$):

-   **Esfuerzo normal por flexión:** $\sigma_B = \mathbf{0\text{ MPa}}$

-   **Esfuerzo cortante por flexión (máximo en el eje neutro):**

    $$\tau_{V,B} = \frac{4 V}{3 A} = \frac{4(800\text{ N})}{3(4.9087 \times 10^{-4}\text{ m}^2)} = 2.1730 \times 10^6\text{ Pa} = 2.17\text{ MPa}$$

-   **Esfuerzo cortante por torsión:**

    $$\tau_{T,B} = \frac{16(45\text{ N}\cdot\text{m})}{\pi (0.025\text{ m})^3} = 14.67\text{ MPa}$$

-   **Esfuerzo cortante total en $B$** (en la cara derecha de la barra, ambos cortantes se suman en dirección vertical hacia abajo):

    $$\tau_B = \tau_{T,B} + \tau_{V,B} = 14.67\text{ MPa} + 2.17\text{ MPa} = \mathbf{16.84\text{ MPa}}$$

-   **Esfuerzos principales en $B$** (estado de cortante puro: $\sigma_x = \sigma_y = 0$, $\tau_{xy} = 16.84\text{ MPa}$):

    $$\sigma_{1,B} = \mathbf{+16.84\text{ MPa}}, \qquad \sigma_{2,B} = \mathbf{-16.84\text{ MPa}}, \qquad \tau_{\text{máx},B} = \mathbf{16.84\text{ MPa}}$$

-   **Orientación de los planos principales en $B$:**

    $$\theta_{p,B} = \mathbf{45^\circ}$$


### 5. Resultados finales

**Magnitud**

**Punto A (fibra superior)**

**Punto B (costado / eje neutro)**

**Esfuerzo normal ($\sigma_x$)**

$430.25\text{ MPa}$ (tensión)

$0\text{ MPa}$

**Esfuerzo cortante ($\tau_{xy}$)**

$14.67\text{ MPa}$

$16.84\text{ MPa}$

**Esfuerzo principal $\sigma_1$**

$430.75\text{ MPa}$

$+16.84\text{ MPa}$

**Esfuerzo principal $\sigma_2$**

$-0.50\text{ MPa}$

$-16.84\text{ MPa}$

**Cortante máximo ($\tau_{\text{máx}}$)**

$215.62\text{ MPa}$

$16.84\text{ MPa}$

**Ángulo principal ($\theta_p$)**

$1.95^\circ$

$45^\circ$

### 6. Verificación

-   **Consistencia dimensional:** $\frac{\text{N}\cdot\text{m}}{\text{m}^3} = \frac{\text{N}}{\text{m}^2} = \text{Pa}$. Todas las unidades son consistentes.

-   **Equilibrio y signos:** El extremo libre es empujado hacia abajo ($800\text{ N}$), por lo que la fibra superior ($A$) trabaja a tensión ($\sigma_A > 0$) y el eje neutro ($B$) tiene esfuerzo normal nulo ($\sigma_B = 0$).

-   **Coherencia física:** El esfuerzo normal por flexión ($\sim 430\text{ MPa}$) domina ampliamente sobre el cortante por torsión ($\sim 14.7\text{ MPa}$) y el cortante transversal ($\sim 2.2\text{ MPa}$), lo cual es típico en ejes esbeltos ($L/d = 450/25 = 18$). Además, se cumple la invariante del esfuerzo plano: $\sigma_1 + \sigma_2 = \sigma_x + \sigma_y$ ($430.75 - 0.50 = 430.25\text{ MPa}$ en $A$, y $16.84 - 16.84 = 0$ en $B$).
