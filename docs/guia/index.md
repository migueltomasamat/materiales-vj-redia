---
hide:
  - navigation
---

# Guía didáctica

## Presentación

El módulo profesional **Programación en red e inteligencia artificial (`5050`)** capacita para desarrollar videojuegos multijugador cliente-servidor y *host-client*, configurar la sincronización de escenas, objetos y variables en motores modernos (**Unity 6 Netcode** y **Godot 4 Multiplayer**), implementar servicios de matchmaking, salas (*lobbies*) y servidores de retransmisión (*relay*), y diseñar agentes inteligentes mediante **NavMesh**, máquinas de estados, árboles de comportamiento, ajuste dinámico de dificultad (**DDA**) y **aprendizaje por refuerzo** (*ML-Agents*).

## Características del módulo profesional

| Característica | Detalle |
| :--- | :--- |
| **Código oficial** | `5050` — Programación en red e inteligencia artificial |
| **Curso de especialización** | Curso de Especialización en Desarrollo de Videojuegos y Realidad Virtual (Grado Superior · Nivel Máster de FP) |
| **Normativa de referencia** | RD 261/2021 (`BOE-A-2021-7555`) |
| **Duración básica estatal** | 50 horas (5 créditos ECTS) |
| **Atribución docente** | Cuerpo de Profesores de Enseñanza Secundaria · Especialidad Informática |

## Metodología y entregas

