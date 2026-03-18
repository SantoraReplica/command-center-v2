import { AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlockerItemProps {
  id: string;
  type: string;
  message: string;
  translatedError?: string;
  suggestedFix?: string;
  createdAt: string;
  onResolve: (id: string) => void;
}

export function BlockerItem({
  id,
  type,
  message,
  translatedError,
  suggestedFix,
  createdAt,
  onResolve
}: BlockerItemProps) {
  const isError = type === 'error' || type === 'crash';
  
  return (
    <div className={`p-3 rounded-lg border ${isError ? 'border-red-200 bg-red-50' : 'border-yellow-200 bg-yellow-50'}`}>
      <div className="flex items-start gap-3">
        <AlertCircle className={`w-5 h-5 mt-0.5 ${isError ? 'text-red-600' : 'text-yellow-600'}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {type}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(createdAt).toLocaleTimeString()}
            </span>
          </div>
          <p className="text-sm font-medium mt-1">{message}</p>
          
          {translatedError && (
            <div className="mt-2 text-sm text-red-700">
              <strong>Issue:</strong> {translatedError}
            </div>
          )}
          
          {suggestedFix && (
            <div className="mt-1 text-sm text-green-700">
              <strong>Fix:</strong> {suggestedFix}
            </div>
          )}
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onResolve(id)}
        >
          <CheckCircle className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
