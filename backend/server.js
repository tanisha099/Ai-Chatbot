require('dotenv').config();
const app = require('./src/app');
const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require("./src/service/ai.service")

const httpServer = createServer(app);
const io = new Server(httpServer, { 
  cors:{
    origin:"http://localhost:5173",
  }
});

const chatHistory = [

]
//io means pura server and socket means single user
io.on("connection", (socket) => {
  // bulit connection, disconnection
  console.log("A User Connected")
  socket.on("disconnect",()=>{
    console.log("A user disconnected")
    
  })
  socket.on("ai-message",async (data) =>{
    chatHistory.push({
      role: "user",
      parts: [{ text:data }]
    });
    const chats = await generateResponse(chatHistory);
   chatHistory.push({
    role:"model",
    parts: [{text:chats}]
   });
    // on = listner , emit = event fire krna 
    socket.emit("ai-message-response",chats)
    
  })
});
httpServer.listen(3008,()=>{
    console.log('Server is running on port 3008')
})