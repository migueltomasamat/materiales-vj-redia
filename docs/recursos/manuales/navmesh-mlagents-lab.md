# Navegación NavMesh y entrenamiento con Unity ML-Agents

## Configuración de entorno ML-Agents

```bash
uv venv --python 3.10 .venv-mlagents
source .venv-mlagents/bin/activate
pip install mlagents
mlagents-learn config/agente.yaml --run-id=carrera_v1
```

## Estructura mínima de un `Agent`

```csharp
public class BotAgent : Agent
{
    public override void CollectObservations(VectorSensor sensor)
    {
        sensor.AddObservation(transform.localPosition);
        sensor.AddObservation(target.localPosition);
    }
    public override void OnActionReceived(ActionBuffers actions)
    {
        // Aplicar movimiento, recompensar acercamiento y penalizar colisión
    }
}
```

[&larr; Volver a Manuales prácticos](index.md)
