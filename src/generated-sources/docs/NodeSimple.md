# NodeSimple

Lightweight node model with only id and name for performance.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**status** | [**NodeStatus**](NodeStatus.md) |  | [default to undefined]
**core_config_id** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { NodeSimple } from './api';

const instance: NodeSimple = {
    id,
    name,
    status,
    core_config_id,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
