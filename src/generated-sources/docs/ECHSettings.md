# ECHSettings

Per-client ECH settings stored together on a host.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**xray** | [**XrayECHSettings**](XrayECHSettings.md) |  | [optional] [default to undefined]
**mihomo** | [**ClientECHSettings**](ClientECHSettings.md) |  | [optional] [default to undefined]
**sing_box** | [**ClientECHSettings**](ClientECHSettings.md) |  | [optional] [default to undefined]

## Example

```typescript
import { ECHSettings } from './api';

const instance: ECHSettings = {
    xray,
    mihomo,
    sing_box,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
