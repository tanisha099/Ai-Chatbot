import { use } from 'react';
import { useState ,useEffect} from 'react';
import { io } from "socket.io-client";
function App() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([
    
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = () => {
    if (input.trim() === '') return;

    const newMessages = [...messages, { text: input, sender: 'user' }];
    setMessages(newMessages);
    
    socket.emit("ai-message",input)
setInput('');
    // TODO: Add logic to get a response from the bot
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };
  useEffect(() => {
    let  socketInstance = io("http://localhost:3008");
    setSocket(socketInstance);
    socketInstance.on("ai-message-response",(data)=>{
      const botMessage = { text: data, sender: 'bot' };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    })
  }, []);

  return (
    <div className="flex flex-col h-screen bg-black  text-white">
      {/* Header */}
      <header className="bg-black p-2 text-center border-b  border-gray-700">
        <h1 className="text-2xl  font-bold">AI Chatbot</h1>
      </header>

      {/* Chat History */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="flex flex-col space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg shadow ${
                  message.sender === 'user'
                    ? 'bg-gray-700 text-white' // Outgoing message
                    : 'bg-gray-800 text-gray-300' // Incoming message
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-transparent border-t border-gray-700">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            
            placeholder="Type your message.."
            className="flex-1 p-2 bg-gray-800 border border-gray-600 rounded-l-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          <button
            onClick={handleSendMessage}
            className="px-4 py-2 bg-gray-700 text-white font-semibold rounded-r-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;