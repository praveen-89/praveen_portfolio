import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Education",
      description: "B.Tech CSE at Gurukul Kangri University"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Goal-Oriented",
      description: "Focused on innovative tech solutions"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Team Player",
      description: "Strong collaboration and leadership skills"
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Problem Solver",
      description: "Creative approach to technical challenges"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my background, goals, and what drives my passion for technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-primary">
              Passionate About Innovation & Technology
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I am a dedicated Computer Science and Engineering student in my 3rd year at 
              Gurukul Kangri University, Haridwar. My journey in technology is driven by a 
              deep passion for artificial intelligence, machine learning, and full-stack development.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Through hands-on internships, real-world projects, and continuous learning, 
              I've developed expertise in programming languages like Python, Java, and JavaScript, 
              along with cutting-edge technologies in AI and cloud computing.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              My goal is to contribute to innovative tech solutions that can make a positive 
              impact on society while continuously expanding my knowledge and skills in emerging technologies.
            </p>

            {/* Academic Timeline */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <div>
                  <h4 className="font-semibold">B.Tech Computer Science & Engineering</h4>
                  <p className="text-sm text-muted-foreground">Gurukul Kangri University, Haridwar (2023-2027) • CGPA: 6.50</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <div>
                  <h4 className="font-semibold">Higher Secondary Education</h4>
                  <p className="text-sm text-muted-foreground">Mahatma Gandhi Intermediate College, Gorakhpur (2022) • 67.2%</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <div>
                  <h4 className="font-semibold">Secondary Education</h4>
                  <p className="text-sm text-muted-foreground">Mahatma Gandhi Intermediate College, Gorakhpur (2020) • 79.83%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {highlight.icon}
                    </div>
                  </div>
                  <h4 className="font-semibold mb-2">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;