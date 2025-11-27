import { Button } from "@/components/ui/button";
import { ArrowRight, Upload, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@assets/generated_images/split_screen_showing_pixelated_vs_sharp_abstract_digital_enhancement.png";

export function Hero() {
  const { toast } = useToast();

  const scrollToUpload = () => {
    const uploadSection = document.querySelector('section.py-20');
    if (uploadSection) {
      uploadSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showGalleryToast = () => {
    toast({
      title: "Gallery Coming Soon",
      description: "Our showcase gallery is currently being curated with stunning examples.",
    });
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background -z-10" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 -z-10 mix-blend-soft-light" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6 border border-secondary/20">
              <Zap className="w-3 h-3 fill-current" />
              v2.0 AI Engine Now Live
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6">
              Restore clarity to <span className="text-gradient">every pixel.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Professional-grade AI upscaling for images and videos. Restore details, reduce noise, and enhance quality instantly.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button 
              size="lg" 
              className="h-14 px-8 text-base bg-white text-black hover:bg-white/90 rounded-full"
              onClick={scrollToUpload}
            >
              <Upload className="mr-2 w-5 h-5" />
              Start Enhancing
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 text-base border-white/10 hover:bg-white/5 rounded-full"
              onClick={showGalleryToast}
            >
              View Gallery <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>

          <div className="pt-8 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white/10 border border-background flex items-center justify-center text-xs">
                  {i}
                </div>
              ))}
            </div>
            <p>Trusted by 10,000+ creators</p>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 glass-card aspect-video shadow-2xl">
             <img 
              src={heroImage} 
              alt="Enhancement Demo" 
              className="w-full h-full object-cover"
            />
            
            {/* Floating UI Elements for decoration */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-mono text-white/80">PROCESSING COMPLETE</span>
              </div>
              <span className="text-xs font-mono text-secondary">4K UPSCALED</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
