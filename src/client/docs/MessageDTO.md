
# MessageDTO


## Properties

Name | Type
------------ | -------------
`authorId` | string
`channelId` | string
`content` | string
`createdAt` | Date
`editedAt` | Date
`id` | string

## Example

```typescript
import type { MessageDTO } from ''

// TODO: Update the object below with actual values
const example = {
  "authorId": null,
  "channelId": null,
  "content": null,
  "createdAt": null,
  "editedAt": null,
  "id": null,
} satisfies MessageDTO

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MessageDTO
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


