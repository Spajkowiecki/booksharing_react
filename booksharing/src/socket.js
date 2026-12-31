import { io } from "socket.io-client";

//JEDNO polaczenie Socket.IO na cala aplikacje
//bez adresu = ten sam adres co strona (lokalnie proxy vite -> 3000, na Renderze ten sam serwer)
//autoConnect: false -> lacze sie dopiero po zalogowaniu (AuthContext),
//bo backend i tak rozlacza kazdego bez sesji
//withCredentials: true -> wysyla cookie sesji (tak jak credentials: "include" w fetch)
export const socket = io({
  withCredentials: true,
  autoConnect: false,
});
