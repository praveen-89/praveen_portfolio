import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Brain, Cloud, Wrench, Users, Star } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "C++", level: 85 },
        { name: "C", level: 80 },
        { name: "HTML/CSS", level: 90 }
      ]
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI & Machine Learning",
      skills: [
        { name: "Machine Learning", level: 85 },
        { name: "Computer Vision", level: 80 },
        { name: "Gen AI", level: 75 },
        { name: "Deep Learning", level: 70 },
        { name: "NLP", level: 75 }
      ]
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      title: "Technical Skills",
      skills: [
        { name: "Full-Stack Development", level: 85 },
        { name: "Cloud Computing", level: 80 },
        { name: "SQL & DBMS", level: 85 },
        { name: "Flask", level: 80 },
        { name: "REST APIs", level: 85 }
      ]
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "Tools & Technologies",
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "Express.js", level: 75 },
        { name: "React", level: 80 },
        { name: "Node.js", level: 75 }
      ]
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Soft Skills",
      skills: [
        { name: "Problem Solving", level: 90 },
        { name: "Team Leadership", level: 85 },
        { name: "Communication", level: 85 },
        { name: "Time Management", level: 80 },
        { name: "Project Management", level: 75 }
      ]
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Other Skills",
      skills: [
        { name: "OOP Concepts", level: 90 },
        { name: "Data Structures", level: 85 },
        { name: "MS Office Suite", level: 85 },
        { name: "System Design", level: 70 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical and professional skills across various domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="card-hover bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    {category.icon}
                  </div>
                  <span className="text-lg">{category.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              "AI Fundamentals (IBM)",
              "Cloud Computing (IBM)",
              "Project Management (IBM)",
              "Developer Simulation (Accenture)",
              "Solutions Architecture (AWS)",
              "AI Agent Architect (IBM)"
            ].map((cert, index) => (
              <div key={index} className="bg-gradient-primary text-white px-4 py-2 rounded-full text-sm font-medium shadow-soft">
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;