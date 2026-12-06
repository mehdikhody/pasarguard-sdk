# CoreResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** |  | [default to undefined]
**config** | **{ [key: string]: any; }** |  | [default to undefined]
**type** | [**CoreType**](CoreType.md) |  | [optional] [default to undefined]
**exclude_inbound_tags** | **Set&lt;string&gt;** |  | [default to undefined]
**fallbacks_inbound_tags** | **Set&lt;string&gt;** |  | [default to undefined]
**id** | **number** |  | [default to undefined]
**sort_order** | **number** |  | [optional] [default to 0]
**created_at** | **string** |  | [default to undefined]

## Example

```typescript
import { CoreResponse } from './api';

const instance: CoreResponse = {
    name,
    config,
    type,
    exclude_inbound_tags,
    fallbacks_inbound_tags,
    id,
    sort_order,
    created_at,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
