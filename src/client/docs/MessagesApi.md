# MessagesApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createChannelMessage**](MessagesApi.md#createchannelmessageoperation) | **POST** /channels/{channel_id}/messages |  |
| [**createServerMessage**](MessagesApi.md#createservermessage) | **POST** /servers/{server_id}/channels/{channel_id}/messages |  |
| [**deleteChannelMessage**](MessagesApi.md#deletechannelmessage) | **DELETE** /channels/{channel_id}/messages/{message_id} |  |
| [**getChannelMessage**](MessagesApi.md#getchannelmessage) | **GET** /channels/{channel_id}/messages/{message_id} |  |
| [**listChannelMessages**](MessagesApi.md#listchannelmessages) | **GET** /channels/{channel_id}/messages |  |
| [**updateChannelMessage**](MessagesApi.md#updatechannelmessageoperation) | **PATCH** /channels/{channel_id}/messages/{message_id} |  |



## createChannelMessage

> ChannelMessageDTO createChannelMessage(channelId, createChannelMessageRequest)



### Example

```ts
import {
  Configuration,
  MessagesApi,
} from '';
import type { CreateChannelMessageOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new MessagesApi(config);

  const body = {
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // CreateChannelMessageRequest
    createChannelMessageRequest: ...,
  } satisfies CreateChannelMessageOperationRequest;

  try {
    const data = await api.createChannelMessage(body);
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
| **createChannelMessageRequest** | [CreateChannelMessageRequest](CreateChannelMessageRequest.md) |  | |

### Return type

[**ChannelMessageDTO**](ChannelMessageDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Message created by the authenticated user |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller cannot access this channel |  -  |
| **404** | Channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createServerMessage

> MessageDTO createServerMessage(serverId, channelId, createMessageRequest)



### Example

```ts
import {
  Configuration,
  MessagesApi,
} from '';
import type { CreateServerMessageRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new MessagesApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // CreateMessageRequest
    createMessageRequest: ...,
  } satisfies CreateServerMessageRequest;

  try {
    const data = await api.createServerMessage(body);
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
| **createMessageRequest** | [CreateMessageRequest](CreateMessageRequest.md) |  | |

### Return type

[**MessageDTO**](MessageDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Message created by the authenticated member |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a server member |  -  |
| **404** | Server or channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteChannelMessage

> deleteChannelMessage(channelId, messageId)



### Example

```ts
import {
  Configuration,
  MessagesApi,
} from '';
import type { DeleteChannelMessageRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new MessagesApi(config);

  const body = {
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Message ID
    messageId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies DeleteChannelMessageRequest;

  try {
    const data = await api.deleteChannelMessage(body);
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
| **messageId** | `string` | Message ID | [Defaults to `undefined`] |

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
| **200** | Message deleted by its author or the server owner |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller cannot delete this message |  -  |
| **404** | Channel or message not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getChannelMessage

> ChannelMessageDTO getChannelMessage(channelId, messageId)



### Example

```ts
import {
  Configuration,
  MessagesApi,
} from '';
import type { GetChannelMessageRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new MessagesApi(config);

  const body = {
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Message ID
    messageId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies GetChannelMessageRequest;

  try {
    const data = await api.getChannelMessage(body);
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
| **messageId** | `string` | Message ID | [Defaults to `undefined`] |

### Return type

[**ChannelMessageDTO**](ChannelMessageDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Message details |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller cannot access this channel |  -  |
| **404** | Channel or message not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listChannelMessages

> Array&lt;ChannelMessageDTO&gt; listChannelMessages(channelId)



### Example

```ts
import {
  Configuration,
  MessagesApi,
} from '';
import type { ListChannelMessagesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new MessagesApi(config);

  const body = {
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ListChannelMessagesRequest;

  try {
    const data = await api.listChannelMessages(body);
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

[**Array&lt;ChannelMessageDTO&gt;**](ChannelMessageDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Messages in the channel, oldest first |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller cannot access this channel |  -  |
| **404** | Channel not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateChannelMessage

> ChannelMessageDTO updateChannelMessage(channelId, messageId, updateChannelMessageRequest)



### Example

```ts
import {
  Configuration,
  MessagesApi,
} from '';
import type { UpdateChannelMessageOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new MessagesApi(config);

  const body = {
    // string | Channel ID
    channelId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Message ID
    messageId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateChannelMessageRequest
    updateChannelMessageRequest: ...,
  } satisfies UpdateChannelMessageOperationRequest;

  try {
    const data = await api.updateChannelMessage(body);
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
| **messageId** | `string` | Message ID | [Defaults to `undefined`] |
| **updateChannelMessageRequest** | [UpdateChannelMessageRequest](UpdateChannelMessageRequest.md) |  | |

### Return type

[**ChannelMessageDTO**](ChannelMessageDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Message updated by its author |  -  |
| **401** | Authentication required |  -  |
| **403** | Only the message author can edit it |  -  |
| **404** | Channel or message not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

