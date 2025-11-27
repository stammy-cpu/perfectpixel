import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { UploadZone } from "@/components/upload-zone";
import { FeatureGrid } from "@/components/feature-grid";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Nav />
      <main>
        <Hero />
        <UploadZone />
        <FeatureGrid />
      </main>
      <footer className="py-12 border-t border-white/5 text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-6">
          <p>&copy; 2024 Lumina AI Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}