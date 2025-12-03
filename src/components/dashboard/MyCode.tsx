
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Code, Upload, Heart, MessageCircle, FileText, Download } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { collection, addDoc, query, where, orderBy, onSnapshot, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/config/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface CodePost {
  id: string;
  title: string;
  description: string;
  code: string;
  language: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  files: { name: string; url: string; type: string }[];
  createdAt: Timestamp;
  likes: number;
  comments: number;
}

const MyCode = () => {
  const [posts, setPosts] = useState<CodePost[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [files, setFiles] = useState<FileList | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { userProfile } = useAuth();
  const { toast } = useToast();

  const languages = [
    { value: "javascript", label: "JavaScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
    { value: "csharp", label: "C#" },
    { value: "php", label: "PHP" },
    { value: "ruby", label: "Ruby" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "typescript", label: "TypeScript" },
  ];

  useEffect(() => {
    if (!userProfile) return;

    const q = query(
      collection(db, 'codePosts'),
      where('authorId', '==', userProfile.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const codePosts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as CodePost[];
      setPosts(codePosts);
    });

    return unsubscribe;
  }, [userProfile]);

  const handleFileUpload = async (files: FileList): Promise<{ name: string; url: string; type: string }[]> => {
    const uploadPromises = Array.from(files).map(async (file) => {
      const fileRef = ref(storage, `code-files/${userProfile?.uid}/${Date.now()}_${file.name}`);
      await uploadBytes(fileRef, file);
      const url = await getDownloadURL(fileRef);
      return {
        name: file.name,
        url,
        type: file.type
      };
    });

    return Promise.all(uploadPromises);
  };

  const handleSubmit = async () => {
    if (!userProfile || !title.trim() || !code.trim()) {
      toast({
        title: "Erro",
        description: "Título e código são obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      let uploadedFiles: { name: string; url: string; type: string }[] = [];
      
      if (files && files.length > 0) {
        uploadedFiles = await handleFileUpload(files);
      }

      await addDoc(collection(db, 'codePosts'), {
        title,
        description,
        code,
        language,
        authorId: userProfile.uid,
        authorName: userProfile.displayName,
        authorAvatar: userProfile.avatar || '',
        files: uploadedFiles,
        createdAt: Timestamp.now(),
        likes: 0,
        comments: 0
      });

      // Reset form
      setTitle("");
      setDescription("");
      setCode("");
      setLanguage("javascript");
      setFiles(null);
      setIsCreating(false);

      toast({
        title: "Código postado!",
        description: "Seu código foi compartilhado com sucesso."
      });
    } catch (error) {
      console.error('Erro ao postar código:', error);
      toast({
        title: "Erro",
        description: "Erro ao postar código. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-poppins font-bold text-white mb-2">Meu Código</h1>
        <p className="text-gray-400">Compartilhe seus códigos e projetos</p>
      </div>

      {/* Create Code Post */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Compartilhar Código</h2>
            <Button
              onClick={() => setIsCreating(!isCreating)}
              className="btn-primary"
            >
              <Code className="w-4 h-4 mr-2" />
              {isCreating ? "Cancelar" : "Novo Código"}
            </Button>
          </div>
        </CardHeader>
        
        {isCreating && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-white">Título</Label>
                <Input
                  placeholder="Ex: Sistema de Login em React"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-discord-darkest/50 border-white/20 text-white"
                />
              </div>
              <div>
                <Label className="text-white">Linguagem</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="bg-discord-darkest/50 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-white">Descrição</Label>
              <Textarea
                placeholder="Descreva seu código, como usar, etc..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-discord-darkest/50 border-white/20 text-white"
                rows={3}
              />
            </div>

            <div>
              <Label className="text-white">Código</Label>
              <Textarea
                placeholder="Cole seu código aqui..."
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="bg-discord-darkest/50 border-white/20 text-white font-mono"
                rows={8}
              />
            </div>

            <div>
              <Label className="text-white">Arquivos (opcional)</Label>
              <Input
                type="file"
                multiple
                onChange={(e) => setFiles(e.target.files)}
                className="bg-discord-darkest/50 border-white/20 text-white"
                accept=".js,.ts,.py,.java,.cpp,.cs,.php,.rb,.go,.rs,.txt,.md,.pdf,.zip"
              />
            </div>

            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              className="btn-primary w-full"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Postando...</span>
                </div>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Postar Código
                </>
              )}
            </Button>
          </CardContent>
        )}
      </Card>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="glass-morphism-dark border-white/10">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={post.authorAvatar} />
                  <AvatarFallback className="bg-discord-primary text-white">
                    {post.authorName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-white">{post.authorName}</h3>
                    <span className="text-gray-400 text-sm">
                      {post.createdAt.toDate().toLocaleDateString()}
                    </span>
                    <span className="text-discord-primary text-sm bg-discord-primary/20 px-2 py-1 rounded">
                      {languages.find(l => l.value === post.language)?.label}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-white mb-2">{post.title}</h4>
                  
                  {post.description && (
                    <p className="text-gray-300 mb-4">{post.description}</p>
                  )}
                  
                  <div className="bg-discord-darkest rounded-lg p-4 mb-4">
                    <pre className="text-sm text-gray-200 overflow-x-auto">
                      <code>{post.code}</code>
                    </pre>
                  </div>

                  {post.files.length > 0 && (
                    <div className="mb-4">
                      <h5 className="text-white text-sm font-medium mb-2">Arquivos anexos:</h5>
                      <div className="flex flex-wrap gap-2">
                        {post.files.map((file, index) => (
                          <a
                            key={index}
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 bg-discord-darkest/50 px-3 py-2 rounded text-discord-primary hover:bg-discord-darkest transition-colors"
                          >
                            <FileText className="w-4 h-4" />
                            <span className="text-sm">{file.name}</span>
                            <Download className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-6">
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-400">
                      <Heart className="w-4 h-4 mr-2" />
                      {post.likes}
                    </Button>
                    
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      {post.comments}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {posts.length === 0 && (
          <Card className="glass-morphism-dark border-white/10">
            <CardContent className="p-8 text-center">
              <Code className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Nenhum código compartilhado</h3>
              <p className="text-gray-400">Comece compartilhando seu primeiro código!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MyCode;
