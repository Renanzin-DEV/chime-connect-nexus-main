
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share, Code, Image as ImageIcon } from "lucide-react";
import { collection, addDoc, query, orderBy, onSnapshot, Timestamp, doc, updateDoc, increment } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/config/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface Post {
  id: string;
  author: string;
  authorId: string;
  avatar: string;
  content: string;
  type: "text" | "code" | "image";
  imageUrl?: string;
  timestamp: Timestamp;
  likes: number;
  comments: number;
  liked: boolean;
  likedBy: string[];
}

const Feed = () => {
  const [newPost, setNewPost] = useState("");
  const [postType, setPostType] = useState<"text" | "code">("text");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { userProfile } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const feedPosts = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          liked: data.likedBy?.includes(userProfile?.uid) || false
        };
      }) as Post[];
      setPosts(feedPosts);
    });

    return unsubscribe;
  }, [userProfile]);

  const handleImageUpload = async (file: File): Promise<string> => {
    const imageRef = ref(storage, `posts/${userProfile?.uid}/${Date.now()}_${file.name}`);
    await uploadBytes(imageRef, file);
    return await getDownloadURL(imageRef);
  };

  const handleCreatePost = async () => {
    if (!newPost.trim() || !userProfile) return;

    setIsLoading(true);

    try {
      let imageUrl = "";
      if (imageFile) {
        imageUrl = await handleImageUpload(imageFile);
      }

      const post = {
        author: userProfile.displayName,
        authorId: userProfile.uid,
        avatar: userProfile.avatar || "",
        content: newPost,
        type: imageFile ? "image" : postType,
        imageUrl,
        timestamp: Timestamp.now(),
        likes: 0,
        comments: 0,
        likedBy: []
      };

      await addDoc(collection(db, 'posts'), post);

      setNewPost("");
      setImageFile(null);
      toast({
        title: "Post criado!",
        description: "Sua postagem foi publicada com sucesso."
      });
    } catch (error) {
      console.error('Erro ao criar post:', error);
      toast({
        title: "Erro",
        description: "Erro ao criar post. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async (postId: string, currentLiked: boolean, likedBy: string[]) => {
    if (!userProfile) return;

    try {
      const postRef = doc(db, 'posts', postId);
      
      if (currentLiked) {
        // Remove like
        await updateDoc(postRef, {
          likes: increment(-1),
          likedBy: likedBy.filter(uid => uid !== userProfile.uid)
        });
      } else {
        // Add like
        await updateDoc(postRef, {
          likes: increment(1),
          likedBy: [...likedBy, userProfile.uid]
        });
      }
    } catch (error) {
      console.error('Erro ao curtir post:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Create Post */}
      <Card className="glass-morphism-dark border-white/10">
        <CardHeader>
          <h2 className="text-xl font-poppins font-bold text-white">Criar Postagem</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Button
              variant={postType === "text" ? "default" : "outline"}
              size="sm"
              onClick={() => setPostType("text")}
              className={postType === "text" ? "btn-primary" : "btn-secondary"}
            >
              Texto
            </Button>
            <Button
              variant={postType === "code" ? "default" : "outline"}
              size="sm"
              onClick={() => setPostType("code")}
              className={postType === "code" ? "btn-primary" : "btn-secondary"}
            >
              <Code className="w-4 h-4 mr-2" />
              Código
            </Button>
          </div>
          
          <Textarea
            placeholder={postType === "code" ? "Cole seu código aqui..." : "O que você está pensando?"}
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            className={`bg-discord-darkest/50 border-white/20 text-white placeholder:text-gray-500 resize-none ${
              postType === "code" ? "font-mono" : ""
            }`}
            rows={4}
          />
          
          <div className="flex justify-between items-center">
            <div className="flex space-x-2">
              <label className="cursor-pointer">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Imagem
                </Button>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
              {imageFile && (
                <span className="text-sm text-discord-primary">
                  {imageFile.name}
                </span>
              )}
            </div>
            <Button 
              onClick={handleCreatePost} 
              disabled={isLoading}
              className="btn-primary"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Postando...</span>
                </div>
              ) : (
                "Publicar"
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id} className="glass-morphism-dark border-white/10 animate-fade-in">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={post.avatar} />
                  <AvatarFallback className="bg-discord-primary text-white">
                    {post.author.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-white">{post.author}</h3>
                    <span className="text-gray-400 text-sm">
                      {post.timestamp.toDate().toLocaleString()}
                    </span>
                  </div>
                  
                  <div className={`mb-4 ${post.type === "code" ? "bg-discord-darkest rounded-lg p-4 font-mono text-sm" : ""}`}>
                    <p className="text-gray-200 whitespace-pre-wrap">{post.content}</p>
                  </div>

                  {post.imageUrl && (
                    <div className="mb-4">
                      <img 
                        src={post.imageUrl} 
                        alt="Post image" 
                        className="rounded-lg max-w-full h-auto"
                      />
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-6">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(post.id, post.liked, post.likedBy || [])}
                      className={`text-gray-400 hover:text-red-400 ${post.liked ? "text-red-400" : ""}`}
                    >
                      <Heart className={`w-4 h-4 mr-2 ${post.liked ? "fill-current" : ""}`} />
                      {post.likes}
                    </Button>
                    
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      {post.comments}
                    </Button>
                    
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <Share className="w-4 h-4 mr-2" />
                      Compartilhar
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
              <MessageCircle className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-white text-lg font-semibold mb-2">Nenhuma postagem ainda</h3>
              <p className="text-gray-400">Seja o primeiro a compartilhar algo!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Feed;
