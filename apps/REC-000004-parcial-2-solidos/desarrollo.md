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

Las dos flechas de acero AC y FD se acoplan con dos engranes como se muestra. Si A se encuentra fijo, a) determina el esfuerzo en la flecha AC y en la flecha FD, b) determina el ángulo de torsión si el diámetro de las barras es de 35 mm.

### 1. Datos del problema



**Sistema de flechas y engranes (de la imagen):**



* **Material:** Acero. Como el enunciado no especifica el módulo de rigidez al corte, se toma el valor estándar de referencia para acero estructural/comercial: $G = 75\text{ GPa}$ a $80\text{ GPa}$ (en este desarrollo se usa $G = 77.2\text{ GPa} = 77.2 \times 10^9\text{ Pa}$; se deja también expresado en función de $G$ si tu profesor usa $G = 75\text{ GPa}$ u $80\text{ GPa}$).




* **Diámetro de ambas flechas (sólidas):** $d = 35\text{ mm} = 0.035\text{ m}$ ($c = 17.5\text{ mm} = 0.0175\text{ m}$).

* **Condición de apoyo:** Extremo $A$ fijo ($\phi_A = 0$); extremo $F$ libre. Cojinetes en $B$, $C$, $D$ y $E$ (o apoyos que permiten giro libre).

* **Engranes acoplados:**

* Engrane en $D$ (sobre la flecha $FD$): radio $r_D = 120\text{ mm} = 0.12\text{ m}$.

* Engrane en $C$ (sobre la flecha $AC$): radio $r_C = 40\text{ mm} = 0.04\text{ m}$.




* **Pares de torsión aplicados:**

* En $G$ (sobre la flecha $FD$): $T_G = 18\text{ N}\cdot\text{m}$.

* En $H$ (sobre la flecha $AC$): $T_H = 12\text{ N}\cdot\text{m}$.




* **Longitudes (según las cotas de la imagen):**

* **Flecha $FD$:**

* $L_{FG} = 1\text{ m}$

* $L_{GD} = 0.5\text{ m}$




* **Flecha $AC$:**

* $L_{CH} = 1.5\text{ m}$

* $L_{HA} = 0.5\text{ m}$







---



### 2. Identificación del problema



* **Fenómenos mecánicos:** Torsión en barras circulares sólidas, transmisión de par en engranes (equilibrio de fuerzas tangenciales) y compatibilidad cinemática de ángulos de giro entre dos flechas acopladas.

* **Temas del programa:** Torsión en elementos circulares, trenes de engranes, esfuerzos cortantes por torsión y ángulo de giro en el rango elástico.

* **Incógnitas:**

* a) Esfuerzo cortante máximo en la flecha $AC$ ($\tau_{AC}$) y en la flecha $FD$ ($\tau_{FD}$).

* b) Ángulo de torsión total del sistema (giro del extremo libre $F$, $\phi_F$).





---



### 3. Planteamiento



1. **Momento polar de inercia** (igual para ambas flechas):



$$J = \frac{\pi d^4}{32}$$




2. **Equilibrio de engranes (fuerza tangencial $F_t$ igual en el punto de contacto):**



$$F_t = \frac{T_D}{r_D} = \frac{T_C}{r_C} \implies T_C = T_D \left(\frac{r_C}{r_D}\right)$$




3. **Esfuerzo cortante máximo por torsión:**



$$\tau_{\text{máx}} = \frac{T_{\text{máx}}\, c}{J} = \frac{16\, T_{\text{máx}}}{\pi d^3}$$




4. **Compatibilidad geométrica en los engranes (misma longitud de arco en el contacto):**



$$r_D\, \phi_D = r_C\, \phi_C \implies \phi_D = \phi_C \left(\frac{r_C}{r_D}\right)$$




5. **Ángulo de giro relativo en cada tramo:**



$$\phi = \frac{T L}{J G}$$





**FORMULAZO UTILIZADO:** Fórmula directa del esfuerzo cortante en barras circulares sólidas ($\tau_{\text{máx}} = \dfrac{16T}{\pi d^3}$).



* **¿Por qué se utiliza?** Permite calcular $\tau_{\text{máx}}$ en un solo paso sustituyendo directamente el diámetro $d$, sin tener que evaluar $c$ y $J$ por separado.

* **Condiciones:** Sección circular maciza, comportamiento linealmente elástico e isotrópico.



---



### 4. Desarrollo matemático



#### Paso 1: Momento polar de inercia ($J$)



$$J = \frac{\pi (0.035\text{ m})^4}{32} = \mathbf{1.4732 \times 10^{-7}\text{ m}^4}$$



---



#### Paso 2: Pares de torsión internos en cada tramo



* **En la flecha $FD$:**

El tramo $FG$ no tiene par aplicado en $F$, por lo que $T_{FG} = 0$.

En $G$ se aplica $T_G = 18\text{ N}\cdot\text{m}$, por lo que en el tramo $GD$ el par interno es:



$$T_{GD} = T_D = \mathbf{18\text{ N}\cdot\text{m}}$$




* **En el acoplamiento de engranes ($C$ y $D$):**



