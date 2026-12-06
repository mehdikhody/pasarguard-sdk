# Subscription


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**url_prefix** | **string** |  | [optional] [default to '']
**update_interval** | **number** |  | [optional] [default to 12]
**support_url** | **string** |  | [optional] [default to 'https://t.me/']
**profile_title** | **string** |  | [optional] [default to 'Subscription']
**announce** | **string** |  | [optional] [default to '']
**announce_url** | **string** |  | [optional] [default to '']
**response_headers** | **{ [key: string]: any; }** |  | [optional] [default to undefined]
**header_placement** | [**HeaderPlacement**](HeaderPlacement.md) |  | [optional] [default to undefined]
**rules** | [**Array&lt;SubRule&gt;**](SubRule.md) |  | [default to undefined]
**manual_sub_request** | [**SubFormatEnable**](SubFormatEnable.md) |  | [optional] [default to undefined]
**applications** | [**Array&lt;Application&gt;**](Application.md) |  | [optional] [default to undefined]
**allow_browser_config** | **boolean** |  | [optional] [default to true]
**disable_sub_template** | **boolean** |  | [optional] [default to false]
**randomize_order** | **boolean** |  | [optional] [default to false]
**custom_variables** | [**Array&lt;CustomVariable&gt;**](CustomVariable.md) |  | [optional] [default to undefined]
**clients_limit** | **number** |  | [optional] [default to 10]

## Example

```typescript
import { Subscription } from './api';

const instance: Subscription = {
    url_prefix,
    update_interval,
    support_url,
    profile_title,
    announce,
    announce_url,
    response_headers,
    header_placement,
    rules,
    manual_sub_request,
    applications,
    allow_browser_config,
    disable_sub_template,
    randomize_order,
    custom_variables,
    clients_limit,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
