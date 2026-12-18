
# ChannelDTO


## Properties

Name | Type
------------ | -------------
`channelType` | [ChannelType](ChannelType.md)
`createdAt` | Date
`id` | string
`name` | string
`position` | number
`serverId` | string

## Example

```typescript
import type { ChannelDTO } from ''

// TODO: Update the object below with actual values
const example = {
  "channelType": null,
  "createdAt": null,
  "id": null,
  "name": null,
  "position": null,
  "serverId": null,
} satisfies ChannelDTO

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ChannelDTO
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


