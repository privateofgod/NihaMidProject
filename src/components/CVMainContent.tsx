import { Briefcase, GraduationCap, User } from "lucide-react";
import { Card } from "@/components/ui/card";

export const CVMainContent = () => {
  const experiences = [
    {
  title: "Front-End & HCI Student Researcher",
  company: "Universitas Klabat",
  period: "2023 - Present",
  description: "Focusing on Human-Computer Interaction, front-end development, and modern web design practices. Actively building academic and personal projects while strengthening UI/UX and coding skills.",
  achievements: [
    "Designed and developed multiple responsive web interfaces",
    "Explored HCI principles to improve user experience",
    "Created front-end components using HTML, CSS, JavaScript, and React",
    "Collaborated on group projects applying usability and accessibility standards"
  ]
},
{
  title: "Front-End Developer (Academic Projects)",
  company: "Independent & Course Projects",
  period: "2023 - Present",
  description: "Building web-based projects as part of coursework and independent learning, focusing on clean design and user-centered interfaces.",
  achievements: [
    "Developed interactive UI layouts for academic assignments",
    "Practiced web design principles such as typography, layout, and color theory",
    "Improved front-end code quality through continuous learning",
    "Gained experience using Git and GitHub for version control"
  ]

    },
    {
      title: "NIha Hardiyanti",
      company: "Student Universitas Klabat",
      period: "2023 - Sekarang",
      description: "Started career building responsive web applications and learning industry bCurrently pursuing a Bachelor's degree in Computer Science and actively building web projects to strengthen practical skillsest practices.",
      achievements: [
        "Built several personal and academic web projects",
        "Learning modern JavaScript frameworks and front-end technologies"
      ]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Computer Science",
      institution: "University Klabat",
      period: "2023 - sekarang",
      description: "Currently studying Software Engineering and Web Development."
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
  Passionate Computer Science student with a strong interest in Human-Computer Interaction,
  front-end development, and modern web design. Currently building academic and personal projects 
  using React and other front-end tools while continuously improving design and usability skills. 
  Committed to writing clean, maintainable code and creating user-centered digital experiences.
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
