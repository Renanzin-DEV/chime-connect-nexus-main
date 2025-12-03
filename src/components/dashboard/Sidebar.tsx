
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { UserPlus, MessageCircle, Home, Settings, User, LogOut, Code } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar = ({ activeTab, setActiveTab }: SidebarProps) => {
  const navigate = useNavigate();
  const { logout, userProfile } = useAuth();

  const menuItems = [
    { id: "feed", label: "Feed", icon: Home },
    { id: "add-friends", label: "Adicionar Amigos", icon: UserPlus },
    { id: "messages", label: "Mensagens", icon: MessageCircle },
    { id: "my-code", label: "Meu Código", icon: Code },
    { id: "settings", label: "Configurações", icon: Settings },
    { id: "profile", label: "Meu Perfil", icon: User },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <div className="w-64 bg-discord-darker glass-morphism-dark border-r border-white/10 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-discord-primary to-discord-secondary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <div>
            <h1 className="text-white font-poppins font-bold text-lg">Chime Connect</h1>
            <p className="text-gray-400 text-sm">Hub</p>
          </div>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={userProfile?.avatar} />
            <AvatarFallback className="bg-discord-primary text-white">
              {userProfile?.displayName?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-white font-medium">{userProfile?.displayName || 'Usuário'}</p>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-discord-green rounded-full"></div>
              <span className="text-gray-400 text-sm">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                className={`w-full justify-start text-left h-12 px-4 transition-all duration-200 ${
                  isActive 
                    ? 'bg-discord-primary text-white hover:bg-discord-secondary' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-white/10">
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-300 hover:text-white hover:bg-red-600/20"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Sair
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
