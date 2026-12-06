# FinalMaskNoiseMaskItem

Packet item of the UDP noise mask. Unlike header-custom items, it also accepts exp, a packet template.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **string** |  | [optional] [default to undefined]
**packet** | [**Packet**](Packet.md) |  | [optional] [default to undefined]
**delay** | [**Delay**](Delay.md) |  | [optional] [default to undefined]
**rand** | [**Rand**](Rand.md) |  | [optional] [default to undefined]
**randRange** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { FinalMaskNoiseMaskItem } from './api';

const instance: FinalMaskNoiseMaskItem = {
    type,
    packet,
    delay,
    rand,
    randRange,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
