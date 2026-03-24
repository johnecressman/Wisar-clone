'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RequestHeader } from '@/components/RequestHeader';
import { PreviewDiffCard } from '@/components/PreviewDiffCard';
import { usersApi, requestsApi, previewApi, auditApi } from '@/lib/api';
import type { Request, PreviewDiff, User, AuditLog } from '@/types';

const STEPS = ['Find User', 'Confirm', 'Preview'];

export default function DeleteUserPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [request, setRequest] = useState<Request | null>(null);
  const [preview, setPreview] = useState<PreviewDiff | null>(null);
  const [auditHistory, setAuditHistory] = useState<AuditLog[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setError(null);
    try {
      const results = await usersApi.search(searchQuery);
      setSearchResults(results);
      if (results.length === 0) setError('No active users found matching that query.');
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e.message);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectUser = async (user: User) => {
    setSelectedUser(user);
    setIsSaving(true);
    setError(null);
    try {
      const [req, history] = await Promise.all([
        requestsApi.create({ requestType: 'DELETE', userId: user.id }),
        auditApi.getForUser(user.id).catch(() => []),
      ]);
      setRequest(req);
      setAuditHistory(history);
      setStep(2);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleGoToPreview = async () => {
    if (!request || !confirmed) return;
    setIsSaving(true);
    setError(null);
    try {
      const p = await previewApi.get(request.id);
      setPreview(p);
      setStep(3);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!request) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await requestsApi.submit(request.id);
      router.push('/requests?submitted=1');
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <RequestHeader request={request} step={step} totalSteps={3} stepLabels={STEPS} />

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 border border-red-300 p-3 text-sm text-red-700">{error}</div>
      )}

      {/* Step 1: Find User */}
      {step === 1 && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-2">Find User to Deprovision</h2>
          <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded p-3 mb-4">
            This will remove all system access for the selected user. This action cannot be undone.
          </p>
          <div className="flex gap-3 mb-6">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search by User ID, Employee ID, or name..."
              className="input flex-1"
            />
            <button onClick={handleSearch} disabled={isSearching} className="btn-primary">
              {isSearching ? 'Searching...' : 'Search'}
            </button>
          </div>

          {searchResults.length > 0 && (
            <div className="divide-y divide-gray-100 border border-gray-200 rounded-lg overflow-hidden">
              {searchResults.map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleSelectUser(user)}
                  disabled={isSaving}
                  className="w-full text-left px-4 py-3 hover:bg-red-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-gray-800">
                        {user.firstName} {user.lastName}
                      </span>
                      <span className="ml-2 text-sm text-gray-500">({user.userId})</span>
                    </div>
                    <div className="text-xs text-gray-400">
                      {user.employeeId && `EMP: ${user.employeeId}`} &bull; {user.jobTitle ?? '—'}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={() => router.push('/')} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      {/* Step 2: Confirm */}
      {step === 2 && selectedUser && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">Confirm Deprovisioning</h2>

          {/* User details */}
          <div className="panel p-4 mb-4">
            <h3 className="font-semibold text-gray-700 text-sm mb-3">User Details</h3>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {[
                ['Name', `${selectedUser.firstName} ${selectedUser.middleInitial ? selectedUser.middleInitial + '.' : ''} ${selectedUser.lastName}`],
                ['User ID', selectedUser.userId],
                ['Employee ID', selectedUser.employeeId ?? '—'],
                ['User Type', selectedUser.userType],
                ['Job Title', selectedUser.jobTitle ?? '—'],
                ['Cost Center', selectedUser.costCenter ?? '—'],
                ['Company Code', selectedUser.companyCode ?? '—'],
                ['Employee', selectedUser.isEmployee ? 'Yes' : 'No'],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-gray-500 text-xs font-semibold uppercase tracking-wide">{label}</dt>
                  <dd className="text-gray-800 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Audit history */}
          {auditHistory.length > 0 && (
            <div className="panel p-4 mb-4">
              <h3 className="font-semibold text-gray-700 text-sm mb-2">Recent Activity</h3>
              <div className="divide-y divide-gray-100 max-h-32 overflow-y-auto">
                {auditHistory.map((log) => (
                  <div key={log.id} className="py-1.5 text-xs text-gray-600">
                    <span className="font-medium">{log.action}</span>
                    {' '}&mdash;{' '}
                    <span className="text-gray-400">{new Date(log.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Confirmation checkbox */}
          <label className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 w-4 h-4"
            />
            <span className="text-sm text-red-800">
              I confirm that I want to deprovision <strong>{selectedUser.firstName} {selectedUser.lastName}</strong> ({selectedUser.userId}) and remove all system access. I understand this action will be logged for audit purposes.
            </span>
          </label>

          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
            <button
              onClick={handleGoToPreview}
              disabled={!confirmed || isSaving}
              className="btn-danger"
            >
              {isSaving ? 'Loading...' : 'Preview Deprovisioning'}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Preview */}
      {step === 3 && preview && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">Deprovisioning Preview</h2>
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
            This request will deactivate the user account and revoke all system access. Audit history will be preserved.
          </div>
          <PreviewDiffCard
            preview={preview}
            onSubmit={handleSubmit}
            onBack={() => setStep(2)}
            isSubmitting={isSubmitting}
          />
        </div>
      )}
    </div>
  );
}
