'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { requestsApi } from '@/lib/api';
import type { Request } from '@/types';

const STATUS_BADGE: Record<string, string> = {
  DRAFT: 'badge-gray',
  SUBMITTED: 'badge-blue',
  APPROVED: 'badge-green',
  REJECTED: 'badge-red',
  COMPLETED: 'badge-green',
};

const TYPE_COLORS: Record<string, string> = {
  ADD: 'text-green-700',
  MODIFY: 'text-blue-700',
  DELETE: 'text-red-700',
};

function RequestsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const submitted = searchParams.get('submitted');

  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    requestsApi
      .list()
      .then(setRequests)
      .catch((e) => setError(e?.response?.data?.message ?? e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Provisioning Requests</h1>
          <p className="text-sm text-gray-500 mt-1">All submitted and draft provisioning requests</p>
        </div>
        <button onClick={() => router.push('/')} className="btn-primary">
          + New Request
        </button>
      </div>

      {submitted && (
        <div className="mb-4 rounded-lg bg-green-50 border border-green-300 p-3 text-sm text-green-800 flex items-center gap-2">
          <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Request submitted successfully.
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 border border-red-300 p-3 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <div className="text-center py-16 text-gray-400">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          No requests found. <button onClick={() => router.push('/')} className="text-blue-600 underline">Create one</button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <th className="text-left px-4 py-3">Request ID</th>
                <th className="text-left px-4 py-3">Type</th>
                <th className="text-left px-4 py-3">User</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Created</th>
                <th className="text-left px-4 py-3">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">
                    #{req.id.slice(-8).toUpperCase()}
                  </td>
                  <td className={`px-4 py-3 font-semibold ${TYPE_COLORS[req.requestType] ?? ''}`}>
                    {req.requestType}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    {req.user ? (
                      <div>
                        <div className="font-medium">
                          {req.user.firstName} {req.user.lastName}
                        </div>
                        <div className="text-xs text-gray-400">{req.user.userId}</div>
                      </div>
                    ) : req.demographics ? (
                      <div>
                        <div className="font-medium">
                          {req.demographics.firstName} {req.demographics.lastName}
                        </div>
                        <div className="text-xs text-gray-400">
                          {req.demographics.userId ?? 'New user'}
                        </div>
                      </div>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={STATUS_BADGE[req.status] ?? 'badge-gray'}>{req.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(req.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {req.submittedAt ? new Date(req.submittedAt).toLocaleDateString() : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function RequestsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-64 text-gray-400">Loading...</div>}>
      <RequestsContent />
    </Suspense>
  );
}
