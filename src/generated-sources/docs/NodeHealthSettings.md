# NodeHealthSettings


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**fail_threshold** | **number** |  | [optional] [default to 3]
**recover_threshold** | **number** |  | [optional] [default to 2]
**probe_timeout** | **number** |  | [optional] [default to 5]
**max_backoff** | **number** |  | [optional] [default to 60]

## Example

```typescript
import { NodeHealthSettings } from './api';

const instance: NodeHealthSettings = {
    fail_threshold,
    recover_threshold,
    probe_timeout,
    max_backoff,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
