import { Button } from "@/components/ui/button";
import { Search, Menu, User } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">
                DocFinder
              </h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-primary font-medium border-b-2 border-primary pb-2">
              Find Doctors
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Video Consult
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Surgeries
            </a>
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-2">
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
                NEW
              </span>
              <span className="text-sm text-muted-foreground">For Corporates</span>
            </div>
            
            <div className="hidden lg:block text-sm text-muted-foreground">
              For Providers
            </div>
            
            <div className="hidden lg:block text-sm text-muted-foreground">
              Security & help
            </div>
            
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <User className="h-4 w-4 mr-2" />
              Login / Signup
            </Button>
            
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};