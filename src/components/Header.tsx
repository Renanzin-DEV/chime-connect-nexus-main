
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-morphism-dark">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-discord-primary to-discord-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <h1 className="text-xl font-poppins font-bold gradient-text">
              Chime Connect Hub
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              className="text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
              onClick={() => navigate('/login')}
            >
              Entrar
            </Button>
            <Button 
              className="btn-primary"
              onClick={() => navigate('/register')}
            >
              Criar conta
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
