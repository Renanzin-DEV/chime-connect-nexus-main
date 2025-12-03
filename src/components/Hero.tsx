
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-discord-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-discord-secondary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-discord-primary/10 to-discord-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6 leading-tight">
            <span className="gradient-text">Conecte.</span>
            <br />
            <span className="text-white">Compartilhe.</span>
            <br />
            <span className="gradient-text">Evolua.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Junte-se à plataforma de comunicação mais moderna e intuitiva. 
            Conecte-se com amigos, compartilhe momentos únicos e evolua junto com a comunidade.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg"
              className="btn-primary text-lg px-8 py-4 animate-glow"
              onClick={() => navigate('/register')}
            >
              Começar agora - É grátis!
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="btn-secondary text-lg px-8 py-4"
              onClick={() => navigate('/login')}
            >
              Já tenho uma conta
            </Button>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="glass-morphism-dark p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-discord-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-discord-green text-2xl">💬</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Chat em Tempo Real</h3>
            <p className="text-gray-400">Conversas instantâneas com interface moderna e intuitiva</p>
          </div>
          
          <div className="glass-morphism-dark p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-discord-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-discord-primary text-2xl">🎮</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Comunidades</h3>
            <p className="text-gray-400">Encontre e crie comunidades sobre seus interesses</p>
          </div>
          
          <div className="glass-morphism-dark p-6 rounded-xl text-center hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-discord-yellow/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-discord-yellow text-2xl">🚀</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">IA Integrada</h3>
            <p className="text-gray-400">Assistente inteligente para melhorar sua experiência</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
