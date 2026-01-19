import type { ContractStatus } from '../../types';
import { STATUS_LABELS } from '../../types';

interface StatusTimelineProps {
  currentStatus: ContractStatus;
}

const LIFECYCLE_ORDER: ContractStatus[] = ['created', 'approved', 'sent', 'signed', 'locked'];

export function StatusTimeline({ currentStatus }: StatusTimelineProps) {
  if (currentStatus === 'revoked') {
    return (
      <div className="flex items-center gap-3 p-3 sm:p-4 bg-status-revoked/10 border border-status-revoked/30 rounded-lg text-status-revoked text-sm sm:text-base font-medium">
        <svg width="20" height="20" className="sm:w-6 sm:h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
        <span>Contract has been revoked</span>
      </div>
    );
  }

  const currentIndex = LIFECYCLE_ORDER.indexOf(currentStatus);

  return (
    <div className="flex items-start py-2 sm:py-4 overflow-x-auto">
      {LIFECYCLE_ORDER.map((status, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;

        return (
          <div key={status} className="flex flex-col items-center relative flex-1 min-w-[56px] sm:min-w-0">
            <div
              className={`
                w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center relative z-10
                transition-all duration-250 shrink-0
                ${isCompleted ? 'bg-status-approved text-white' : ''}
                ${isCurrent ? 'bg-accent text-text-inverse shadow-[0_0_0_3px_rgba(240,165,0,0.15)] sm:shadow-[0_0_0_4px_rgba(240,165,0,0.15)]' : ''}
                ${isPending ? 'bg-bg-tertiary border-2 border-border-primary text-text-muted' : ''}
              `}
            >
              {isCompleted ? (
                <svg width="12" height="12" className="sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20,6 9,17 4,12" />
                </svg>
              ) : (
                <span className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-current ${isCurrent ? 'animate-pulse' : ''}`} />
              )}
            </div>
            
            {index < LIFECYCLE_ORDER.length - 1 && (
              <div
                className={`
                  absolute top-3 sm:top-4 left-[calc(50%+12px)] sm:left-[calc(50%+16px)] w-[calc(100%-24px)] sm:w-[calc(100%-32px)] h-0.5 z-0
                  ${isCompleted ? 'bg-status-approved' : 'bg-border-primary'}
                `}
              />
            )}
            
            <span className={`text-[0.625rem] sm:text-xs font-medium mt-2 sm:mt-3 text-center whitespace-nowrap ${isCurrent ? 'text-accent' : 'text-text-muted'}`}>
              {STATUS_LABELS[status]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
