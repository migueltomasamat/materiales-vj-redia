---
hide:
  - navigation
---

# UD4 · Fundamentos de Inteligencia Artificial y aprendizaje por refuerzo en videojuegos

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA4](../../guia/resultados-aprendizaje/ra4.md)** (*Aplica conceptos básicos de inteligencia artificial en el diseño de videojuegos.*, **20 %** del módulo) cubriendo `CE4a`–`CE4e`.

---

## 1. Fundamentos de IA y aprendizaje computacional en videojuegos

En el desarrollo de videojuegos, el objetivo de la **Inteligencia Artificial** no es simplemente optimizar una función matemática, sino producir **comportamientos creíbles, legibles y divertidos**. Las técnicas fundamentales combinan:

- **IA simbólica/autoral:** máquinas de estados finitos (**FSM**), **árboles de comportamiento (Behavior Trees)**, planificación orientada a objetivos (**GOAP**) e **IA de utilidad**.
- **Aprendizaje computacional (ML):** análisis de telemetría de jugadores, detección de trampas (*anti-cheat*) y modelado del estilo de juego.

<iframe class="anatomy-embed" src="../../assets/ud04/ia-videojuegos-paradigmas.html" loading="lazy"></iframe>

## 2. Aprendizaje por refuerzo y entornos basados en el mundo real

El **aprendizaje por refuerzo (RL)** formaliza la interacción mediante un **Proceso de Decisión de Markov (MDP)** compuesto por **agente**, **entorno**, **estados/observaciones**, **acciones**, **función de recompensa** y **política** $\pi(a \mid s)$. Algoritmos como **PPO** o **SAC** entrenan agentes sobre motores con física realista (conducción, equilibrio bípedo, drones o bots tácticos), trasladando después las políticas entrenadas en formato ligero (`ONNX`) al videojuego final.

<iframe class="anatomy-embed" src="../../assets/ud04/elementos-rl-videojuego.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD4](../../ejercicios/ud04.md)
  - [Ejercicio 1 · Mapeo de técnicas de IA y RL a un videojuego completo](../../ejercicios/ud04.md#ex1-diseno-ia-bt-rl) (`CE4a`, `CE4b`, `CE4c`, `CE4d`, `CE4e`)
  - [Ejercicio 2 · Implementación de un agente Q-Learning en Python](../../ejercicios/ud04.md#ex2-simulacion-qlearning-grid) (`CE4b`, `CE4c`)
- **Manual complementario:** [Navegación NavMesh y entrenamiento con Unity ML-Agents](../../recursos/manuales/navmesh-mlagents-lab.md)
- **Vídeo recomendado:** [UD4 · Fundamentos de Inteligencia Artificial y aprendizaje por refuerzo en videojuegos](../../recursos/videos.md#ud04-video)
