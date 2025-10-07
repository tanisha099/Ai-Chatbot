require('dotenv').config();
const app = require('./src/app');
const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require("./src/service/ai.service")

const httpServer = createServer(app);
const io = new Server(httpServer, { /* options */ });
//io means pura server and socket means single user
io.on("connection", (socket) => {
  // bulit connection, disconnection
  console.log("A User Connected")
  socket.on("disconnect",()=>{
    console.log("A user disconnected")
    
  })
  socket.on("ai-message",async (data) =>{

    const response = await generateResponse(data.prompt);
    console.log("AI Response:", response);
    socket.emit("ai-message-response",{response})
    
  })
});
httpServer.listen(3008,()=>{
    console.log('Server is running on port 3008')
})