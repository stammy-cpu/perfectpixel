import { UploadCloud, FileImage, FileVideo, X, CheckCircle2, Download, Sparkles } from "lucide-react";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export function UploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const { toast } = useToast();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const simulateEnhancement = useCallback(() => {
    setProgress(0);
    setIsComplete(false);
    
    toast({
      title: "Processing started!",
      description: "Your file is being enhanced with AI.",
    });

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15 + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setIsComplete(true);
        toast({
          title: "Enhancement complete!",
          description: "Your media has been enhanced successfully.",
        });
      }
      setProgress(Math.min(currentProgress, 100));
    }, 300);
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      simulateEnhancement();
    }
  }, [simulateEnhancement]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      simulateEnhancement();
    }
  };

  const resetUpload = () => {
    setFile(null);
    setProgress(0);
    setIsComplete(false);
  };

  const handleDownload = () => {
    toast({
      title: "Download started",
      description: "Your enhanced file is being prepared for download.",
    });
  };

  return (
    <section className="py-20 bg-black/20">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Start Enhancing Now</h2>
          <p className="text-muted-foreground">Drag and drop your images or videos to experience the magic.</p>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            relative rounded-3xl border-2 border-dashed transition-all duration-300 ease-out min-h-[400px] flex flex-col items-center justify-center p-12
            ${isDragging 
              ? "border-primary bg-primary/5 scale-[1.02]" 
              : "border-white/10 hover:border-white/20 bg-card/30"
            }
          `}
        >
          <AnimatePresence mode="wait">
            {!file ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-6"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-6 group">
                  <UploadCloud className={`w-10 h-10 text-muted-foreground transition-colors ${isDragging ? 'text-primary' : ''}`} />
                </div>
                <div>
                  <p className="text-xl font-medium mb-2">Drag & drop files here</p>
                  <p className="text-sm text-muted-foreground">Supports JPG, PNG, WEBP, MP4, WEBM up to 50MB</p>
                </div>
                <label htmlFor="file-upload">
                  <Button variant="secondary" className="mt-4" asChild>
                    <span>Browse Files</span>
                  </Button>
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                    onChange={handleFileSelect}
                  />
                </label>
              </motion.div>
            ) : (
              <motion.div 
                key="uploading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-background/50 backdrop-blur rounded-xl border border-white/10 p-6"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/20 text-primary">
                      {file.type.startsWith('image') ? <FileImage /> : <FileVideo />}
                    </div>
                    <div>
                      <p className="font-medium truncate max-w-[200px]">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button onClick={resetUpload} className="text-muted-foreground hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs uppercase tracking-wider font-medium text-muted-foreground">
                    <span className="flex items-center gap-2">
                      {isComplete ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span className="text-green-500">Complete</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                          <span>Enhancing with AI...</span>
                        </>
                      )}
                    </span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>

                {isComplete && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 space-y-3"
                  >
                    <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleDownload}>
                      <Download className="w-4 h-4 mr-2" />
                      Download Enhanced
                    </Button>
                    <Button variant="outline" className="w-full" onClick={resetUpload}>
                      Enhance Another
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
