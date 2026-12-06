# APIKeyCreateResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** |  | [default to undefined]
**note** | **string** |  | [optional] [default to undefined]
**permissions** | [**RolePermissions**](RolePermissions.md) |  | [optional] [default to undefined]
**inherit_permissions** | **boolean** |  | [optional] [default to true]
**expire_date** | **string** |  | [optional] [default to undefined]
**max_requests** | **number** |  | [optional] [default to undefined]
**delete_on_limit** | **boolean** |  | [optional] [default to false]
**id** | **number** |  | [default to undefined]
**admin_id** | **number** |  | [default to undefined]
**created_at** | **string** |  | [default to undefined]
**api_key_trimmed** | **string** |  | [default to undefined]
**revoked_at** | **string** |  | [optional] [default to undefined]
**status** | [**APIKeyStatus**](APIKeyStatus.md) |  | [optional] [default to undefined]
**is_expired** | **boolean** |  | [optional] [default to false]
**request_count** | **number** |  | [optional] [default to 0]
**api_key** | **string** |  | [default to undefined]

## Example

```typescript
import { APIKeyCreateResponse } from './api';

const instance: APIKeyCreateResponse = {
    name,
    note,
    permissions,
    inherit_permissions,
    expire_date,
    max_requests,
    delete_on_limit,
    id,
    admin_id,
    created_at,
    api_key_trimmed,
    revoked_at,
    status,
    is_expired,
    request_count,
    api_key,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
