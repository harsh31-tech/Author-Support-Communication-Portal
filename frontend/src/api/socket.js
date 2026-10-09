import { io } from "socket.io-client";

const socket = io(
  "https://author-support-communication-portal-d49t.onrender.com",
  {
    autoConnect: false,
    auth: (callback) => {
      callback({
        token: localStorage.getItem("token"),
      });
    },
  },
);

export default socket;
