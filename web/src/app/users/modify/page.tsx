'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RequestHeader } from '@/components/RequestHeader';
import { DemographicsForm, type DemographicsFormValues } from '@/components/DemographicsForm';
import { TabbedAccessEditor } from '@/components/TabbedAccessEditor';
import { PreviewDiffCard } from '@/components/PreviewDiffCard';
import { useCatalog } from '@/hooks/useCatalog';
import { usersApi, requestsApi, demographicsApi, accessApi, previewApi } from '@/lib/api';
import type { Request, RequestDemographics, RequestAccessItem, PreviewDiff, User, AccessType, AccessAction } from '@/types';

const STEPS = ['Find User', 'Demographics', 'Access', 'Preview'];

export default function ModifyUserPage() {
  const router = useRouter();
  const { catalog, loading: catalogLoading } = useCatalog();

  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [request, setRequest] = useState<Request | null>(null);
  const [existingAccess, setExistingAccess] = useState<RequestAccessItem[]>([]);
  const [preview, setPreview] = useState<PreviewDiff | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setError(null);
    try {
      const results = await usersApi.search(searchQuery);
      setSearchResults(results);
      if (results.length === 0) setError('No users found matching that query.');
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
      const req = await requestsApi.create({ requestType: 'MODIFY', userId: user.id });
      setRequest(req);
      // Pre-populate existing access (empty since this is new request, but catalog ready)
      setExistingAccess([]);
      setStep(2);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDemographicsSubmit = async (values: DemographicsFormValues) => {
    if (!request) return;
    setIsSaving(true);
    setError(null);
    try {
      await demographicsApi.upsert(request.id, values);
      setStep(3);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAccessSave = async (
    selections: { type: AccessType; action: AccessAction; itemId: string }[],
  ) => {
    if (!request) return;
    setIsSaving(true);
    setError(null);
    try {
      await accessApi.set(
        request.id,
        selections.map((s) => ({ accessType: s.type, action: s.action, itemId: s.itemId })),
      );
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleGoToPreview = async () => {
    if (!request) return;
    setIsSaving(true);
    setError(null);
    try {
      const p = await previewApi.get(request.id);
      setPreview(p);
      setStep(4);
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

  if (catalogLoading) {
    return <div className="flex items-center justify-center min-h-64 text-gray-500">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <RequestHeader request={request} step={step} totalSteps={4} stepLabels={STEPS} />

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 border border-red-300 p-3 text-sm text-red-700">{error}</div>
      )}

      {/* Step 1: Find User */}
      {step === 1 && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">Find User to Modify</h2>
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
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-gray-800">
                        {user.firstName} {user.lastName}
                      </span>
                      <span className="ml-2 text-sm text-gray-500">({user.userId})</span>
                    </div>
                    <div className="text-xs text-gray-400">
                      {user.employeeId && `EMP: ${user.employeeId}`} &bull; {user.jobTitle ?? '—'} &bull; {user.userType}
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

      {/* Step 2: Demographics */}
      {step === 2 && catalog && selectedUser && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-1">Update Demographics</h2>
          <p className="text-sm text-gray-500 mb-4">
            Modifying: <strong>{selectedUser.firstName} {selectedUser.lastName}</strong> ({selectedUser.userId})
          </p>
          <DemographicsForm
            catalog={catalog}
            defaultValues={{
              firstName: selectedUser.firstName,
              lastName: selectedUser.lastName,
              middleInitial: selectedUser.middleInitial,
              workPhone: selectedUser.workPhone,
              extension: selectedUser.extension,
              facilitator: selectedUser.facilitator,
              costCenter: selectedUser.costCenter,
              companyCode: selectedUser.companyCode,
              jobTitle: selectedUser.jobTitle,
              userType: selectedUser.userType,
              isEmployee: selectedUser.isEmployee,
              userId: selectedUser.userId,
            }}
            onSubmit={handleDemographicsSubmit}
            isLoading={isSaving}
          />
          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
            <button type="submit" form="demographics-form" className="btn-primary" disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Next: Access'}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Access */}
      {step === 3 && request && catalog && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">Configure Access Changes</h2>
          <TabbedAccessEditor
            catalog={catalog}
            existingItems={existingAccess}
            onSave={handleAccessSave}
            isLoading={isSaving}
          />
          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={() => setStep(2)} className="btn-secondary">Back</button>
            <button onClick={handleGoToPreview} className="btn-primary" disabled={isSaving}>
              {isSaving ? 'Loading...' : 'Preview Request'}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Preview */}
      {step === 4 && preview && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">Preview & Submit</h2>
          <PreviewDiffCard
            preview={preview}
            onSubmit={handleSubmit}
            onBack={() => setStep(3)}
            isSubmitting={isSubmitting}
          />
        </div>
      )}
    </div>
  );
}
