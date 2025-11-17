import { CVHeader } from "@/components/CVHeader";
import { CVSidebar } from "@/components/CVSidebar";
import { CVMainContent } from "@/components/CVMainContent";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CVHeader />
      
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 order-2 lg:order-1">
            <CVMainContent />
          </div>
          
          <div className="lg:col-span-1 order-1 lg:order-2">
            <CVSidebar />
          </div>
        </div>
      </main>
      
      <footer className="bg-cv-header text-primary-foreground py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">© 2025 Niha Hardiyanti. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
