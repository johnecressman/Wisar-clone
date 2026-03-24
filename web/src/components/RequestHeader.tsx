'use client';

import type { Request } from '@/types';

const STATUS_BADGE: Record<string, string> = {
  DRAFT: 'badge-gray',
  SUBMITTED: 'badge-blue',
  APPROVED: 'badge-green',
  REJECTED: 'badge-red',
  COMPLETED: 'badge-green',
};

const TYPE_LABEL: Record<string, string> = {
  ADD: 'Add User',
  MODIFY: 'Modify User',
  DELETE: 'Delete User',
};

interface RequestHeaderProps {
  request?: Request | null;
  step: number;
  totalSteps: number;
  stepLabels: string[];
}

export function RequestHeader({ request, step, totalSteps, stepLabels }: RequestHeaderProps) {
  return (
    <div className="card mb-6 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          {request ? (
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-semibold text-gray-800 text-sm">
                Request #{request.id.slice(-8).toUpperCase()}
              </span>
              <span className={STATUS_BADGE[request.status] ?? 'badge-gray'}>
                {request.status}
              </span>
              <span className="badge-blue">{TYPE_LABEL[request.requestType] ?? request.requestType}</span>
              {request.user && (
                <span className="text-sm text-gray-600">
                  &mdash; {request.user.firstName} {request.user.lastName} ({request.user.userId})
                </span>
              )}
            </div>
          ) : (
            <div className="font-semibold text-gray-500 text-sm">New Request</div>
          )}
        </div>
        <div className="text-xs text-gray-500">
          Step {step} of {totalSteps}
        </div>
      </div>

      {/* Step indicator */}
      <div className="mt-4 flex items-center gap-0">
        {stepLabels.map((label, i) => {
          const idx = i + 1;
          const isCompleted = idx < step;
          const isActive = idx === step;
          return (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                    isCompleted
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : isActive
                      ? 'bg-white border-blue-700 text-blue-700'
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}
                >
                  {isCompleted ? (
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    idx
                  )}
                </div>
                <span className={`text-xs mt-1 whitespace-nowrap ${isActive ? 'text-blue-700 font-semibold' : 'text-gray-400'}`}>
                  {label}
                </span>
              </div>
              {i < stepLabels.length - 1 && (
                <div className={`flex-1 h-0.5 mb-5 mx-1 ${isCompleted ? 'bg-blue-700' : 'bg-gray-200'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