Metodología basada en prototipos jugables incrementales sobre **Unity 6** (C#, Netcode for GameObjects, Unity Gaming Services / Relay y ML-Agents) y equivalentes abiertos en **Godot 4**. Todas las prácticas incluyen pruebas de latencia/pérdida de paquetes simulada y validación de agentes en escenarios reproducibles.

!!! info "Gestión de entregas, plazos y avisos de grupo"
    Las entregas evaluables, plazos concretos, pruebas y avisos específicos de cada grupo se gestionan a través de **Aules**.

## Contenidos del módulo profesional

| Unidad | Título | RA asociado | Peso del RA | Boletín |
| :---: | :--- | :---: | :---: | :---: |
| **UD1** | [Arquitectura cliente-servidor y fundamentos de programación en red](../temario/ud01/index.md) | [RA1](resultados-aprendizaje/ra1.md) | 20 % | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | [Sincronización de escenas, objetos y scripts en motores de videojuegos](../temario/ud02/index.md) | [RA2](resultados-aprendizaje/ra2.md) | 20 % | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | [Servicios en línea: matchmaking, salas (lobbies) y servidores Relay](../temario/ud03/index.md) | [RA3](resultados-aprendizaje/ra3.md) | 20 % | [Boletín UD3](../ejercicios/ud03.md) |
| **UD4** | [Fundamentos de Inteligencia Artificial y aprendizaje por refuerzo en videojuegos](../temario/ud04/index.md) | [RA4](resultados-aprendizaje/ra4.md) | 20 % | [Boletín UD4](../ejercicios/ud04.md) |
| **UD5** | [Navegación autónoma (NavMesh), comportamientos complejos y ajuste dinámico de dificultad](../temario/ud05/index.md) | [RA5](resultados-aprendizaje/ra5.md) | 20 % | [Boletín UD5](../ejercicios/ud05.md) |

## Contenidos mínimos

| Unidad / RA | Contenidos mínimos exigibles |
| :---: | :--- |
| **UD1 · [RA1](resultados-aprendizaje/ra1.md)** *(20 %)* | Administrador de red y estado de conexión, partidas host-client, serialización binaria/general, mensajería, comandos cliente-servidor (ServerRPC), procedimientos remotos servidor-cliente (ClientRPC), eventos de red y diseño del modelo cliente. |
| **UD2 · [RA2](resultados-aprendizaje/ra2.md)** *(20 %)* | Componentes de objetos en red (`NetworkObject`), scripts en red (`NetworkBehaviour`), sincronización automática de transformaciones, variables de script sincronizadas (`NetworkVariable`), instanciación en escena y adaptación a distintas conexiones. |
| **UD3 · [RA3](resultados-aprendizaje/ra3.md)** *(20 %)* | Servicios de establecimiento de partidas, publicidad/descubrimiento de sesiones, listado y unión a partidas (lobbies), configuración de servidores de retransmisión (Relay/NAT traversal) y enrutamiento de mensajes entre participantes. |
| **UD4 · [RA4](resultados-aprendizaje/ra4.md)** *(20 %)* | Conceptos fundamentales de IA en videojuegos (agentes, FSM, Behavior Trees, GOAP), fundamentos de aprendizaje computacional, elementos del aprendizaje por refuerzo (agente, entorno, estado, acción, recompensa, política), entornos basados en la realidad y mapeo a mecánicas. |
| **UD5 · [RA5](resultados-aprendizaje/ra5.md)** *(20 %)* | Movimiento automático de personajes (steering), detección de obstáculos/atajos y evitación de colisiones, sistemas de navegación NavMesh y áreas/costes, procedimientos IA integrados en motor, comportamientos realistas visuales/físicos, agentes DDA y entrenamiento con función de recompensas. |

## Bibliografía recomendada

| Portada | Título | Autor/es | Editorial | Año | ISBN |
| :---: | :--- | :--- | :--- | :---: | :--- |
| [![Portada Programación en Red e IA con Unity](../assets/bibliografia/ruiz-alegria-2025.svg){ .book-cover-thumb }](../recursos/bibliografia/ruiz-alegria-2025.md) | [**Programación en Red e IA con Unity**](../recursos/bibliografia/ruiz-alegria-2025.md) | Asier Ruiz de Alegría | RA-MA | 2025 | `979-13-87764-66-1` |
| [![Portada AI for Games (3rd ed.)](../assets/bibliografia/millington-2019.svg){ .book-cover-thumb }](../recursos/bibliografia/millington-2019.md) | [**AI for Games (3rd ed.)**](../recursos/bibliografia/millington-2019.md) | Ian Millington | CRC Press | 2019 | `978-1-138-48397-2` |
| [![Portada Multiplayer Game Programming](../assets/bibliografia/glazer-madhav-2015.svg){ .book-cover-thumb }](../recursos/bibliografia/glazer-madhav-2015.md) | [**Multiplayer Game Programming**](../recursos/bibliografia/glazer-madhav-2015.md) | Joshua Glazer y Sanjay Madhav | Addison-Wesley | 2015 | `978-0-13-403430-0` |

## Evaluación

### Resultados de aprendizaje

| RA | Resultado de aprendizaje | Unidad | Peso en el módulo |
| :---: | :--- | :---: | :---: |
| [**RA1**](resultados-aprendizaje/ra1.md) | [Desarrolla videojuegos multijugador identificando y relacionando los fundamentos de programación en red cliente-servidor.](resultados-aprendizaje/ra1.md) | [UD1](../temario/ud01/index.md) | **20 %** |
| [**RA2**](resultados-aprendizaje/ra2.md) | [Verifica la ejecución de motores de videojuegos comprobando los parámetros de configuración de la programación en red.](resultados-aprendizaje/ra2.md) | [UD2](../temario/ud02/index.md) | **20 %** |
| [**RA3**](resultados-aprendizaje/ra3.md) | [Diseña y desarrolla partidas utilizando procedimientos de servicios de internet para videojuegos en línea.](resultados-aprendizaje/ra3.md) | [UD3](../temario/ud03/index.md) | **20 %** |
| [**RA4**](resultados-aprendizaje/ra4.md) | [Aplica conceptos básicos de inteligencia artificial en el diseño de videojuegos.](resultados-aprendizaje/ra4.md) | [UD4](../temario/ud04/index.md) | **20 %** |
| [**RA5**](resultados-aprendizaje/ra5.md) | [Identifica y relaciona elementos propios de la inteligencia artificial y el aprendizaje automático en el desarrollo de videojuegos.](resultados-aprendizaje/ra5.md) | [UD5](../temario/ud05/index.md) | **20 %** |
| **Total** | **5 resultados de aprendizaje** | **5 UDs** | **100 %** |

### Criterios de evaluación

Utiliza el filtro por **RA** o el buscador para consultar los **32 criterios de evaluación** oficiales (`RD 261/2021`).

<div class="ce-filter-widget" data-ce-filter-widget>
  <div class="ce-filter-controls">
    <div class="ce-filter-pills" role="group" aria-label="Filtrar criterios por Resultado de Aprendizaje">
      <button type="button" class="ce-pill is-active" data-ra="ALL" aria-pressed="true">Todos (32)</button>
      <button type="button" class="ce-pill" data-ra="RA1" aria-pressed="false">RA1 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA2" aria-pressed="false">RA2 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA3" aria-pressed="false">RA3 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA4" aria-pressed="false">RA4 (20 %)</button>
      <button type="button" class="ce-pill" data-ra="RA5" aria-pressed="false">RA5 (20 %)</button>
    </div>
    <div class="ce-filter-row">
      <input type="search" class="ce-search-input" placeholder="Buscar por código (ej. CE1a) o palabra clave..." aria-label="Buscar criterio de evaluación" />
      <div class="ce-summary" aria-live="polite">
        <span class="ce-badge">Criterios: <strong data-ce-count>32</strong></span>
        <span class="ce-badge">Peso en RA: <strong data-ce-ra-sum>—</strong></span>
        <span class="ce-badge">Peso global: <strong data-ce-global-sum>100,00 %</strong></span>
      </div>
    </div>
  </div>
  <div class="ce-ra-banner" hidden></div>
  <div class="ce-table-wrap">
    <table class="ce-table">
      <thead>
        <tr>
          <th>RA</th>
          <th>Código</th>
          <th>Criterio de evaluación</th>
          <th class="num">Peso en RA</th>
          <th class="num">Peso global</th>
        </tr>
      </thead>
      <tbody>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1a</td><td>Se ha controlado el estado de red del juego utilizando un administrador de red.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1b</td><td>Se han configurado juegos multijugador alojados en el cliente.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1c</td><td>Se ha utilizado un serializador de datos con propósito general.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="13.00" data-peso-global="2.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1d</td><td>Se han remitido y recibido mensajes de red.</td><td class="num">13 %</td><td class="num">2,60 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1e</td><td>Se han enviado comandos de red de clientes a servidores.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1f</td><td>Se han cumplimentado procedimientos remotos de servidores a clientes.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1g</td><td>Se han enviado eventos de red de servidores a clientes.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1h</td><td>Se ha diseñado el modelo cliente y sus características.</td><td class="num">12 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="15.00" data-peso-global="3.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2a</td><td>Se ha establecido el componente para objetos en red.</td><td class="num">15 %</td><td class="num">3,00 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="15.00" data-peso-global="3.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2b</td><td>Se han configurado los comportamientos mediante scripts en red.</td><td class="num">15 %</td><td class="num">3,00 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2c</td><td>Se ha realizado la sincronización automática configurable de las transformaciones de los objetos.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2d</td><td>Se ha configurado la sincronización automática de variables de script.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2e</td><td>Se ha definido el soporte para posicionar objetos en red en escenas.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2f</td><td>Se han asignado los componentes de red.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2g</td><td>Se han adaptado los códigos a dispositivos con diferentes tipos de conexión.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3a</td><td>Se han realizado servicios para establecer partidas.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3b</td><td>Se ha generado publicidad de partidas.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3c</td><td>Se han establecido listas de partidas disponibles y proporcionado mecanismos para unirse a las mismas.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3d</td><td>Se ha configurado un servidor de retransmisión.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3e</td><td>Se han enrutado mensajes para participantes de partidas.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4a</td><td>Se han identificado los conceptos fundamentales de inteligencia artificial.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4b</td><td>Se han determinado los conceptos del aprendizaje computacional.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4c</td><td>Se han clasificado los diferentes tipos de elementos de aprendizaje por refuerzo.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4d</td><td>Se han identificado entornos basados en entornos reales.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="20.00" data-peso-global="4.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4e</td><td>Se han asociado los diferentes conceptos de inteligencia artificial a los elementos del videojuego.</td><td class="num">20 %</td><td class="num">4,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="15.00" data-peso-global="3.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5a</td><td>Se han generado personajes permitiendo su movimiento automático en el mundo del videojuego.</td><td class="num">15 %</td><td class="num">3,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="15.00" data-peso-global="3.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5b</td><td>Se han detectado obstáculos y atajos, evitado colisiones entre personajes y tomado decisiones.</td><td class="num">15 %</td><td class="num">3,00 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5c</td><td>Se han determinado sistemas de navegación automática con representación de áreas para el mapeo de ubicaciones.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5d</td><td>Se han caracterizado y utilizado procedimientos de inteligencia artificial integrados en el motor de videojuegos.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5e</td><td>Se han reconocido y utilizado comportamientos complejos de contenido visual y física realista.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5f</td><td>Se han determinado agentes para ajustar el nivel de dificultad de un juego de manera dinámica.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="2.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5g</td><td>Se han generado escenarios de entrenamiento aplicando la función de recompensas.</td><td class="num">14 %</td><td class="num">2,80 %</td></tr>
        <tr class="ce-empty-row" hidden>
          <td colspan="5">No hay criterios de evaluación que coincidan con el filtro seleccionado.</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total visible</td>
          <td class="num" data-ce-foot-ra>—</td>
          <td class="num" data-ce-foot-global>100,00 %</td>
        </tr>
      </tfoot>
    </table>
  </div>
</div>

### Instrumentos de evaluación

| Instrumento | Descripción | Ficha |
| :--- | :--- | :---: |
| [**Pruebas objetivas**](instrumentos/pruebas-objetivas.md) | Pruebas prácticas individuales y supuestos técnicos evaluando los criterios oficiales del módulo | [Ver detalle](instrumentos/pruebas-objetivas.md) |
| [**Actividades entregables**](instrumentos/actividades-entregables.md) | Boletines prácticos, laboratorios reproducibles, informes técnicos y repositorios entregados en Aules/GitHub | [Ver detalle](instrumentos/actividades-entregables.md) |
| [**Observación directa**](instrumentos/observacion-directa.md) | Seguimiento continuo en el aula de la metodología de trabajo, seguridad, depuración y rigor técnico | [Ver detalle](instrumentos/observacion-directa.md) |
| [**Exposiciones y defensa**](instrumentos/exposiciones.md) | Defensa técnica oral y demostración en vivo de los resultados, arquitecturas y evidencias generadas | [Ver detalle](instrumentos/exposiciones.md) |

## Contacto del profesor

| Campo | Información |
| :--- | :--- |
| **Docente** | Miguel Ángel Tomás Amat |
| **Centro** | IES Poeta Paco Mollà (Petrer) |
| **Correo electrónico** | `migueltomas.informatica@iespacomolla.es` |
| **GitHub** | [github.com/migueltomasamat](https://github.com/migueltomasamat) |
| **Tutorías y avisos de grupo** | Consultar horarios y convocatorias actualizadas en **Aules** |
