# PasskeysApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**adminPasskeyRegisterOptions**](#adminpasskeyregisteroptions) | **POST** /api/admin/passkey/admins/{admin_id}/register/options | Admin Passkey Register Options|
|[**adminPasskeyRegisterVerify**](#adminpasskeyregisterverify) | **POST** /api/admin/passkey/admins/{admin_id}/register/verify | Admin Passkey Register Verify|
|[**deleteAdminPasskey**](#deleteadminpasskey) | **DELETE** /api/admin/passkey/admins/{admin_id}/{passkey_id} | Delete Admin Passkey|
|[**deletePasskey**](#deletepasskey) | **DELETE** /api/admin/passkey/{passkey_id} | Delete Passkey|
|[**listAdminPasskeys**](#listadminpasskeys) | **GET** /api/admin/passkey/admins/{admin_id} | List Admin Passkeys|
|[**listPasskeys**](#listpasskeys) | **GET** /api/admin/passkey | List Passkeys|
|[**passkeyLoginOptions**](#passkeyloginoptions) | **POST** /api/admin/passkey/login/options | Passkey Login Options|
|[**passkeyLoginVerify**](#passkeyloginverify) | **POST** /api/admin/passkey/login/verify | Passkey Login Verify|
|[**passkeyRegisterOptions**](#passkeyregisteroptions) | **POST** /api/admin/passkey/register/options | Passkey Register Options|
|[**passkeyRegisterVerify**](#passkeyregisterverify) | **POST** /api/admin/passkey/register/verify | Passkey Register Verify|

# **adminPasskeyRegisterOptions**
> any adminPasskeyRegisterOptions()


### Example

```typescript
import {
    PasskeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let adminId: number; // (default to undefined)

const { status, data } = await apiInstance.adminPasskeyRegisterOptions(
    adminId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminId** | [**number**] |  | defaults to undefined|


### Return type

**any**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **adminPasskeyRegisterVerify**
> any adminPasskeyRegisterVerify(passkeyRegistrationRequest)


### Example

```typescript
import {
    PasskeysApi,
    Configuration,
    PasskeyRegistrationRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let adminId: number; // (default to undefined)
let passkeyRegistrationRequest: PasskeyRegistrationRequest; //

const { status, data } = await apiInstance.adminPasskeyRegisterVerify(
    adminId,
    passkeyRegistrationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **passkeyRegistrationRequest** | **PasskeyRegistrationRequest**|  | |
| **adminId** | [**number**] |  | defaults to undefined|


### Return type

**any**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deleteAdminPasskey**
> any deleteAdminPasskey()


### Example

```typescript
import {
    PasskeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let adminId: number; // (default to undefined)
let passkeyId: number; // (default to undefined)

const { status, data } = await apiInstance.deleteAdminPasskey(
    adminId,
    passkeyId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminId** | [**number**] |  | defaults to undefined|
| **passkeyId** | [**number**] |  | defaults to undefined|


### Return type

**any**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deletePasskey**
> any deletePasskey()


### Example

```typescript
import {
    PasskeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let passkeyId: number; // (default to undefined)

const { status, data } = await apiInstance.deletePasskey(
    passkeyId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **passkeyId** | [**number**] |  | defaults to undefined|


### Return type

**any**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listAdminPasskeys**
> Array<PasskeyInfo> listAdminPasskeys()


### Example

```typescript
import {
    PasskeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let adminId: number; // (default to undefined)

const { status, data } = await apiInstance.listAdminPasskeys(
    adminId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminId** | [**number**] |  | defaults to undefined|


### Return type

**Array<PasskeyInfo>**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listPasskeys**
> Array<PasskeyInfo> listPasskeys()


### Example

```typescript
import {
    PasskeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

const { status, data } = await apiInstance.listPasskeys();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<PasskeyInfo>**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **passkeyLoginOptions**
> any passkeyLoginOptions(passkeyOptionsRequest)


### Example

```typescript
import {
    PasskeysApi,
    Configuration,
    PasskeyOptionsRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let passkeyOptionsRequest: PasskeyOptionsRequest; //

const { status, data } = await apiInstance.passkeyLoginOptions(
    passkeyOptionsRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **passkeyOptionsRequest** | **PasskeyOptionsRequest**|  | |


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **passkeyLoginVerify**
> Token passkeyLoginVerify(passkeyAuthenticationRequest)


### Example

```typescript
import {
    PasskeysApi,
    Configuration,
    PasskeyAuthenticationRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let passkeyAuthenticationRequest: PasskeyAuthenticationRequest; //

const { status, data } = await apiInstance.passkeyLoginVerify(
    passkeyAuthenticationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **passkeyAuthenticationRequest** | **PasskeyAuthenticationRequest**|  | |


### Return type

**Token**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **passkeyRegisterOptions**
> any passkeyRegisterOptions()


### Example

```typescript
import {
    PasskeysApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

const { status, data } = await apiInstance.passkeyRegisterOptions();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**any**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **passkeyRegisterVerify**
> any passkeyRegisterVerify(passkeyRegistrationRequest)


### Example

```typescript
import {
    PasskeysApi,
    Configuration,
    PasskeyRegistrationRequest
} from './api';

const configuration = new Configuration();
const apiInstance = new PasskeysApi(configuration);

let passkeyRegistrationRequest: PasskeyRegistrationRequest; //

const { status, data } = await apiInstance.passkeyRegisterVerify(
    passkeyRegistrationRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **passkeyRegistrationRequest** | **PasskeyRegistrationRequest**|  | |


### Return type

**any**

### Authorization

[OAuth2PasswordBearer](../README.md#OAuth2PasswordBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Successful Response |  -  |
|**422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

