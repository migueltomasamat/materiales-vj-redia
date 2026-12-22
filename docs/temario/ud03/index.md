---
hide:
  - navigation
---

# UD3 · Servicios en línea: matchmaking, salas (lobbies) y servidores Relay

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA3](../../guia/resultados-aprendizaje/ra3.md)** (*Diseña y desarrolla partidas utilizando procedimientos de servicios de internet para videojuegos en línea.*, **20 %** del módulo) cubriendo `CE3a`–`CE3e`.

---

## 1. Servicios de partidas, publicidad y listas de salas (Lobbies)

Para jugar a través de Internet sin conocer direcciones IP manuales se requiere una capa de **servicios en línea**:

1. **Creación y establecimiento de partidas:** reserva de sesión con metadatos (mapa, modo, versión, número máximo de jugadores).
2. **Publicidad y mantenimiento (*heartbeat*):** anuncio periódico de la sala activa para que aparezca en el explorador de partidas y expire automáticamente si el host se desconecta.
3. **Listado, filtrado y unión:** consulta paginada de salas disponibles por región/modo y unión pública o por código privado.

<iframe class="anatomy-embed" src="../../assets/ud03/flujo-lobby-relay.html" loading="lazy"></iframe>

## 2. Servidores de retransmisión (Relay) y enrutamiento de mensajes

Los routers domésticos aplican **NAT** y cortafuegos que impiden conexiones entrantes directas. Un **servidor Relay** (como Unity Relay, Steam Datagram Relay o Nakama/TURN) actúa como intermediario cifrado (`DTLS/UDP`): el host y los clientes abren conexiones salientes hacia el Relay usando un código de sesión (`joinCode`), ocultando sus IPs reales y permitiendo el **enrutamiento selectivo** (*broadcast*, *multicast* por equipo y *unicast* privado) entre participantes.

<iframe class="anatomy-embed" src="../../assets/ud03/enrutamiento-mensajes-sala.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD3](../../ejercicios/ud03.md)
  - [Ejercicio 1 · Diseño e implementación de flujo Lobby + Relay](../../ejercicios/ud03.md#ex1-sistema-lobby-relay) (`CE3a`, `CE3b`, `CE3c`, `CE3d`)
  - [Ejercicio 2 · Enrutamiento de mensajes por equipo, zona y jugador individual](../../ejercicios/ud03.md#ex2-enrutado-equipos-seguridad) (`CE3d`, `CE3e`)
- **Manual complementario:** [Configuración de Unity Netcode for GameObjects, Lobby y Relay](../../recursos/manuales/unity-netcode-lobby-relay.md)
- **Vídeo recomendado:** [UD3 · Servicios en línea: matchmaking, salas (lobbies) y servidores Relay](../../recursos/videos.md#ud03-video)