$$T_C = T_D \left(\frac{r_C}{r_D}\right) = (18\text{ N}\cdot\text{m})\left(\frac{40\text{ mm}}{120\text{ mm}}\right) = \mathbf{6\text{ N}\cdot\text{m}}$$




* **En la flecha $AC$:**

* Tramo $CH$: el par transmitido por el engrane $C$ es $T_{CH} = \mathbf{6\text{ N}\cdot\text{m}}$.

* Tramo $HA$: considerando que el par $T_H = 12\text{ N}\cdot\text{m}$ se suma al par $T_C = 6\text{ N}\cdot\text{m}$ en el mismo sentido (el diagrama muestra ambos pares actuando en el mismo sentido hacia el empotramiento $A$):



$$T_{HA} = T_C + T_H = 6 + 12 = \mathbf{18\text{ N}\cdot\text{m}}$$





*(Nota: si en la convención de tu curso $T_H$ se opone a $T_C$, entonces $T_{HA} = \vert{}6 - 12\vert{} = 6\text{ N}\cdot\text{m}$).*





---



#### Paso 3: a) Esfuerzos cortantes máximos en cada flecha



* **Flecha $FD$** ($T_{\text{máx}} = T_{GD} = 18\text{ N}\cdot\text{m}$):



$$\tau_{FD} = \frac{16 (18\text{ N}\cdot\text{m})}{\pi (0.035\text{ m})^3} = 2.138 \times 10^6\text{ Pa} = \mathbf{2.14\text{ MPa}}$$




* **Flecha $AC$** ($T_{\text{máx}} = T_{HA} = 18\text{ N}\cdot\text{m}$):



$$\tau_{AC} = \frac{16 (18\text{ N}\cdot\text{m})}{\pi (0.035\text{ m})^3} = 2.138 \times 10^6\text{ Pa} = \mathbf{2.14\text{ MPa}}$$





---



#### Paso 4: b) Ángulo de torsión total ($\phi_F$)



1. **Giro del engrane $C$ respecto al apoyo fijo $A$** ($\phi_A = 0$):



$$\phi_C = \phi_{HA} + \phi_{CH} = \frac{T_{HA} L_{HA} + T_{CH} L_{CH}}{J G}$$




$$\phi_C = \frac{(18)(0.5) + (6)(1.5)}{(1.4732 \times 10^{-7})(77.2 \times 10^9)} = \frac{9 + 9}{11\,373.1} = \frac{18}{11\,373.1} = \mathbf{1.583 \times 10^{-3}\text{ rad}}$$




2. **Giro del engrane $D$ por compatibilidad:**



$$\phi_D = \phi_C \left(\frac{r_C}{r_D}\right) = (1.583 \times 10^{-3}\text{ rad})\left(\frac{40}{120}\right) = \mathbf{5.276 \times 10^{-4}\text{ rad}}$$




3. **Giro relativo del tramo $GD$** (en $FD$):



$$\phi_{G/D} = \frac{T_{GD} L_{GD}}{J G} = \frac{(18)(0.5)}{11\,373.1} = \mathbf{7.913 \times 10^{-4}\text{ rad}}$$




4. **Ángulo de torsión total en el extremo $F$** (como $T_{FG} = 0$, $\phi_F = \phi_G$):



$$\phi_F = \phi_D + \phi_{G/D} = 5.276 \times 10^{-4} + 7.913 \times 10^{-4} = \mathbf{1.319 \times 10^{-3}\text{ rad}}$$





En grados:



$$\phi_F = (1.319 \times 10^{-3}\text{ rad})\left(\frac{180^\circ}{\pi}\right) = \mathbf{0.0756^\circ}$$





---



### 5. Resultados finales



* **a) Esfuerzos cortantes máximos:**

* Flecha $AC$: $\tau_{AC} = \mathbf{2.14\text{ MPa}}$

* Flecha $FD$: $\tau_{FD} = \mathbf{2.14\text{ MPa}}$




* **b) Ángulo de torsión total (en $F$, con $G = 77.2\text{ GPa}$):**

* $\phi_F = \mathbf{1.32 \times 10^{-3}\text{ rad}} \approx \mathbf{0.076^\circ}$





---



### 6. Verificación



* **Unidades:** $\frac{\text{N}\cdot\text{m}}{\text{m}^3} = \frac{\text{N}}{\text{m}^2} = \text{Pa}$ ✓ y $\frac{(\text{N}\cdot\text{m})(\text{m})}{(\text{m}^4)(\text{N/m}^2)} = \text{rad}$ (adimensional) ✓.

* **Relación de transmisión:** El engrane $D$ tiene 3 veces el radio del engrane $C$, por lo que $T_C$ es $1/3$ de $T_D$ ($6\text{ N}\cdot\text{m}$) y $\phi_D$ es $1/3$ de $\phi_C$ ✓.

* **Coherencia física:** Para pares pequeños de $18\text{ N}\cdot\text{m}$ en barras de acero de $35\text{ mm}$ de diámetro, tanto los esfuerzos ($\sim 2\text{ MPa}$) como los ángulos de giro ($\ll 1^\circ$) son bajos y están ampliamente dentro del rango elástico.
