# NodeOutboundUsageStatsList

Usage per outbound tag; the key is the tag.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**period** | [**Period**](Period.md) |  | [optional] [default to undefined]
**start** | **string** |  | [default to undefined]
**end** | **string** |  | [default to undefined]
**stats** | **{ [key: string]: Array&lt;NodeUsageStat&gt;; }** |  | [default to undefined]

## Example

```typescript
import { NodeOutboundUsageStatsList } from './api';

const instance: NodeOutboundUsageStatsList = {
    period,
    start,
    end,
    stats,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
