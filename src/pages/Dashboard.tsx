
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "@/components/dashboard/Sidebar";
import AddFriends from "@/components/dashboard/AddFriends";
import Messages from "@/components/dashboard/Messages";
import Feed from "@/components/dashboard/Feed";
import Settings from "@/components/dashboard/Settings";
import Profile from "@/components/dashboard/Profile";
import MyCode from "@/components/dashboard/MyCode";
import ChatbaseScript from "@/components/ChatbaseScript";
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("feed");
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-discord-dark flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "add-friends":
        return <AddFriends />;
      case "messages":
        return <Messages />;
      case "feed":
        return <Feed />;
      case "my-code":
        return <MyCode />;
      case "settings":
        return <Settings />;
      case "profile":
        return <Profile />;
      default:
        return <Feed />;
    }
  };

  return (
    <div className="min-h-screen bg-discord-dark flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      <ChatbaseScript />
    </div>
  );
};

export default Dashboard;
