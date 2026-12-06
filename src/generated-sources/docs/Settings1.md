# Settings1


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**client** | [**Array&lt;FinalMaskUdpHeaderCustomItem&gt;**](FinalMaskUdpHeaderCustomItem.md) |  | [optional] [default to undefined]
**server** | [**Array&lt;FinalMaskUdpHeaderCustomItem&gt;**](FinalMaskUdpHeaderCustomItem.md) |  | [optional] [default to undefined]
**password** | **string** |  | [optional] [default to undefined]
**ascii** | **string** |  | [optional] [default to undefined]
**customTable** | **string** |  | [optional] [default to undefined]
**customTables** | **Array&lt;string&gt;** |  | [optional] [default to undefined]
**paddingMin** | **number** |  | [optional] [default to undefined]
**paddingMax** | **number** |  | [optional] [default to undefined]
**domain** | **string** |  | [optional] [default to undefined]
**domains** | [**Array&lt;FinalMaskXdnsDomain&gt;**](FinalMaskXdnsDomain.md) |  | [optional] [default to undefined]
**resolvers** | [**Array&lt;FinalMaskXdnsResolver&gt;**](FinalMaskXdnsResolver.md) |  | [optional] [default to undefined]
**extraPoll** | **number** |  | [optional] [default to undefined]
**dgram** | **boolean** |  | [optional] [default to undefined]
**ips** | **Array&lt;string&gt;** |  | [optional] [default to undefined]
**reset** | [**Reset**](Reset.md) |  | [optional] [default to undefined]
**noise** | [**Array&lt;FinalMaskNoiseMaskItem&gt;**](FinalMaskNoiseMaskItem.md) |  | [optional] [default to undefined]
**packetSize** | **any** |  | [optional] [default to undefined]
**url** | [**Url**](Url.md) |  | [optional] [default to undefined]
**stunServers** | [**Stunservers**](Stunservers.md) |  | [optional] [default to undefined]
**tlsConfig** | [**Tlsconfig**](Tlsconfig.md) |  | [optional] [default to undefined]
**mode** | **string** |  | [default to undefined]
**interval** | **string** |  | [optional] [default to undefined]
**remoteIPs** | **Array&lt;string&gt;** |  | [optional] [default to undefined]
**remotePorts** | **string** |  | [optional] [default to undefined]
**header** | **string** |  | [optional] [default to undefined]
**value** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { Settings1 } from './api';

const instance: Settings1 = {
    client,
    server,
    password,
    ascii,
    customTable,
    customTables,
    paddingMin,
    paddingMax,
    domain,
    domains,
    resolvers,
    extraPoll,
    dgram,
    ips,
    reset,
    noise,
    packetSize,
    url,
    stunServers,
    tlsConfig,
    mode,
    interval,
    remoteIPs,
    remotePorts,
    header,
    value,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
