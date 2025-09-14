import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import praveenProfile from "@/assets/praveen-profile.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-accent rounded-full hero-float"></div>
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full hero-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-accent-light rounded-full hero-float" style={{animationDelay: '4s'}}></div>

      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
              👋 Hello, I'm Praveen Gupta
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              AI & Full-Stack
              <span className="block bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                Developer
              </span>
            </h1>
            
            <p className="text-xl text-white/80 mb-8 max-w-2xl">
              Passionate Computer Science student specializing in AI & ML, cloud computing, 
              and full-stack development. Building innovative tech solutions with cutting-edge technologies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-accent hover:bg-accent-light text-white border-0 shadow-glow group">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10"
                asChild
              >
                <a href="/Praveen_Gupta_Resume.pdf" download="Praveen_Gupta_Resume.pdf">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
            
            <div className="flex justify-center lg:justify-start space-x-6">
              <a href="https://github.com/praveen-89" target="_blank" rel="noopener noreferrer" 
                 className="text-white/70 hover:text-accent transition-smooth">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/praveen-gupta-6757a928b" target="_blank" rel="noopener noreferrer"
                 className="text-white/70 hover:text-accent transition-smooth">
                <Linkedin size={24} />
              </a>
              <a href="mailto:praveen.strange0@gmail.com"
                 className="text-white/70 hover:text-accent transition-smooth">
                <Mail size={24} />
              </a>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-white/20 shadow-large hero-float">
                <img 
                  src={praveenProfile} 
                  alt="Praveen Gupta - AI & Full-Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-accent text-white px-4 py-2 rounded-full text-sm font-semibold shadow-large">
                Available for Hire
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;