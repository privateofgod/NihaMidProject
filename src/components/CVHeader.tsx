import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import profilePhoto from "@/assets/nhaa.jpg";

export const CVHeader = () => {
  return (
    <header className="bg-cv-header text-primary-foreground p-8 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-secondary shadow-2xl">
              <img 
                src={profilePhoto} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-secondary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl">👋</span>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
              Niha Hardiyanti
            </h1>
            <p className="text-xl md:text-2xl text-secondary mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
             Computer Science Student
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <a href="mailto:john@example.com" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Mail className="w-4 h-4" />
                nihahardiyanti033@gmail.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Phone className="w-4 h-4" />
                +62 858-2474-1311
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
              Manado Indonesia
              </span>
            </div>
            
            <div className="flex gap-3 mt-4 justify-center md:justify-start animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
