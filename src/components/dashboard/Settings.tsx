
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Bell, Moon, Sun, Shield, Key } from "lucide-react";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [soundNotifications, setSoundNotifications] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);

  const [profileData, setProfileData] = useState({
    name: "Usuário",
    email: "usuario@email.com",
    bio: "Desenvolvedor apaixonado por tecnologia",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleSaveProfile = () => {
    console.log("Profile saved:", profileData);
  };

  const handleChangePassword = () => {
    if (profileData.newPassword !== profileData.confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }
    console.log("Password changed");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-poppins font-bold text-white mb-2">Configurações</h1>
        <p className="text-gray-400">Personalize sua experiência</p>
      </div>

      {/* Profile Settings */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <h2 className="text-xl font-semibold text-white flex items-center">
            <Camera className="w-5 h-5 mr-2" />
            Perfil
          </h2>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-6">
            <Avatar className="w-20 h-20">
              <AvatarImage src="" />
              <AvatarFallback className="bg-discord-primary text-white text-2xl">
                {profileData.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" className="btn-secondary">
              <Camera className="w-4 h-4 mr-2" />
              Alterar Foto
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-white">Nome</Label>
              <Input
                value={profileData.name}
                onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                className="bg-discord-darkest/50 border-white/20 text-white"
              />
            </div>
            <div>
              <Label className="text-white">E-mail</Label>
              <Input
                value={profileData.email}
                onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                className="bg-discord-darkest/50 border-white/20 text-white"
              />
            </div>
          </div>

          <div>
            <Label className="text-white">Bio</Label>
            <Input
              value={profileData.bio}
              onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
              className="bg-discord-darkest/50 border-white/20 text-white"
              placeholder="Conte um pouco sobre você..."
            />
          </div>

          <Button onClick={handleSaveProfile} className="btn-primary">
            Salvar Perfil
          </Button>
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <h2 className="text-xl font-semibold text-white flex items-center">
            {darkMode ? <Moon className="w-5 h-5 mr-2" /> : <Sun className="w-5 h-5 mr-2" />}
            Aparência
          </h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-white">Modo Escuro</Label>
              <p className="text-gray-400 text-sm">Alterne entre tema claro e escuro</p>
            </div>
            <Switch
              checked={darkMode}
              onCheckedChange={setDarkMode}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <h2 className="text-xl font-semibold text-white flex items-center">
            <Bell className="w-5 h-5 mr-2" />
            Notificações
          </h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-white">Notificações Push</Label>
              <p className="text-gray-400 text-sm">Receba notificações em tempo real</p>
            </div>
            <Switch
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-white">Sons de Notificação</Label>
              <p className="text-gray-400 text-sm">Reproduzir sons para novas mensagens</p>
            </div>
            <Switch
              checked={soundNotifications}
              onCheckedChange={setSoundNotifications}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-white">Notificações por E-mail</Label>
              <p className="text-gray-400 text-sm">Receba resumos por e-mail</p>
            </div>
            <Switch
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
            />
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <h2 className="text-xl font-semibold text-white flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Segurança
          </h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-white">Senha Atual</Label>
              <Input
                type="password"
                value={profileData.currentPassword}
                onChange={(e) => setProfileData({...profileData, currentPassword: e.target.value})}
                className="bg-discord-darkest/50 border-white/20 text-white"
              />
            </div>
            <div>
              <Label className="text-white">Nova Senha</Label>
              <Input
                type="password"
                value={profileData.newPassword}
                onChange={(e) => setProfileData({...profileData, newPassword: e.target.value})}
                className="bg-discord-darkest/50 border-white/20 text-white"
              />
            </div>
            <div>
              <Label className="text-white">Confirmar Senha</Label>
              <Input
                type="password"
                value={profileData.confirmPassword}
                onChange={(e) => setProfileData({...profileData, confirmPassword: e.target.value})}
                className="bg-discord-darkest/50 border-white/20 text-white"
              />
            </div>
          </div>

          <Button onClick={handleChangePassword} variant="outline" className="btn-secondary">
            <Key className="w-4 h-4 mr-2" />
            Alterar Senha
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
