import { Nav } from "@/components/nav";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Terminal, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const codeExamples = {
  curl: `curl -X POST https://api.lumina.ai/v1/enhance \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "image=@photo.jpg" \\
  -F "scale=4" \\
  -F "face_enhance=true"`,
  python: `import requests

url = "https://api.lumina.ai/v1/enhance"
files = {"image": open("photo.jpg", "rb")}
data = {
    "scale": 4,
    "face_enhance": True
}
headers = {"Authorization": "Bearer YOUR_API_KEY"}

response = requests.post(url, files=files, data=data, headers=headers)
print(response.json())`,
  node: `const formData = new FormData();
formData.append('image', fileInput.files[0]);
formData.append('scale', '4');
formData.append('face_enhance', 'true');

const response = await fetch('https://api.lumina.ai/v1/enhance', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: formData
});

const result = await response.json();
console.log(result);`
};

export default function ApiDocsPage() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("curl");

  const handleCopy = () => {
    const code = codeExamples[activeTab as keyof typeof codeExamples];
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast({
      title: "Copied to clipboard",
      description: "Code example has been copied.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGetApiKey = () => {
    toast({
      title: "API Key Generated",
      description: "Check your email for your new API credentials.",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      
      <div className="flex min-h-[calc(100vh-64px)] pt-16">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r border-white/5 hidden lg:block bg-card/20 backdrop-blur-xl fixed h-full overflow-y-auto">
          <div className="p-6">
            <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Documentation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#introduction" className="block px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium">Introduction</a></li>
              <li><a href="#authentication" className="block px-3 py-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">Authentication</a></li>
              <li><a href="#endpoints" className="block px-3 py-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">Endpoints</a></li>
              <li><a href="#models" className="block px-3 py-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">Models</a></li>
              <li><a href="#errors" className="block px-3 py-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">Errors</a></li>
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <h1 className="text-4xl font-display font-bold mb-4">API Reference</h1>
              <p className="text-xl text-muted-foreground">
                Integrate Lumina's enhancement engine directly into your applications.
              </p>
            </motion.div>

            <section id="introduction" className="mb-16 space-y-6">
              <h2 className="text-2xl font-bold">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                The Lumina API provides programmatic access to our state-of-the-art image and video enhancement models. 
                It is designed to be RESTful and easy to integrate into any workflow.
              </p>
              
              <div className="p-4 rounded-lg border border-primary/20 bg-primary/5 flex items-start gap-3">
                <Terminal className="w-5 h-5 text-primary mt-1" />
                <div>
                  <h4 className="font-bold text-sm mb-1 text-foreground">Base URL</h4>
                  <code className="text-sm text-primary">https://api.lumina.ai/v1</code>
                </div>
              </div>
            </section>

            <section id="authentication" className="mb-16 space-y-6">
              <h2 className="text-2xl font-bold">Authentication</h2>
              <p className="text-muted-foreground">
                Authenticate your requests by including your API key in the Authorization header.
              </p>
              <div className="bg-black/50 rounded-lg p-4 border border-white/10 font-mono text-sm text-muted-foreground">
                Authorization: Bearer <span className="text-primary">YOUR_API_KEY</span>
              </div>
            </section>

            <section id="example" className="mb-16 space-y-6">
              <h2 className="text-2xl font-bold">Enhance Image</h2>
              <p className="text-muted-foreground">
                POST request to upscale and enhance an image file.
              </p>

              <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
                <Tabs defaultValue="curl" onValueChange={setActiveTab}>
                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5">
                    <TabsList className="h-8 bg-transparent">
                      <TabsTrigger value="curl" className="text-xs data-[state=active]:bg-primary/20">cURL</TabsTrigger>
                      <TabsTrigger value="python" className="text-xs data-[state=active]:bg-primary/20">Python</TabsTrigger>
                      <TabsTrigger value="node" className="text-xs data-[state=active]:bg-primary/20">Node.js</TabsTrigger>
                    </TabsList>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 hover:bg-white/10"
                      onClick={handleCopy}
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                  <div className="p-4 overflow-x-auto">
                    <TabsContent value="curl" className="mt-0">
                      <pre className="font-mono text-sm text-blue-300">{codeExamples.curl}</pre>
                    </TabsContent>
                    <TabsContent value="python" className="mt-0">
                      <pre className="font-mono text-sm text-green-300">{codeExamples.python}</pre>
                    </TabsContent>
                    <TabsContent value="node" className="mt-0">
                      <pre className="font-mono text-sm text-yellow-300">{codeExamples.node}</pre>
                    </TabsContent>
                  </div>
                </Tabs>
              </div>
            </section>

            <section className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 border border-white/10 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to build?</h3>
              <p className="text-muted-foreground mb-8">Get your API key and start processing images in minutes.</p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white" onClick={handleGetApiKey}>
                Get API Key
              </Button>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
