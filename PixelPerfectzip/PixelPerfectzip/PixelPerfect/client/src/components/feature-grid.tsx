import { Wand2, ShieldCheck, Zap, Layers, MonitorPlay, Download } from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "AI Upscaling",
    description: "Intelligent resolution enhancement up to 4K/8K without losing quality."
  },
  {
    icon: Zap,
    title: "Denoising",
    description: "Remove grain and digital noise from low-light photography automatically."
  },
  {
    icon: Layers,
    title: "Detail Recovery",
    description: "Reconstruct lost textures and facial details using deep learning models."
  },
  {
    icon: MonitorPlay,
    title: "Video Stabilization",
    description: "Smooth out shaky handheld footage for cinematic professional results."
  },
  {
    icon: ShieldCheck,
    title: "Privacy First",
    description: "Your media is processed securely and deleted immediately after download."
  },
  {
    icon: Download,
    title: "Batch Processing",
    description: "Enhance hundreds of images at once with our optimized cloud pipeline."
  }
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Engineered for Perfection</h2>
          <p className="text-muted-foreground text-lg">
            Our proprietary AI models are trained on millions of high-fidelity images to understand exactly what "quality" looks like.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}