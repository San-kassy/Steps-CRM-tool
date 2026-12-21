import { CircleAlert } from 'lucide-react';
import { useConnectivity } from '../hooks/useConnectivity';
import { checkNow } from '../services/connectivity';

const MESSAGES = {
  offline: 'You are offline.',
  unreachable: 'Cannot reach the server.',
};

const ConnectivityBanner = () => {
  const status = useConnectivity();
  if (status === 'online') return null;
  return (
    <div className="flex items-center justify-center gap-2 border-b border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950 sm:gap-3 sm:text-sm">
      <CircleAlert aria-hidden="true" className="h-4 w-4 shrink-0 text-amber-700" />
      <span role="status" aria-live="polite" className="whitespace-nowrap">
        <span className="font-semibold">{MESSAGES[status]}</span>
        <span className="hidden sm:inline"> Check your connection and try again.</span>
      </span>
      <button
        type="button"
        onClick={checkNow}
        className="shrink-0 whitespace-nowrap border-amber-300 px-2 py-1 font-semibold text-amber-900 hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:ring-offset-1"
      >
        Retry now
      </button>
    </div>
  );
};

export default ConnectivityBanner;
