"use client";

import { useState } from "react";
import { ImageUploader } from "./ImageUploader";
import { AIAnalysisCard } from "./AIAnalysisCard";
import { DuplicateIssueCard } from "./DuplicateIssueCard";
import { LocationPicker } from "./LocationPicker";
import { ReportSummary } from "./ReportSummary";
import { SubmissionSuccess } from "./SubmissionSuccess";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type WizardStep = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export function ReportWizard() {
  const [step, setStep] = useState<WizardStep>(0);
  const [reportData, setReportData] = useState<any>({});

  const handleImageSelected = (imageUrl: string) => {
    setReportData({ ...reportData, imageUrl });
    setStep(1); // Go to AI Analysis
  };

  const handleAIConfirm = (data: any) => {
    setReportData({ ...reportData, ...data });
    // Mock duplicate check logic
    // If it's a pothole, let's pretend we found a duplicate
    if (data.category === 'potholes') {
      setStep(2); // Go to duplicate check
    } else {
      setStep(3); // Skip to location
    }
  };

  const handleVerifyExisting = () => {
    // Jump to success if they just verify existing
    setStep(6);
  };

  const handleReportAnyway = () => {
    setStep(3); // Continue to location
  };

  const handleLocationConfirm = (location: any) => {
    setReportData({ ...reportData, location });
    setStep(4); // Go to Summary
  };

  const handleSubmit = () => {
    // Mock API submission delay could go here
    setStep(5); // Go to Success
  };

  const goBack = () => {
    if (step > 0 && step < 5) {
      if (step === 3 && reportData.category !== 'potholes') {
        setStep(1); // skip duplicate step back
      } else {
        setStep((step - 1) as WizardStep);
      }
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {step > 0 && step < 5 && (
        <div className="mb-6 flex items-center">
          <Button variant="ghost" size="icon" onClick={goBack} className="h-8 w-8 -ml-2 rounded-full">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1 flex gap-1 px-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-primary' : 'bg-muted'}`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {step === 0 && <ImageUploader onImageSelected={handleImageSelected} />}
        {step === 1 && <AIAnalysisCard imageUrl={reportData.imageUrl} onConfirm={handleAIConfirm} />}
        {step === 2 && <DuplicateIssueCard onVerifyExisting={handleVerifyExisting} onReportAnyway={handleReportAnyway} />}
        {step === 3 && <LocationPicker onConfirm={handleLocationConfirm} />}
        {step === 4 && <ReportSummary data={reportData} onEdit={(s) => setStep(s as WizardStep)} onSubmit={handleSubmit} />}
        {(step === 5 || step === 6) && <SubmissionSuccess />}
      </div>
    </div>
  );
}
