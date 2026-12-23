const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);
const cors = require("cors");
const PORT = process.env.PORT || 8800;
const API_URL =
  process.env.API_URL || "https://resume-builder-server-zw6x.onrender.com";

const io = new Server(server, {
  cors: {
    origin: [
      "https://resume-builder-f6311.web.app",
      "https://resume-builder-client-theta.vercel.app",
    ],
    methods: ["GET", "POST"],
  },
});

app.use(cors());

const apiGet = async (path, token) => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`API returned ${response.status}`);
  return response.json();
};

// Only logged-in users can connect. The API tells us who the token belongs to.
io.use(async (socket, next) => {
  try {
    const { token } = socket.handshake.auth;
    if (!token) throw new Error("no token");
    const user = await apiGet("/me", token);
    socket.data.userId = user._id;
    socket.data.chats = [];
    next();
  } catch (error) {
    next(new Error("unauthorized"));
  }
});

const sendOnlineUsers = () => {
  const ids = [...io.sockets.sockets.values()].map((s) => s.data.userId);
  io.emit(
    "get-users",
    [...new Set(ids)].map((userId) => ({ userId })),
  );
};

// Finds a chat the user belongs to, reloading their chats if it is a new one
const findChat = async (socket, chatId) => {
  const { userId } = socket.data;
  const find = () => socket.data.chats.find((chat) => chat._id === chatId);
  if (!find()) {
    socket.data.chats = await apiGet(
      `/admin/chat/${userId}`,
      socket.handshake.auth.token,
    );
  }
  return find();
};

io.on("connection", (socket) => {
  const { userId } = socket.data;
  // every tab the user has open joins the same room
  socket.join(userId);
  sendOnlineUsers();

  socket.on("disconnect", sendOnlineUsers);

  // send message to the other members of the chat only
  socket.on("send-message", async (data) => {
    try {
      const chat = await findChat(socket, data?.chatId);
      if (!chat) return;
      const receivers = chat.members.filter((id) => id !== userId);
      if (receivers.length === 0) return;
      io.to(receivers).emit("recived-message", {
        chatId: chat._id,
        senderId: userId,
        text: data.text,
      });
    } catch (error) {
      console.error("Could not deliver message:", error.message);
    }
  });
});

server.listen(PORT, () => {
  console.log("SERVER IS RUNNING");
});
