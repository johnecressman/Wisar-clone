'use client';

import type { PreviewDiff, AccessType } from '@/types';

const FIELD_LABELS: Record<string, string> = {
  firstName: 'First Name', lastName: 'Last Name', middleInitial: 'Middle Initial',
  workPhone: 'Work Phone', extension: 'Extension', facilitator: 'Facilitator',
  costCenter: 'Cost Center', companyCode: 'Company Code', jobTitle: 'Job Title',
  userType: 'User Type', isEmployee: 'Employee Flag', userId: 'User ID', comments: 'Comments',
};

const ACCESS_TYPE_LABELS: Record<AccessType, string> = {
  APPLICATION: 'Applications',
  APPLICATION_CLASS: 'Application Classes',
  DATA_SHARE: 'Data Shares / X Drive',
  PUBLIC_FOLDER: 'Shared Mail / Public Folders',
  MAIL_LIST: 'Mail Lists',
};

interface PreviewDiffCardProps {
  preview: PreviewDiff;
  onSubmit: () => Promise<void>;
  onBack: () => void;
  isSubmitting?: boolean;
}

export function PreviewDiffCard({ preview, onSubmit, onBack, isSubmitting }: PreviewDiffCardProps) {
  const changedFields = preview.demographicsDiff?.filter((f) => f.changed) ?? [];
  const accessTypes = Object.keys(preview.accessDiff) as AccessType[];
  const hasAccess = accessTypes.some(
    (t) => preview.accessDiff[t].adds.length > 0 || preview.accessDiff[t].removes.length > 0,
  );

  return (
    <div className="space-y-6">
      {/* Warnings */}
      {preview.warnings.length > 0 && (
        <div className="rounded-lg border border-yellow-300 bg-yellow-50 p-4">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold text-yellow-800">Validation Warnings</span>
          </div>
          <ul className="space-y-1">
            {preview.warnings.map((w, i) => (
              <li key={i} className="text-sm text-yellow-700 flex items-start gap-1.5">
                <span className="mt-0.5">•</span> {w}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Demographics diff */}
      {preview.demographicsDiff && (
        <div className="card overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="font-semibold text-gray-700 text-sm">Demographics Changes</h3>
            {changedFields.length === 0 && (
              <p className="text-xs text-gray-500 mt-0.5">No changes to demographics</p>
            )}
          </div>
          {changedFields.length > 0 && (
            <div className="divide-y divide-gray-100">
              <div className="grid grid-cols-3 px-4 py-2 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <div>Field</div>
                <div>Current Value</div>
                <div>Requested Value</div>
              </div>
              {changedFields.map((field) => (
                <div key={field.field} className="grid grid-cols-3 px-4 py-2 text-sm hover:bg-gray-50">
                  <div className="font-medium text-gray-700">{FIELD_LABELS[field.field] ?? field.field}</div>
                  <div className="text-gray-500">
                    {field.current !== null && field.current !== undefined ? String(field.current) : (
                      <em className="text-gray-400">—</em>
                    )}
                  </div>
                  <div className={field.changed ? 'text-blue-700 font-medium' : 'text-gray-700'}>
                    {field.requested !== null && field.requested !== undefined ? String(field.requested) : (
                      <em className="text-gray-400">—</em>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Access diff */}
      {hasAccess && (
        <div className="card overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="font-semibold text-gray-700 text-sm">Access Changes</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {accessTypes.map((type) => {
              const { adds, removes } = preview.accessDiff[type];
              if (adds.length === 0 && removes.length === 0) return null;
              return (
                <div key={type} className="px-4 py-3">
                  <div className="font-medium text-gray-700 text-sm mb-2">{ACCESS_TYPE_LABELS[type]}</div>
                  <div className="flex gap-6 flex-wrap">
                    {adds.length > 0 && (
                      <div>
                        <div className="text-xs font-semibold text-green-700 mb-1">Adding</div>
                        {adds.map((a) => (
                          <div key={a.id} className="flex items-center gap-1 text-sm text-green-800">
                            <span className="text-green-500">+</span> {a.label}
                          </div>
                        ))}
                      </div>
                    )}
                    {removes.length > 0 && (
                      <div>
                        <div className="text-xs font-semibold text-red-700 mb-1">Removing</div>
                        {removes.map((r) => (
                          <div key={r.id} className="flex items-center gap-1 text-sm text-red-800">
                            <span className="text-red-500">-</span> {r.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Notifications */}
      {preview.notifications.length > 0 && (
        <div className="card p-4">
          <h3 className="font-semibold text-gray-700 text-sm mb-2">Notification Recipients</h3>
          <div className="flex flex-wrap gap-2">
            {preview.notifications.map((n) => (
              <span key={n.id} className="badge-blue">
                {n.name ? `${n.name} <${n.email}>` : n.email}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4">
        <button onClick={onBack} className="btn-secondary" disabled={isSubmitting}>
          &larr; Back
        </button>
        <button
          onClick={onSubmit}
          disabled={!preview.canSubmit || isSubmitting}
          className="btn-primary"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </div>
    </div>
  );
}
