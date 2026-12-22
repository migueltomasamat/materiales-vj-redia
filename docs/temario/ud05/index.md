---
hide:
  - navigation
---

# UD5 · Navegación autónoma (NavMesh), comportamientos complejos y ajuste dinámico de dificultad

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA5](../../guia/resultados-aprendizaje/ra5.md)** (*Identifica y relaciona elementos propios de la inteligencia artificial y el aprendizaje automático en el desarrollo de videojuegos.*, **20 %** del módulo) cubriendo `CE5a`–`CE5g`.

---

## 1. Navegación autónoma (NavMesh), evitación de obstáculos y comportamientos realistas

Para que los personajes se desplacen de forma autónoma y creíble por entornos 3D complejos, los motores integran **mallas de navegación (`NavMesh`)**:

- **Representación por áreas y costes:** distingue superficies transitables (asfalto, agua, zonas peligrosas) ponderando la búsqueda de caminos `A*`.
- **Obstáculos dinámicos y atajos:** `NavMeshObstacle` con *carving* en tiempo real para puertas o barricadas y `Off-Mesh Links` para saltos, escaleras o atajos tácticos.
- **Evitación local de colisiones y percepción:** algoritmos `RVO` para multitudes, conos de visión con *raycasting* y acoplamiento con animación física (*root motion*, cinemática inversa y *ragdolls*).

<iframe class="anatomy-embed" src="../../assets/ud05/navmesh-navegacion-autonoma.html" loading="lazy"></iframe>

## 2. Ajuste dinámico de dificultad (DDA) y escenarios de entrenamiento RL

Los **agentes de ajuste dinámico de dificultad (DDA)** observan métricas continuas del jugador (precisión, daño recibido, tiempo en sala) y regulan gradualmente la presión del juego para mantenerlo en la **zona de flujo** (*flow*). Paralelamente, los **escenarios de entrenamiento RL** (*Unity ML-Agents*) multiplican arenas en paralelo, aplican **curriculum learning** y refinan funciones de recompensa hasta exportar el modelo entrenado en formato `ONNX` directamente al motor.

<iframe class="anatomy-embed" src="../../assets/ud05/dda-entrenamiento-recompensas.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD5](../../ejercicios/ud05.md)
  - [Ejercicio 1 · Escena NavMesh con áreas ponderadas, atajos y evitación](../../ejercicios/ud05.md#ex1-navmesh-obstaculos-comportamiento) (`CE5a`, `CE5b`, `CE5c`, `CE5d`, `CE5e`)
  - [Ejercicio 2 · Agente DDA y escenario de entrenamiento con función de recompensas](../../ejercicios/ud05.md#ex2-dda-escenario-recompensas) (`CE5f`, `CE5g`)
- **Manual complementario:** [Navegación NavMesh y entrenamiento con Unity ML-Agents](../../recursos/manuales/navmesh-mlagents-lab.md)
- **Vídeo recomendado:** [UD5 · Navegación autónoma (NavMesh), comportamientos complejos y ajuste dinámico de dificultad](../../recursos/videos.md#ud05-video)
