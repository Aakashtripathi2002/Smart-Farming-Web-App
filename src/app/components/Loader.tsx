import { Loader2 } from 'lucide-react';

interface LoaderProps {
  message?: string;
}

export function Loader({ message = 'Loading...' }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="h-12 w-12 text-[#2E7D32] animate-spin" />
      <p className="mt-4 text-gray-600">{message}</p>
    </div>
  );
}
