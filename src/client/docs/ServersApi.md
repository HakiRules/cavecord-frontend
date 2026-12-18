# ServersApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**addServerMember**](ServersApi.md#addservermemberoperation) | **POST** /servers/{server_id}/members |  |
| [**createServer**](ServersApi.md#createserveroperation) | **POST** /servers |  |
| [**deleteServer**](ServersApi.md#deleteserver) | **DELETE** /servers/{server_id} |  |
| [**getServer**](ServersApi.md#getserver) | **GET** /servers/{server_id} |  |
| [**listServerMembers**](ServersApi.md#listservermembers) | **GET** /servers/{server_id}/members |  |
| [**listServers**](ServersApi.md#listservers) | **GET** /servers |  |
| [**removeServerMember**](ServersApi.md#removeservermember) | **DELETE** /servers/{server_id}/members/{target_user_id} |  |
| [**updateServer**](ServersApi.md#updateserveroperation) | **PATCH** /servers/{server_id} |  |



## addServerMember

> ServerMemberDTO addServerMember(serverId, addServerMemberRequest)



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { AddServerMemberOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // AddServerMemberRequest
    addServerMemberRequest: ...,
  } satisfies AddServerMemberOperationRequest;

  try {
    const data = await api.addServerMember(body);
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
| **addServerMemberRequest** | [AddServerMemberRequest](AddServerMemberRequest.md) |  | |

### Return type

[**ServerMemberDTO**](ServerMemberDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | User added as a server member |  -  |
| **401** | Authentication required |  -  |
| **403** | Only the owner can add members |  -  |
| **404** | Server or user not found |  -  |
| **409** | User is already a member |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createServer

> ServerDTO createServer(createServerRequest)



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { CreateServerOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  const body = {
    // CreateServerRequest
    createServerRequest: ...,
  } satisfies CreateServerOperationRequest;

  try {
    const data = await api.createServer(body);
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
| **createServerRequest** | [CreateServerRequest](CreateServerRequest.md) |  | |

### Return type

[**ServerDTO**](ServerDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Server created; creator becomes owner and member |  -  |
| **401** | Authentication required |  -  |
| **500** | Database error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteServer

> deleteServer(serverId)



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { DeleteServerRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies DeleteServerRequest;

  try {
    const data = await api.deleteServer(body);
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

`void` (Empty response body)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Server and its channels, messages, and memberships deleted |  -  |
| **401** | Authentication required |  -  |
| **403** | Only the owner can delete the server |  -  |
| **404** | Server not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getServer

> ServerDTO getServer(serverId)



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { GetServerRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies GetServerRequest;

  try {
    const data = await api.getServer(body);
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

[**ServerDTO**](ServerDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Server details |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a server member |  -  |
| **404** | Server not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listServerMembers

> Array&lt;ServerMemberDTO&gt; listServerMembers(serverId)



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { ListServerMembersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies ListServerMembersRequest;

  try {
    const data = await api.listServerMembers(body);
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

[**Array&lt;ServerMemberDTO&gt;**](ServerMemberDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Server members |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller is not a server member |  -  |
| **404** | Server not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listServers

> Array&lt;ServerDTO&gt; listServers()



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { ListServersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  try {
    const data = await api.listServers();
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

[**Array&lt;ServerDTO&gt;**](ServerDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Servers the current user belongs to |  -  |
| **401** | Authentication required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## removeServerMember

> removeServerMember(serverId, targetUserId)



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { RemoveServerMemberRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string | Member to remove; members may use their own user ID to leave
    targetUserId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies RemoveServerMemberRequest;

  try {
    const data = await api.removeServerMember(body);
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
| **targetUserId** | `string` | Member to remove; members may use their own user ID to leave | [Defaults to `undefined`] |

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
| **200** | Member removed or left the server |  -  |
| **401** | Authentication required |  -  |
| **403** | Caller cannot remove this member; server owners cannot leave |  -  |
| **404** | Server or membership not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateServer

> ServerDTO updateServer(serverId, updateServerRequest)



### Example

```ts
import {
  Configuration,
  ServersApi,
} from '';
import type { UpdateServerOperationRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: session_cookie
    apiKey: "YOUR API KEY",
  });
  const api = new ServersApi(config);

  const body = {
    // string | Server ID
    serverId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateServerRequest
    updateServerRequest: ...,
  } satisfies UpdateServerOperationRequest;

  try {
    const data = await api.updateServer(body);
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
| **updateServerRequest** | [UpdateServerRequest](UpdateServerRequest.md) |  | |

### Return type

[**ServerDTO**](ServerDTO.md)

### Authorization

[session_cookie](../README.md#session_cookie)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Server updated |  -  |
| **400** | No fields supplied |  -  |
| **401** | Authentication required |  -  |
| **403** | Only the owner can update the server |  -  |
| **404** | Server not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

