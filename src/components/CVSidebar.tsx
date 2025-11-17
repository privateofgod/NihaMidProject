import { Award, Code, Languages } from "lucide-react";
import { Card } from "@/components/ui/card";

export const CVSidebar = () => {
  const skills = [
    { name: "HTML & CSS", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "React", level: 70 },
    { name: "UI/UX Design", level: 80 },
    { name: "Figma", level: 82 },
    { name: "Git & GitHub", level: 78 },
    { name: "HCI Principles", level: 70 }
  ];

  const languages = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Intermediate" }
  ];

  const certifications = [
  "Front-End Web Development Course (HTML, CSS, JavaScript)",
  "Responsive Web Design Certification",
  "UI/UX Fundamentals – Human-Computer Interaction",
  "React Beginner to Intermediate Course"
  ];

  return (
    <aside className="space-y-6">
      {/* Skills */}
      <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-cv-accent rounded-lg flex items-center justify-center">
            <Code className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-card-foreground">Skills</h2>
        </div>
        
        <div className="space-y-4">
          {skills.map((skill, index) => (
            <div key={skill.name} className="animate-in fade-in slide-in-from-left duration-500" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-card-foreground">{skill.name}</span>
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cv-accent transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Languages */}
      <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
            <Languages className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold text-card-foreground">Languages</h2>
        </div>
        
        <div className="space-y-2">
          {languages.map((lang, index) => (
            <div key={lang.name} className="flex justify-between items-center animate-in fade-in slide-in-from-left duration-500" style={{ animationDelay: `${index * 100}ms` }}>
              <span className="text-sm font-medium text-card-foreground">{lang.name}</span>
              <span className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground">{lang.level}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Certifications */}
      <Card className="p-6 bg-card hover:shadow-lg transition-shadow">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Award className="w-5 h-5 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-bold text-card-foreground">Certifications</h2>
        </div>
        
        <ul className="space-y-2">
          {certifications.map((cert, index) => (
            <li key={cert} className="text-sm text-card-foreground flex items-start gap-2 animate-in fade-in slide-in-from-left duration-500" style={{ animationDelay: `${index * 100}ms` }}>
              <span className="text-cv-accent mt-1">•</span>
              {cert}
            </li>
          ))}
        </ul>
      </Card>
    </aside>
  );
};
