
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Link as LinkIcon, Edit, Users, MessageSquare } from "lucide-react";

interface Post {
  id: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
}

interface Friend {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "offline";
}

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  
  const [profile] = useState({
    name: "João Silva",
    username: "@joaosilva",
    bio: "Desenvolvedor Full Stack apaixonado por React e Node.js. Sempre aprendendo novas tecnologias e compartilhando conhecimento.",
    avatar: "",
    location: "São Paulo, Brasil",
    website: "https://joaosilva.dev",
    joinDate: "Março 2023",
    stats: {
      friends: 142,
      posts: 89,
      likes: 1250
    }
  });

  const [recentPosts] = useState<Post[]>([
    {
      id: "1",
      content: "Acabei de terminar um projeto incrível em React! 🚀",
      timestamp: "2 horas atrás",
      likes: 24,
      comments: 5
    },
    {
      id: "2",
      content: "Dica: sempre use TypeScript em projetos grandes. A tipagem salva muito tempo!",
      timestamp: "1 dia atrás",
      likes: 45,
      comments: 12
    },
    {
      id: "3",
      content: "Estudando GraphQL hoje. Alguém tem dicas de recursos?",
      timestamp: "3 dias atrás",
      likes: 18,
      comments: 8
    }
  ]);

  const [friends] = useState<Friend[]>([
    { id: "1", name: "Ana Costa", avatar: "", status: "online" },
    { id: "2", name: "Carlos Lima", avatar: "", status: "offline" },
    { id: "3", name: "Beatriz Silva", avatar: "", status: "online" },
    { id: "4", name: "Pedro Santos", avatar: "", status: "online" },
    { id: "5", name: "Maria Oliveira", avatar: "", status: "offline" },
    { id: "6", name: "Lucas Ferreira", avatar: "", status: "online" }
  ]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card className="glass-morphism-dark border-white/10">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
            <Avatar className="w-32 h-32">
              <AvatarImage src={profile.avatar} />
              <AvatarFallback className="bg-discord-primary text-white text-4xl">
                {profile.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-poppins font-bold text-white mb-1">{profile.name}</h1>
                  <p className="text-discord-primary text-lg">{profile.username}</p>
                </div>
                <Button
                  onClick={() => setIsEditing(!isEditing)}
                  className="btn-primary mt-4 md:mt-0"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Editar Perfil
                </Button>
              </div>
              
              <p className="text-gray-300 mb-4 leading-relaxed">{profile.bio}</p>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
                {profile.location && (
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {profile.location}
                  </div>
                )}
                {profile.website && (
                  <div className="flex items-center">
                    <LinkIcon className="w-4 h-4 mr-1" />
                    <a href={profile.website} className="text-discord-primary hover:underline">
                      {profile.website}
                    </a>
                  </div>
                )}
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Entrou em {profile.joinDate}
                </div>
              </div>
              
              <div className="flex space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{profile.stats.friends}</div>
                  <div className="text-gray-400 text-sm">Amigos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{profile.stats.posts}</div>
                  <div className="text-gray-400 text-sm">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{profile.stats.likes}</div>
                  <div className="text-gray-400 text-sm">Curtidas</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Posts */}
        <div className="lg:col-span-2">
          <Card className="glass-morphism-dark border-white/10">
            <CardHeader>
              <h2 className="text-xl font-semibold text-white flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Postagens Recentes
              </h2>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentPosts.map((post) => (
                <div key={post.id} className="p-4 bg-discord-darkest/30 rounded-lg">
                  <p className="text-gray-200 mb-3">{post.content}</p>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>{post.timestamp}</span>
                    <div className="flex space-x-4">
                      <span>{post.likes} curtidas</span>
                      <span>{post.comments} comentários</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Friends */}
        <div>
          <Card className="glass-morphism-dark border-white/10">
            <CardHeader>
              <h2 className="text-xl font-semibold text-white flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Amigos ({friends.length})
              </h2>
            </CardHeader>
            <CardContent className="space-y-3">
              {friends.slice(0, 6).map((friend) => (
                <div key={friend.id} className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={friend.avatar} />
                      <AvatarFallback className="bg-discord-primary text-white">
                        {friend.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-discord-darker ${
                      friend.status === "online" ? "bg-discord-green" : "bg-gray-500"
                    }`}></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{friend.name}</p>
                    <p className="text-gray-400 text-xs capitalize">{friend.status}</p>
                  </div>
                </div>
              ))}
              
              {friends.length > 6 && (
                <Button variant="ghost" className="w-full text-discord-primary hover:text-white">
                  Ver todos os amigos
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Skills/Technologies */}
          <Card className="glass-morphism-dark border-white/10 mt-6">
            <CardHeader>
              <h2 className="text-xl font-semibold text-white">Tecnologias</h2>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["React", "TypeScript", "Node.js", "GraphQL", "MongoDB", "Docker"].map((tech) => (
                  <Badge key={tech} variant="secondary" className="bg-discord-primary/20 text-discord-primary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
