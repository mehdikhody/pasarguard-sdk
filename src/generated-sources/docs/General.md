# General


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**default_method** | [**ShadowsocksMethods**](ShadowsocksMethods.md) |  | [optional] [default to undefined]
**on_hold_timeout_action** | [**OnHoldTimeoutAction**](OnHoldTimeoutAction.md) |  | [optional] [default to undefined]
**custom_variables** | [**Array&lt;CustomVariable&gt;**](CustomVariable.md) |  | [optional] [default to undefined]
**usage** | [**UsageSettings**](UsageSettings.md) |  | [optional] [default to undefined]
**node_health** | [**NodeHealthSettings**](NodeHealthSettings.md) |  | [optional] [default to undefined]
**stop_nodes_on_shutdown** | **boolean** |  | [optional] [default to true]

## Example

```typescript
import { General } from './api';

const instance: General = {
    default_method,
    on_hold_timeout_action,
    custom_variables,
    usage,
    node_health,
    stop_nodes_on_shutdown,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
