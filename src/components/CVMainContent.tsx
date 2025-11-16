import { Briefcase, GraduationCap, User } from "lucide-react";
import { Card } from "@/components/ui/card";

export const CVMainContent = () => {
  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      period: "2021 - Present",
      description: "Leading development of scalable web applications using React, Node.js, and AWS. Mentoring junior developers and implementing best practices.",
      achievements: [
        "Reduced application load time by 40%",
        "Led migration to microservices architecture",
        "Implemented CI/CD pipeline reducing deployment time by 60%"
      ]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Solutions Co.",
      period: "2019 - 2021",
      description: "Developed and maintained multiple client projects using modern web technologies.",
      achievements: [
        "Built 15+ production-ready applications",
        "Improved code quality through automated testing",
        "Collaborated with cross-functional teams"
      ]
    },
    {
      title: "Junior Developer",
      company: "StartUp Ventures",
      period: "2017 - 2019",
      description: "Started career building responsive web applications and learning industry best practices.",
      achievements: [
        "Developed 5+ client websites",
        "Learned modern JavaScript frameworks",
        "Participated in code reviews and agile ceremonies"
      ]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Computer Science",
      institution: "University of Technology",
      period: "2013 - 2017",
      description: "Graduated with honors. Focus on Software Engineering and Web Development."
    }
  ];

  return (
    <div className="space-y-8">
      {/* About */}
      <Card className="p-6 bg-card hover:shadow-lg transition-shadow animate-in fade-in slide-in-from-bottom duration-700">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-card-foreground">About Me</h2>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          Passionate Full Stack Developer with 6+ years of experience building scalable web applications. 
          Specialized in React, Node.js, and cloud technologies. Strong advocate for clean code, 
          test-driven development, and continuous learning. Experienced in leading development teams 
          and delivering high-quality software solutions that drive business value.
        </p>
      </Card>

      {/* Experience */}
      <Card className="p-6 bg-card hover:shadow-lg transition-shadow animate-in fade-in slide-in-from-bottom duration-700 delay-150">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-cv-accent rounded-lg flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-card-foreground">Experience</h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-6 border-l-2 border-cv-accent last:border-l-0 pb-6 last:pb-0">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-cv-accent rounded-full" />
              
              <div className="animate-in fade-in slide-in-from-left duration-500" style={{ animationDelay: `${index * 150}ms` }}>
                <h3 className="text-lg font-semibold text-card-foreground">{exp.title}</h3>
                <div className="flex flex-wrap gap-2 items-center text-sm text-muted-foreground mb-2">
                  <span className="font-medium text-cv-accent">{exp.company}</span>
                  <span>•</span>
                  <span>{exp.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{exp.description}</p>
                
                <ul className="space-y-1">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-sm text-card-foreground flex items-start gap-2">
                      <span className="text-secondary mt-1">✓</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Education */}
      <Card className="p-6 bg-card hover:shadow-lg transition-shadow animate-in fade-in slide-in-from-bottom duration-700 delay-300">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-card-foreground">Education</h2>
        </div>

        <div className="space-y-4">
          {education.map((edu, index) => (
            <div key={index} className="animate-in fade-in slide-in-from-left duration-500" style={{ animationDelay: `${index * 150}ms` }}>
              <h3 className="text-lg font-semibold text-card-foreground">{edu.degree}</h3>
              <div className="flex flex-wrap gap-2 items-center text-sm text-muted-foreground mb-2">
                <span className="font-medium text-secondary">{edu.institution}</span>
                <span>•</span>
                <span>{edu.period}</span>
              </div>
              <p className="text-sm text-muted-foreground">{edu.description}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
