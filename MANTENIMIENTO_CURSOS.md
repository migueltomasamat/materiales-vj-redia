# Mantenimiento curso a curso — Programación en red e inteligencia artificial (`5050`)

- **Motores y SDKs:** actualizar cada curso las versiones LTS de Unity (`Netcode for GameObjects`, `AI Navigation`, `ML-Agents`) y Godot 4 (`MultiplayerAPI`, `NavigationServer3D`).
- **Servicios de red:** verificar cuotas gratuitas o alternativas autoalojadas (Nakama, FishNet, ENet) para prácticas de matchmaking y relay.

- Verificar siempre la compilación limpia con `uvx zensical build --clean` y actualizar `VERSION`, `CHANGELOG.md`, `docs/versiones.md`, `docs/index.md` y `zensical.toml` al publicar nueva versión SemVer.
