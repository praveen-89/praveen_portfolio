import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Filter } from "lucide-react";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "AI/ML", "Full Stack", "Computer Vision", "Backend"];

  const projects = [
    {
      title: "Task Manager API",
      description: "A comprehensive REST API with JWT authentication, user management, and task operations built with Express.js and MongoDB. Features secure authentication, CRUD operations, and data validation.",
      category: "Backend",
      tech: ["Express.js", "MongoDB", "JWT", "Node.js", "REST API"],
      github: "#",
      demo: "#",
      image: "🔗"
    },
    {
      title: "Library Management with Computer Vision",
      description: "AI-powered library system using YOLO object detection and MediaPipe for automated book tracking and inventory management. Enhances efficiency through computer vision.",
      category: "Computer Vision",
      tech: ["YOLO", "MediaPipe", "Python", "Computer Vision", "AI"],
      github: "#",
      demo: "#",
      image: "📚"
    },
    {
      title: "Banking Management System",
      description: "Core banking application developed in C++ featuring account management, transaction processing, balance inquiries, and secure data handling with file-based storage.",
      category: "Backend",
      tech: ["C++", "File System", "OOP", "Data Structures"],
      github: "#",
      demo: "#",
      image: "🏦"
    },
    {
      title: "Kidney Stone Detection",
      description: "Machine learning model for medical diagnosis built on IBM WatsonX platform. Uses advanced algorithms to predict and classify kidney stones from medical imaging data.",
      category: "AI/ML",
      tech: ["IBM WatsonX", "Machine Learning", "Python", "Medical AI"],
      github: "#",
      demo: "#",
      image: "🏥"
    },
    {
      title: "Tweet Generator",
      description: "AI-powered tweet generation system using Natural Language Processing. Creates contextually relevant and engaging tweets based on user input and trending topics.",
      category: "AI/ML",
      tech: ["Python", "NLP", "Gen AI", "Text Generation"],
      github: "#",
      demo: "#",
      image: "🐦"
    },
    {
      title: "Full-Stack E-commerce Platform",
      description: "Complete e-commerce solution with user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Built with modern web technologies.",
      category: "Full Stack",
      tech: ["React", "Node.js", "MongoDB", "Express.js", "Stripe"],
      github: "#",
      demo: "#",
      image: "🛒"
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my technical projects demonstrating expertise in AI/ML, full-stack development, and innovative solutions
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              className={`${
                activeFilter === filter 
                ? "bg-gradient-primary border-0 text-white" 
                : "border-primary/20 hover:border-primary"
              }`}
            >
              <Filter className="w-4 h-4 mr-2" />
              {filter}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card key={index} className="card-hover bg-gradient-card border-0 overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-3xl">{project.image}</div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {project.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button size="sm" className="flex-1 bg-gradient-accent border-0">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Want to see more projects or collaborate on something new?
          </p>
          <Button size="lg" className="bg-gradient-primary border-0">
            <Github className="w-4 h-4 mr-2" />
            View All on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;