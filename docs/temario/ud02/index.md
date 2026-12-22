---
hide:
  - navigation
---

# UD2 · Sincronización de escenas, objetos y scripts en motores de videojuegos

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA2](../../guia/resultados-aprendizaje/ra2.md)** (*Verifica la ejecución de motores de videojuegos comprobando los parámetros de configuración de la programación en red.*, **20 %** del módulo) cubriendo `CE2a`–`CE2g`.

---

## 1. Objetos, scripts y posicionamiento en red dentro del motor

Los motores modernos encapsulan la replicación mediante componentes dedicados:

- **`NetworkObject` (Unity) / `MultiplayerSpawner` (Godot):** asigna un identificador global único, define quién posee el objeto (*ownership*) y sincroniza su aparición (`Spawn`) y desaparición (`Despawn`) en la escena.
- **`NetworkBehaviour`:** permite escribir scripts en red diferenciando el código ejecutado por el servidor (`IsServer`), el propietario local (`IsOwner`) y el resto de observadores.
- **Componentes especializados:** `NetworkTransform` (sincronización configurable de posición, rotación y escala con interpolación y umbrales), `NetworkAnimator` y `NetworkRigidbody`.

<iframe class="anatomy-embed" src="../../assets/ud02/componentes-red-motor.html" loading="lazy"></iframe>

## 2. Variables sincronizadas y adaptación a diferentes conexiones

Las **`NetworkVariable<T>`** (o `MultiplayerSynchronizer`) replican estado automáticamente (salud, puntuación, inventario, estado de puerta), garantizando consistencia incluso para jugadores que se unen tarde (*late join*). Para ofrecer una experiencia fluida en fibra, Wi-Fi o redes móviles 4G/5G, el código debe adaptarse dinámicamente mediante **relevancia espacial (AOI)**, compresión, tasas de envío configurables y buffers de interpolación ajustables.

<iframe class="anatomy-embed" src="../../assets/ud02/adaptacion-calidad-conexion.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD2](../../ejercicios/ud02.md)
  - [Ejercicio 1 · Sincronización de objetos, transformaciones y variables en escena](../../ejercicios/ud02.md#ex1-escena-objetos-variables-red) (`CE2a`, `CE2b`, `CE2c`, `CE2d`, `CE2e`, `CE2f`)
  - [Ejercicio 2 · Adaptación y verificación bajo perfiles de red (Wi-Fi / 4G)](../../ejercicios/ud02.md#ex2-perfil-conexion-lag-simulado) (`CE2c`, `CE2g`)
- **Manual complementario:** [Configuración de Unity Netcode for GameObjects, Lobby y Relay](../../recursos/manuales/unity-netcode-lobby-relay.md)
- **Vídeo recomendado:** [UD2 · Sincronización de escenas, objetos y scripts en motores de videojuegos](../../recursos/videos.md#ud02-video)
