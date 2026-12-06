# ProxyTable


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**vmess** | [**VMessSettings**](VMessSettings.md) |  | [optional] [default to undefined]
**vless** | [**VlessSettings**](VlessSettings.md) |  | [optional] [default to undefined]
**trojan** | [**TrojanSettings**](TrojanSettings.md) |  | [optional] [default to undefined]
**shadowsocks** | [**ShadowsocksSettings**](ShadowsocksSettings.md) |  | [optional] [default to undefined]
**wireguard** | [**WireGuardSettings**](WireGuardSettings.md) |  | [optional] [default to undefined]
**hysteria** | [**HysteriaSettings**](HysteriaSettings.md) |  | [optional] [default to undefined]
**masque** | [**MasqueSettings**](MasqueSettings.md) |  | [optional] [default to undefined]

## Example

```typescript
import { ProxyTable } from './api';

const instance: ProxyTable = {
    vmess,
    vless,
    trojan,
    shadowsocks,
    wireguard,
    hysteria,
    masque,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
