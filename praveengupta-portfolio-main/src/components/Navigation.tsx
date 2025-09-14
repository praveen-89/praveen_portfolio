import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Download } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-lg shadow-primary/5" 
        : "bg-background/70 backdrop-blur-md"
    }`}>
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-14" : "h-16"
        }`}>
          {/* Logo with enhanced styling */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-primary rounded-lg blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative text-xl font-bold bg-gradient-primary bg-clip-text text-transparent hover:scale-105 transition-transform duration-300 cursor-pointer">
              Praveen Gupta
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-4 py-2 text-muted-foreground hover:text-primary transition-all duration-300 font-medium rounded-lg hover:bg-accent/50 group"
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute inset-0 bg-gradient-primary/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
              </a>
            ))}
            <div className="ml-4">
              <Button 
                variant="default" 
                size="sm" 
                className="bg-gradient-accent border-0 hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 hover:scale-105 group"
                asChild
              >
                <a href="/Praveen_Gupta_Resume.pdf" download="Praveen_Gupta_Resume.pdf">
                  <Download size={16} className="mr-2 group-hover:animate-bounce" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>

          {/* Mobile menu button with enhanced styling */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-accent/50 transition-all duration-300 hover:scale-110"
            >
              <div className="relative">
                {isOpen ? (
                  <X size={20} className="transition-transform duration-300 rotate-90" />
                ) : (
                  <Menu size={20} className="transition-transform duration-300" />
                )}
              </div>
            </Button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}>
          <div className="py-4 border-t border-border/50 bg-gradient-to-r from-background/50 to-accent/10 backdrop-blur-sm">
            <div className="flex flex-col space-y-2">
              {navItems.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-all duration-300 font-medium px-4 py-3 rounded-lg mx-2 hover:bg-accent/30 hover:translate-x-2"
                  onClick={() => setIsOpen(false)}
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animation: isOpen ? "slideInLeft 0.3s ease-out forwards" : "none"
                  }}
                >
                  {item.name}
                </a>
              ))}
              <div className="px-4 mt-4">
                <Button 
                  variant="default" 
                  size="sm" 
                  className="bg-gradient-accent border-0 w-full hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 group"
                  asChild
                >
                  <a href="/Praveen_Gupta_Resume.pdf" download="Praveen_Gupta_Resume.pdf">
                    <Download size={16} className="mr-2 group-hover:animate-bounce" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;