import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";

const Index = () => {
  const navigate = useNavigate();

  const handleSearch = (location: string, specialty: string) => {
    const params = new URLSearchParams();
    if (location) params.append("location", location);
    if (specialty) params.append("specialty", specialty);
    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection onSearch={handleSearch} />
    </div>
  );
};

export default Index;
