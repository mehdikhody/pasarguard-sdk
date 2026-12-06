# CleanupSettings

Automatic retention periods. ``None`` keeps the corresponding data indefinitely.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expired_users_retention_days** | **number** |  | [optional] [default to undefined]
**include_limited_users** | **boolean** |  | [optional] [default to false]
**usage_history_retention_days** | **number** |  | [optional] [default to undefined]
**node_stats_retention_days** | **number** |  | [optional] [default to undefined]
**usage_rollup_hourly_after_days** | **number** |  | [optional] [default to undefined]
**usage_rollup_half_day_after_days** | **number** |  | [optional] [default to undefined]
**usage_rollup_daily_after_days** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { CleanupSettings } from './api';

const instance: CleanupSettings = {
    expired_users_retention_days,
    include_limited_users,
    usage_history_retention_days,
    node_stats_retention_days,
    usage_rollup_hourly_after_days,
    usage_rollup_half_day_after_days,
    usage_rollup_daily_after_days,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
