
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Search, Phone, Video, MoreVertical } from "lucide-react";

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  status: "online" | "offline";
}

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState<string>("1");
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [conversations] = useState<Conversation[]>([
    {
      id: "1",
      name: "Ana Costa",
      avatar: "",
      lastMessage: "Oi! Como está o projeto?",
      timestamp: "14:30",
      unread: 2,
      status: "online"
    },
    {
      id: "2",
      name: "Carlos Lima",
      avatar: "",
      lastMessage: "Obrigado pela ajuda!",
      timestamp: "12:15",
      unread: 0,
      status: "offline"
    },
    {
      id: "3",
      name: "Beatriz Silva",
      avatar: "",
      lastMessage: "Vamos marcar uma call?",
      timestamp: "10:45",
      unread: 1,
      status: "online"
    }
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "Ana Costa",
      content: "Oi! Como está o projeto?",
      timestamp: "14:30",
      isOwn: false
    },
    {
      id: "2",
      sender: "Você",
      content: "Está indo bem! Acabei de terminar o componente principal.",
      timestamp: "14:32",
      isOwn: true
    },
    {
      id: "3",
      sender: "Ana Costa",
      content: "Que legal! Posso dar uma olhada?",
      timestamp: "14:33",
      isOwn: false
    }
  ]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      sender: "Você",
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true
    };

    setMessages([...messages, message]);
    setNewMessage("");
  };

  const selectedConv = conversations.find(c => c.id === selectedConversation);
  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-8rem)] max-w-7xl mx-auto gap-6">
      {/* Conversations List */}
      <div className="w-80 glass-morphism-dark border border-white/10 rounded-lg flex flex-col">
        <div className="p-4 border-b border-white/10">
          <h2 className="text-xl font-semibold text-white mb-4">Mensagens</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar conversas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation.id)}
              className={`p-4 border-b border-white/5 cursor-pointer transition-colors hover:bg-white/5 ${
                selectedConversation === conversation.id ? "bg-discord-primary/20" : ""
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={conversation.avatar} />
                    <AvatarFallback className="bg-discord-primary text-white">
                      {conversation.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-discord-darker ${
                    conversation.status === "online" ? "bg-discord-green" : "bg-gray-500"
                  }`}></div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-white truncate">{conversation.name}</h3>
                    <span className="text-gray-400 text-xs">{conversation.timestamp}</span>
                  </div>
                  <p className="text-gray-400 text-sm truncate">{conversation.lastMessage}</p>
                </div>
                
                {conversation.unread > 0 && (
                  <div className="bg-discord-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {conversation.unread}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-morphism-dark border border-white/10 rounded-lg flex flex-col">
        {selectedConv && (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={selectedConv.avatar} />
                  <AvatarFallback className="bg-discord-primary text-white">
                    {selectedConv.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-white">{selectedConv.name}</h3>
                  <p className="text-gray-400 text-sm capitalize">{selectedConv.status}</p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.isOwn
                      ? "bg-discord-primary text-white"
                      : "bg-discord-darkest text-gray-200"
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.isOwn ? "text-blue-100" : "text-gray-400"
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex space-x-4">
                <Input
                  placeholder="Digite sua mensagem..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1 bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500"
                />
                <Button onClick={handleSendMessage} className="btn-primary">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Messages;
