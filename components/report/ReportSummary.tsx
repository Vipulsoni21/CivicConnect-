import { MapPin, AlertTriangle, Info, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeverityIndicator } from "./SeverityIndicator";

interface ReportSummaryProps {
  data: any; // We'll pass the aggregated state here
  onSubmit: () => void;
  onEdit: (step: number) => void;
}

export function ReportSummary({ data, onSubmit, onEdit }: ReportSummaryProps) {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Review your report</h2>
        <p className="text-muted-foreground text-sm">
          Please check the details below before submitting.
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden border shadow-sm bg-card divide-y">
        {/* Photo Summary */}
        <div className="p-4 flex gap-4 items-start">
          <div className="h-20 w-24 shrink-0 rounded-lg overflow-hidden bg-muted relative">
            {data.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.imageUrl} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ImageIcon className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
          </div>
          <div className="flex-1 py-1">
            <h4 className="font-semibold text-sm mb-1">Photo Evidence</h4>
            <p className="text-xs text-muted-foreground">Attached successfully</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onEdit(0)} className="text-xs mt-1">Edit</Button>
        </div>

        {/* Details Summary */}
        <div className="p-4 flex gap-4 items-start">
          <div className="h-8 w-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Info className="h-4 w-4" />
          </div>
          <div className="flex-1 py-1">
            <h4 className="font-semibold text-sm mb-1 capitalize">{data.category?.replace('_', ' ')}</h4>
            <p className="text-sm text-muted-foreground line-clamp-2">{data.description}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onEdit(1)} className="text-xs mt-1">Edit</Button>
        </div>

        {/* Severity Summary */}
        <div className="p-4 flex gap-4 items-start">
          <div className="h-8 w-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div className="flex-1 py-1">
            <h4 className="font-semibold text-sm mb-2">Severity Assessment</h4>
            <SeverityIndicator score={data.severityScore || 1} />
          </div>
          <Button variant="ghost" size="sm" onClick={() => onEdit(1)} className="text-xs mt-1">Edit</Button>
        </div>

        {/* Location Summary */}
        <div className="p-4 flex gap-4 items-start">
          <div className="h-8 w-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <MapPin className="h-4 w-4" />
          </div>
          <div className="flex-1 py-1">
            <h4 className="font-semibold text-sm mb-1">Location</h4>
            <p className="text-sm text-muted-foreground">{data.location?.address}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onEdit(3)} className="text-xs mt-1">Edit</Button>
        </div>
      </div>

      <div className="text-xs text-center text-muted-foreground">
        By submitting this report, you agree to our Terms of Service and affirm that this issue is publicly visible.
      </div>

      <Button onClick={onSubmit} size="lg" className="w-full rounded-xl h-14 text-base shadow-md gap-2">
        Submit Issue
      </Button>
    </div>
  );
}
