import { Loader2 } from 'lucide-react';

export default function LoadingScreen({ message }) {
  return (
    <div className="loading-screen">
      <Loader2 size={36} className="loading-icon" />
      <div className="loading-text">{message}</div>
    </div>
  );
}
