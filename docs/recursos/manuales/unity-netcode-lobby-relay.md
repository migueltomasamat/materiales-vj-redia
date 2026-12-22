# Configuración de Unity Netcode for GameObjects, Lobby y Relay

## Componentes base en Unity 6

1. Instala `com.unity.netcode.gameobjects`, `com.unity.services.lobby` y `com.unity.services.relay` desde Package Manager.
2. Añade un `NetworkManager` con transporte `UnityTransport` (UDP).
3. Adjunta `NetworkObject` a cada prefab replicable y `NetworkTransform` para sincronizar posición/rotación con interpolación.

```csharp
using Unity.Netcode;
using UnityEngine;

public class PlayerState : NetworkBehaviour
{
    public NetworkVariable<int> Score = new(0, NetworkVariableReadPermission.Everyone, NetworkVariableWritePermission.Server);

    [Rpc(SendTo.Server)]
    public void RequestJumpServerRpc()
    {
        NotifyJumpClientRpc(OwnerClientId);
    }

    [Rpc(SendTo.ClientsAndHost)]
    private void NotifyJumpClientRpc(ulong playerId)
    {
        Debug.Log($"Jugador {playerId} saltó");
    }
}
```

[&larr; Volver a Manuales prácticos](index.md)
