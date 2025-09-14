import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Award, Trophy, Users } from "lucide-react";

const Experience = () => {
  const internships = [
    {
      title: "AI Agent Architect Internship",
      company: "IBM Skillsbuild",
      period: "July - August 2025",
      type: "Current",
      description: "Working on advanced AI agent architectures and implementations. Developing intelligent systems with natural language processing capabilities and automated decision-making processes.",
      skills: ["AI Architecture", "Agent Systems", "IBM Watson", "Python"]
    },
    {
      title: "AI & ML Internship",
      company: "IBM Skillsbuild",
      period: "June - July 2024",
      type: "Completed",
      description: "Gained hands-on experience in machine learning algorithms, data preprocessing, and AI model development. Worked on real-world projects involving predictive analytics and computer vision.",
      skills: ["Machine Learning", "Python", "Data Analysis", "IBM Cloud"]
    }
  ];

  const achievements = [
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "Top 10 in HiDevs Skillathon 2025",
      description: "Ranked among the top 10 participants in a competitive programming and development challenge showcasing technical skills and innovation."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "ODDO Hackathon 2025 Participant",
      description: "Successfully participated in hackathon developing live full-stack projects with real-world applications and innovative solutions."
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Robotics Competition Team Member",
      description: "Active technical and organizing team member in Mechatron Robotics Competition & Drone Rush 2K23 & 2K25, demonstrating leadership and technical expertise."
    }
  ];

  const certifications = [
    {
      name: "AI Fundamentals",
      issuer: "IBM",
      year: "2024",
      color: "bg-blue-500"
    },
    {
      name: "Cloud Computing",
      issuer: "IBM",
      year: "2024",
      color: "bg-blue-500"
    },
    {
      name: "Project Management",
      issuer: "IBM",
      year: "2024",
      color: "bg-blue-500"
    },
    {
      name: "Developer & Tech Simulation",
      issuer: "Accenture",
      year: "2024",
      color: "bg-purple-500"
    },
    {
      name: "Solutions Architecture",
      issuer: "AWS",
      year: "2024",
      color: "bg-orange-500"
    },
    {
      name: "AI Agent Architect",
      issuer: "IBM",
      year: "2025",
      color: "bg-blue-500"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience & Achievements</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey through internships, certifications, and notable achievements in technology
          </p>
        </div>

        {/* Internships */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Internships</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {internships.map((internship, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-0">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge 
                      variant={internship.type === "Current" ? "default" : "secondary"}
                      className={internship.type === "Current" ? "bg-gradient-accent border-0" : ""}
                    >
                      {internship.type}
                    </Badge>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      {internship.period}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{internship.title}</CardTitle>
                  <p className="text-primary font-semibold">{internship.company}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {internship.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {internship.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Key Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-0 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg text-primary mb-4">
                    {achievement.icon}
                  </div>
                  <h4 className="font-bold mb-2">{achievement.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center">Professional Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="card-hover bg-gradient-card border-0">
                <CardContent className="p-6 flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${cert.color}`}></div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{cert.name}</h4>
                    <p className="text-sm text-muted-foreground">{cert.issuer} • {cert.year}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;