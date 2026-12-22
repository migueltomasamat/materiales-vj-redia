---
hide:
  - navigation
---

# UD1 · Arquitectura cliente-servidor y fundamentos de programación en red

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA1](../../guia/resultados-aprendizaje/ra1.md)** (*Desarrolla videojuegos multijugador identificando y relacionando los fundamentos de programación en red cliente-servidor.*, **20 %** del módulo) cubriendo `CE1a`–`CE1h`.

---

## 1. Arquitectura cliente-servidor, estado de red y modo Host

En videojuegos multijugador en tiempo real, la arquitectura **cliente-servidor autoritativa** es el estándar industrial: el servidor mantiene la simulación verdadera (*source of truth*) y valida las intenciones recibidas, mientras los clientes renderizan la escena y envían entradas. Para ahorrar infraestructura en sesiones pequeñas se utiliza el modo **Host-Client** (un jugador actúa simultáneamente como servidor y cliente local). El **administrador de red** (`NetworkManager` en Unity, `MultiplayerAPI` en Godot) controla el arranque, las conexiones/desconexiones y el ciclo de vida de los jugadores.

<iframe class="anatomy-embed" src="../../assets/ud01/arquitectura-cliente-servidor-vj.html" loading="lazy"></iframe>

## 2. Serialización, mensajes, RPCs y diseño del modelo cliente

Para mantener baja latencia sobre UDP, los datos se empaquetan con **serializadores binarios** compactos, distinguiendo tres mecanismos de comunicación:

- **Mensajes personalizados:** tramas de propósito general (fiables o no fiables).
- **Comandos cliente → servidor (`ServerRpc`):** solicitudes de acción del jugador que el servidor valida.
- **Procedimientos remotos y eventos servidor → clientes (`ClientRpc` / eventos):** difusión de efectos, rondas o cambios de estado.

El **modelo cliente** combina **predicción local** (para eliminar el retardo percibido en el propio jugador), **reconciliación** con el estado del servidor e **interpolación** de entidades remotas.

<iframe class="anatomy-embed" src="../../assets/ud01/serializacion-prediccion-cliente.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD1](../../ejercicios/ud01.md)
  - [Ejercicio 1 · Escena multijugador Host-Client con serialización y RPCs](../../ejercicios/ud01.md#ex1-prototipo-host-rpc-serializacion) (`CE1a`, `CE1b`, `CE1c`, `CE1d`, `CE1e`, `CE1f`, `CE1g`)
  - [Ejercicio 2 · Diseño del modelo cliente y estimación de ancho de banda](../../ejercicios/ud01.md#ex2-modelo-cliente-prediccion) (`CE1c`, `CE1h`)
- **Manual complementario:** [Configuración de Unity Netcode for GameObjects, Lobby y Relay](../../recursos/manuales/unity-netcode-lobby-relay.md)
- **Vídeo recomendado:** [UD1 · Arquitectura cliente-servidor y fundamentos de programación en red](../../recursos/videos.md#ud01-video)
