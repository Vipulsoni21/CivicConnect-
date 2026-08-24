"use client";

import { useState, useEffect } from "react";
import { BrainCircuit, Check, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeverityIndicator } from "./SeverityIndicator";
import { IssueCategory } from "@/types";

interface AIAnalysisCardProps {
  imageUrl: string;
  onConfirm: (data: { category: IssueCategory; description: string; severityScore: number }) => void;
}

export function AIAnalysisCard({ imageUrl, onConfirm }: AIAnalysisCardProps) {
  const [analyzing, setAnalyzing] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock AI result state
  const [result, setResult] = useState<{ category: IssueCategory; description: string; severityScore: number }>({
    category: 'potholes',
    description: '',
    severityScore: 1
  });

  useEffect(() => {
    // Simulate AI processing delay
    const timer = setTimeout(() => {
      setResult({
        category: 'potholes',
        description: 'Large pothole approximately 1 meter wide affecting the left lane.',
        severityScore: 8
      });
      setAnalyzing(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  if (analyzing) {
    return (
      <div className="flex flex-col items-center justify-center p-12 gap-6 rounded-3xl border bg-card text-center shadow-sm">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-20"></span>
          <div className="h-16 w-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
            <BrainCircuit className="h-8 w-8 animate-pulse" />
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">AI is analyzing your photo</h3>
          <p className="text-muted-foreground text-sm">Identifying issue type and severity...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center gap-2 mb-2">
        <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
          <BrainCircuit className="h-4 w-4" />
        </div>
        <h2 className="text-xl font-bold">Analysis Complete</h2>
      </div>

      <div className="rounded-2xl overflow-hidden border shadow-sm bg-card">
        <div className="h-32 bg-muted relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl} alt="Uploaded issue" className="w-full h-full object-cover" />
        </div>
        
        <div className="p-5 space-y-5">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Category</p>
              {isEditing ? (
                <select 
                  className="w-full p-2 rounded-md border bg-background text-sm"
                  value={result.category}
                  onChange={(e) => setResult({...result, category: e.target.value as IssueCategory})}
                >
                  <option value="potholes">Road Damage (Pothole)</option>
                  <option value="garbage">Garbage / Illegal Dumping</option>
                  <option value="damaged streetlights">Broken Streetlight</option>
                  <option value="other local civic issues">Other</option>
                </select>
              ) : (
                <p className="font-semibold capitalize">{result.category.replace('_', ' ')}</p>
              )}
            </div>
            
            <Button variant="ghost" size="icon" onClick={() => setIsEditing(!isEditing)} className="h-8 w-8 text-muted-foreground">
              {isEditing ? <Check className="h-4 w-4 text-emerald-600" /> : <Edit2 className="h-4 w-4" />}
            </Button>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Description</p>
            {isEditing ? (
              <textarea 
                className="w-full p-2 rounded-md border bg-background text-sm min-h-[80px]"
                value={result.description}
                onChange={(e) => setResult({...result, description: e.target.value})}
              />
            ) : (
              <p className="text-sm">{result.description}</p>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Severity</p>
            {isEditing ? (
              <input 
                type="range" min="1" max="10" 
                value={result.severityScore}
                onChange={(e) => setResult({...result, severityScore: parseInt(e.target.value)})}
                className="w-full"
              />
            ) : null}
            <SeverityIndicator score={result.severityScore} />
          </div>
        </div>
      </div>

      <Button onClick={() => onConfirm(result)} size="lg" className="w-full rounded-xl h-14 mt-4 text-base shadow-md">
        Confirm & Continue
      </Button>
    </div>
  );
}
