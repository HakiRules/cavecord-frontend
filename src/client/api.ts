import { AuthenticationApi } from "./apis/AuthenticationApi";
import { ChannelsApi } from "./apis/ChannelsApi";
import { MessagesApi } from "./apis/MessagesApi";
import { ServersApi } from "./apis/ServersApi";
import { UsersApi } from "./apis/UsersApi";
import { Configuration } from "./runtime";

const apiBasePath = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const authMeQueryKey = ["auth", "me"] as const;

export const apiConfiguration = new Configuration({
  basePath: apiBasePath,
  credentials: "include",
});

export const authenticationApi = new AuthenticationApi(apiConfiguration);
export const channelsApi = new ChannelsApi(apiConfiguration);
export const messagesApi = new MessagesApi(apiConfiguration);
export const serversApi = new ServersApi(apiConfiguration);
export const usersApi = new UsersApi(apiConfiguration);
