# ChannelsApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**addChannelParticipant**](ChannelsApi.md#addchannelparticipantoperation) | **POST** /channels/{channel_id}/participants |  |
| [**createDirectMessage**](ChannelsApi.md#createdirectmessageoperation) | **POST** /channels/direct-messages |  |
| [**createServerChannel**](ChannelsApi.md#createserverchanneloperation) | **POST** /servers/{server_id}/channels |  |
| [**deleteServerChannel**](ChannelsApi.md#deleteserverchannel) | **DELETE** /servers/{server_id}/channels/{channel_id} |  |
| [**getChannel**](ChannelsApi.md#getchannel) | **GET** /channels/{channel_id} |  |
| [**getServerChannel**](ChannelsApi.md#getserverchannel) | **GET** /servers/{server_id}/channels/{channel_id} |  |
| [**leaveChannel**](ChannelsApi.md#leavechannel) | **DELETE** /channels/{channel_id}/participants/me |  |
| [**listChannelParticipants**](ChannelsApi.md#listchannelparticipants) | **GET** /channels/{channel_id}/participants |  |
| [**listChannels**](ChannelsApi.md#listchannels) | **GET** /channels |  |
| [**listServerChannels**](ChannelsApi.md#listserverchannels) | **GET** /servers/{server_id}/channels |  |
| [**updateServerChannel**](ChannelsApi.md#updateserverchanneloperation) | **PATCH** /servers/{server_id}/channels/{channel_id} |  |



## addChannelParticipant

> ChannelParticipantDTO addChannelParticipant(channelId, addChannelParticipantRequest)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { AddChannelParticipantOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | Group DM channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // AddChannelParticipantRequest
    addChannelParticipantRequest: ...,
  } satisfies AddChannelParticipantOperationRequest;

  try {
    const data = await api.addChannelParticipant(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **channelId** | `string` | Group DM channel ID | [Defaults to `undefined`] |
| **addChannelParticipantRequest** | [AddChannelParticipantRequest](AddChannelParticipantRequest.md) |  | |

### Return type

[**ChannelParticipantDTO**](ChannelParticipantDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Participant added; a direct DM is promoted to a group DM |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a DM participant |  -  |
| **404** | Channel or user not found |  -  |
| **409** | User is already a participant |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createDirectMessage

> ChannelDTO createDirectMessage(createDirectMessageRequest)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { CreateDirectMessageOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // CreateDirectMessageRequest
    createDirectMessageRequest: ...,
  } satisfies CreateDirectMessageOperationRequest;

  try {
    const data = await api.createDirectMessage(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **createDirectMessageRequest** | [CreateDirectMessageRequest](CreateDirectMessageRequest.md) |  | |

### Return type

[**ChannelDTO**](ChannelDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | DM or group DM created; current user is added automatically |  -  |
| **400** | Participant list is empty, duplicated, or includes current user |  -  |
| **401** | Authentication required |  -  |
| **404** | A participant user was not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createServerChannel

> ChannelDTO createServerChannel(serverId, createServerChannelRequest)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { CreateServerChannelOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // CreateServerChannelRequest
    createServerChannelRequest: ...,
  } satisfies CreateServerChannelOperationRequest;

  try {
    const data = await api.createServerChannel(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **serverId** | `string` | Server ID | [Defaults to `undefined`] |
| **createServerChannelRequest** | [CreateServerChannelRequest](CreateServerChannelRequest.md) |  | |

### Return type

[**ChannelDTO**](ChannelDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Text or voice channel created |  -  |
| **400** | Server channels must have type text or voice |  -  |
| **401** | Authentication required |  -  |
| **403** | Only the owner can create channels |  -  |
| **404** | Server not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteServerChannel

> deleteServerChannel(serverId, channelId)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { DeleteServerChannelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies DeleteServerChannelRequest;

  try {
    const data = await api.deleteServerChannel(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **serverId** | `string` | Server ID | [Defaults to `undefined`] |
| **channelId** | `string` | Channel ID | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Channel and its messages deleted |  -  |
| **401** | Authentication required |  -  |
| **403** | Only the owner can delete channels |  -  |
| **404** | Server or channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getChannel

> ChannelDTO getChannel(channelId)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { GetChannelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies GetChannelRequest;

  try {
    const data = await api.getChannel(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **channelId** | `string` | Channel ID | [Defaults to `undefined`] |

### Return type

[**ChannelDTO**](ChannelDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Channel details |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller cannot access this channel |  -  |
| **404** | Channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getServerChannel

> ChannelDTO getServerChannel(serverId, channelId)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { GetServerChannelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies GetServerChannelRequest;

  try {
    const data = await api.getServerChannel(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **serverId** | `string` | Server ID | [Defaults to `undefined`] |
| **channelId** | `string` | Channel ID | [Defaults to `undefined`] |

### Return type

[**ChannelDTO**](ChannelDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Channel details |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a server member |  -  |
| **404** | Server or channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## leaveChannel

> leaveChannel(channelId)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { LeaveChannelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | DM channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies LeaveChannelRequest;

  try {
    const data = await api.leaveChannel(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **channelId** | `string` | DM channel ID | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current user left the DM |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a DM participant |  -  |
| **404** | Channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listChannelParticipants

> Array&lt;ChannelParticipantDTO&gt; listChannelParticipants(channelId)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { ListChannelParticipantsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | DM channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ListChannelParticipantsRequest;

  try {
    const data = await api.listChannelParticipants(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **channelId** | `string` | DM channel ID | [Defaults to `undefined`] |

### Return type

[**Array&lt;ChannelParticipantDTO&gt;**](ChannelParticipantDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | DM participants |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a participant or this is not a DM |  -  |
| **404** | Channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listChannels

> Array&lt;ChannelDTO&gt; listChannels()



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { ListChannelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  try {
    const data = await api.listChannels();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Array&lt;ChannelDTO&gt;**](ChannelDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Channels accessible to the current user |  -  |
| **401** | Authentication required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listServerChannels

> Array&lt;ChannelDTO&gt; listServerChannels(serverId)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { ListServerChannelsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ListServerChannelsRequest;

  try {
    const data = await api.listServerChannels(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **serverId** | `string` | Server ID | [Defaults to `undefined`] |

### Return type

[**Array&lt;ChannelDTO&gt;**](ChannelDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Channels in the server |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a server member |  -  |
| **404** | Server not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateServerChannel

> ChannelDTO updateServerChannel(serverId, channelId, updateServerChannelRequest)



### Example

```ts
import {
  Configuration,
  ChannelsApi,
} from '';
import type { UpdateServerChannelOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ChannelsApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateServerChannelRequest
    updateServerChannelRequest: ...,
  } satisfies UpdateServerChannelOperationRequest;

  try {
    const data = await api.updateServerChannel(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **serverId** | `string` | Server ID | [Defaults to `undefined`] |
| **channelId** | `string` | Channel ID | [Defaults to `undefined`] |
| **updateServerChannelRequest** | [UpdateServerChannelRequest](UpdateServerChannelRequest.md) |  | |

### Return type

[**ChannelDTO**](ChannelDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Channel updated |  -  |
| **400** | No fields supplied |  -  |
| **401** | Authentication required |  -  |
| **403** | Only the owner can update channels |  -  |
| **404** | Server or channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

