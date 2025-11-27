import { Nav } from "@/components/nav";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for hobbyists and trying out the tech.",
    features: [
      "5 images per month",
      "Standard speed processing",
      "720p max resolution",
      "Watermarked results",
      "Community support"
    ],
    notIncluded: [
      "Video enhancement",
      "Batch processing",
      "API access"
    ],
    cta: "Start for Free",
    variant: "outline" as const
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For content creators and professionals.",
    popular: true,
    features: [
      "500 images per month",
      "60 minutes of video",
      "4K ultra-HD resolution",
      "Priority processing",
      "No watermarks",
      "Batch processing"
    ],
    notIncluded: [
      "API access"
    ],
    cta: "Get Pro",
    variant: "default" as const
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Scalable solutions for large teams and platforms.",
    features: [
      "Unlimited images",
      "Unlimited video",
      "8K resolution support",
      "Real-time API access",
      "Dedicated infrastructure",
      "24/7 Priority support",
      "Custom models"
    ],
    notIncluded: [],
    cta: "Contact Sales",
    variant: "outline" as const
  }
];

export default function PricingPage() {
  const { toast } = useToast();

  const handlePlanClick = (tierName: string) => {
    if (tierName === "Enterprise") {
      toast({
        title: "Contact request sent",
        description: "Our sales team will reach out to you within 24 hours.",
      });
    } else if (tierName === "Pro") {
      toast({
        title: "Upgrade to Pro",
        description: "Redirecting to checkout...",
      });
    } else {
      toast({
        title: "Welcome to Lumina!",
        description: "Your free account has been created.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      
      <main className="pt-32 pb-24 px-6 relative overflow-hidden">
        {/* Background FX */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
        
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              Simple, transparent pricing
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Choose the plan that best fits your creative needs. No hidden fees, cancel anytime.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                className={`relative p-8 rounded-3xl border ${
                  tier.popular 
                    ? "bg-white/5 border-primary/50 shadow-[0_0_40px_-10px_hsl(var(--primary)/0.3)]" 
                    : "bg-background/50 border-white/10 hover:bg-white/[0.02]"
                } flex flex-col backdrop-blur-sm transition-all duration-300`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-4xl font-display font-bold">{tier.price}</span>
                    {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <div className="flex-1 space-y-4 mb-8">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm">
                      <div className="mt-1 p-0.5 rounded-full bg-primary/20 text-primary">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                  {tier.notIncluded.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm text-muted-foreground/50">
                      <div className="mt-1 p-0.5">
                        <X className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className={`w-full ${tier.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                  variant={tier.variant}
                  onClick={() => handlePlanClick(tier.name)}
                >
                  {tier.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
