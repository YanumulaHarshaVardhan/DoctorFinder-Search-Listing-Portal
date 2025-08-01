import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";

export const HeroSection = ({ onSearch }: { onSearch: (location: string, specialty: string) => void }) => {
  const [location, setLocation] = useState("Bangalore");
  const [specialty, setSpecialty] = useState("");

  const popularSearches = [
    "Dermatologist",
    "Pediatrician", 
    "Gynecologist/Obstetrician",
    "Orthopedist"
  ];

  const handleSearch = () => {
    onSearch(location, specialty);
  };

  return (
    <section className="relative bg-hero-gradient min-h-[500px] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-50"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-accent/20 rounded-full animate-bounce"></div>
      <div className="absolute top-32 right-20 w-12 h-12 bg-primary-light/30 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-accent/15 rounded-full animate-bounce delay-300"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
            Your home for health
          </h1>
          
          {/* Search Section */}
          <div className="bg-white rounded-2xl shadow-floating p-6 md:p-8 max-w-4xl mx-auto animate-slide-up">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Find and Book
            </h2>
            
            <div className="flex flex-col md:flex-row gap-4">
              {/* Location Input */}
              <div className="relative flex-1">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 focus:border-primary"
                />
              </div>
              
              {/* Search Input */}
              <div className="relative flex-2 md:flex-[2]">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search doctors, clinics, hospitals, etc."
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 focus:border-primary"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              
              {/* Search Button */}
              <Button 
                variant="medical" 
                size="xl" 
                onClick={handleSearch}
                className="h-14 px-8"
              >
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
            
            {/* Popular Searches */}
            <div className="mt-6">
              <p className="text-muted-foreground mb-3">Popular searches:</p>
              <div className="flex flex-wrap gap-3">
                {popularSearches.map((search) => (
                  <Button
                    key={search}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSpecialty(search);
                      onSearch(location, search);
                    }}
                    className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    {search}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Feature Icons */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mt-12 max-w-4xl mx-auto">
            {[
              { icon: "🩺", title: "Consult with a doctor", subtitle: "" },
              { icon: "💊", title: "Order Medicines", subtitle: "" },
              { icon: "📋", title: "View medical records", subtitle: "" },
              { icon: "🧪", title: "Book test", subtitle: "New", newBadge: true },
              { icon: "📚", title: "Read articles", subtitle: "" },
              { icon: "🏥", title: "For healthcare providers", subtitle: "" }
            ].map((item, index) => (
              <div 
                key={index}
                className="text-center group cursor-pointer"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-3 group-hover:bg-white/20 transition-all duration-300 transform group-hover:scale-105">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-white text-sm font-medium">{item.title}</div>
                  {item.newBadge && (
                    <span className="inline-block bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full mt-1 font-semibold">
                      New
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};