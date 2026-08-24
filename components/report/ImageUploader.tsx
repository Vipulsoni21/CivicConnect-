"use client";

import { useState, useRef } from "react";
import { Camera, UploadCloud, X, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onImageSelected: (imageUrl: string) => void;
}

export function ImageUploader({ onImageSelected }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    // For mock purposes, just create an object URL
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleConfirm = () => {
    if (preview) {
      onImageSelected(preview);
    }
  };

  if (preview) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <div className="relative rounded-2xl overflow-hidden border shadow-sm aspect-[4/3] bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <Button 
            variant="destructive" 
            size="icon" 
            className="absolute top-2 right-2 h-8 w-8 rounded-full shadow-md"
            onClick={() => setPreview(null)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <Button onClick={handleConfirm} size="lg" className="w-full rounded-xl h-14 text-base">
          Use This Photo
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">What&apos;s wrong in your neighborhood?</h2>
        <p className="text-muted-foreground text-sm">
          Photos help us understand and prioritize the problem.
        </p>
      </div>

      <div 
        className={cn(
          "relative flex flex-col items-center justify-center p-8 gap-4 rounded-3xl border-2 border-dashed transition-colors",
          dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 bg-slate-50/50 hover:bg-slate-50"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="h-20 w-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2">
          <ImageIcon className="h-10 w-10" />
        </div>
        
        <p className="text-sm font-medium text-center hidden sm:block">
          Drag and drop your photo here, or click to browse
        </p>
        
        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleChange}
        />
        
        <div className="flex flex-col sm:flex-row w-full gap-3 mt-2 z-10">
          <Button 
            onClick={() => fileInputRef.current?.click()} 
            className="w-full rounded-xl h-12 shadow-md gap-2"
          >
            <Camera className="h-4 w-4" />
            Take Photo
          </Button>
          <Button 
            variant="outline" 
            onClick={() => fileInputRef.current?.click()} 
            className="w-full rounded-xl h-12 gap-2"
          >
            <UploadCloud className="h-4 w-4" />
            Upload Photo
          </Button>
        </div>
      </div>
    </div>
  );
}
