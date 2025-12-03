import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, UserPlus, Check, X, MessageCircle } from "lucide-react";

interface Friend {
  id: string;
  name: string;
  email: string;
  avatar: string;
  status: "online" | "offline";
}

interface FriendRequest {
  id: string;
  name: string;
  email: string;
  avatar: string;
  type: "sent" | "received";
}

const AddFriends = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [friends] = useState<Friend[]>([
    { id: "1", name: "Ana Costa", email: "ana@email.com", avatar: "", status: "online" },
    { id: "2", name: "Carlos Lima", email: "carlos@email.com", avatar: "", status: "offline" },
    { id: "3", name: "Beatriz Silva", email: "beatriz@email.com", avatar: "", status: "online" },
  ]);

  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([
    { id: "1", name: "Pedro Santos", email: "pedro@email.com", avatar: "", type: "received" },
    { id: "2", name: "Lucia Oliveira", email: "lucia@email.com", avatar: "", type: "sent" },
  ]);

  const handleAcceptRequest = (requestId: string) => {
    setFriendRequests(prev => prev.filter(req => req.id !== requestId));
  };

  const handleRejectRequest = (requestId: string) => {
    setFriendRequests(prev => prev.filter(req => req.id !== requestId));
  };

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    friend.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-poppins font-bold text-white mb-2">Adicionar Amigos</h1>
        <p className="text-gray-400">Conecte-se com outros desenvolvedores</p>
      </div>

      {/* Search Section */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <h2 className="text-xl font-semibold text-white">Buscar Usuários</h2>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar por nome ou e-mail..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500"
              />
            </div>
            <Button className="btn-primary">
              <UserPlus className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Friend Requests */}
      {friendRequests.length > 0 && (
        <Card className="glass-morphism-dark border-white/10">
          <CardHeader>
            <h2 className="text-xl font-semibold text-white">Solicitações de Amizade</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {friendRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-4 bg-discord-darkest/30 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={request.avatar} />
                      <AvatarFallback className="bg-discord-primary text-white">
                        {request.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-white">{request.name}</h3>
                      <p className="text-gray-400 text-sm">{request.email}</p>
                      <p className="text-gray-500 text-xs">
                        {request.type === "received" ? "Enviou solicitação" : "Solicitação enviada"}
                      </p>
                    </div>
                  </div>
                  
                  {request.type === "received" && (
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        onClick={() => handleAcceptRequest(request.id)}
                        className="bg-discord-green hover:bg-discord-green/80 text-white"
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRejectRequest(request.id)}
                        className="border-red-500 text-red-500 hover:bg-red-500/20"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Friends List */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <h2 className="text-xl font-semibold text-white">Meus Amigos ({friends.length})</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFriends.map((friend) => (
              <div key={friend.id} className="flex items-center space-x-4 p-4 bg-discord-darkest/30 rounded-lg hover:bg-discord-darkest/50 transition-colors">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={friend.avatar} />
                  <AvatarFallback className="bg-discord-primary text-white">
                    {friend.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-white">{friend.name}</h3>
                  <p className="text-gray-400 text-sm">{friend.email}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className={`w-2 h-2 rounded-full ${
                      friend.status === "online" ? "bg-discord-green" : "bg-gray-500"
                    }`}></div>
                    <span className="text-gray-500 text-xs capitalize">{friend.status}</span>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="btn-secondary">
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddFriends;
