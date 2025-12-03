
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

interface AuthFormProps {
  mode: 'login' | 'register';
}

const AuthForm = ({ mode }: AuthFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login, register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'register') {
        if (!username || !displayName) {
          throw new Error("Nome de usuário e nome de exibição são obrigatórios.");
        }
        
        if (password !== confirmPassword) {
          throw new Error("As senhas não coincidem.");
        }

        await register(email, password, username, displayName);
        toast({
          title: "Conta criada!",
          description: "Sua conta foi criada com sucesso!",
        });
      } else {
        await login(email, password);
        toast({
          title: "Login realizado!",
          description: "Bem-vindo de volta ao Chime Connect Hub!",
        });
      }
      
      navigate('/dashboard');
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message || "Ocorreu um erro. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-discord-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-discord-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <Card className="w-full max-w-md glass-morphism-dark border-white/10 relative z-10 animate-fade-in">
        <CardHeader className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-br from-discord-primary to-discord-secondary rounded-xl flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <CardTitle className="text-2xl font-poppins font-bold text-white">
            {mode === 'login' ? 'Entrar na sua conta' : 'Criar conta'}
          </CardTitle>
          <CardDescription className="text-gray-400">
            {mode === 'login' 
              ? 'Bem-vindo de volta ao Chime Connect Hub!' 
              : 'Junte-se à nossa comunidade incrível!'
            }
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === 'register' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="displayName" className="text-white">Nome completo</Label>
                  <Input
                    id="displayName"
                    type="text"
                    placeholder="Seu nome completo"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500 focus:border-discord-primary"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-white">Nome de usuário</Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Escolha um nome único"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500 focus:border-discord-primary"
                    required
                  />
                </div>
              </>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500 focus:border-discord-primary"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="Sua senha segura"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500 focus:border-discord-primary"
                required
              />
            </div>
            
            {mode === 'register' && (
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-white">Confirmar senha</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirme sua senha"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500 focus:border-discord-primary"
                  required
                />
              </div>
            )}
            
            <Button 
              type="submit" 
              className="w-full btn-primary text-lg py-3"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{mode === 'login' ? 'Entrando...' : 'Criando conta...'}</span>
                </div>
              ) : (
                mode === 'login' ? 'Entrar' : 'Criar conta'
              )}
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              {mode === 'login' ? 'Não tem uma conta?' : 'Já tem uma conta?'}
              <button
                onClick={() => navigate(mode === 'login' ? '/register' : '/login')}
                className="text-discord-primary hover:text-discord-secondary ml-1 font-medium transition-colors"
              >
                {mode === 'login' ? 'Criar conta' : 'Entrar'}
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthForm;
