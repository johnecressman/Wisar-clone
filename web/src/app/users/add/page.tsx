'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RequestHeader } from '@/components/RequestHeader';
import { DemographicsForm, type DemographicsFormValues } from '@/components/DemographicsForm';
import { TabbedAccessEditor } from '@/components/TabbedAccessEditor';
import { PreviewDiffCard } from '@/components/PreviewDiffCard';
import { useCatalog } from '@/hooks/useCatalog';
import { requestsApi, demographicsApi, accessApi, previewApi } from '@/lib/api';
import type { Request, PreviewDiff, AccessType, AccessAction } from '@/types';

const STEPS = ['Demographics', 'Access', 'Preview'];

export default function AddUserPage() {
  const router = useRouter();
  const { catalog, loading: catalogLoading, error: catalogError } = useCatalog();

  const [step, setStep] = useState(1);
  const [request, setRequest] = useState<Request | null>(null);
  const [preview, setPreview] = useState<PreviewDiff | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDemographicsSubmit = async (values: DemographicsFormValues) => {
    setIsSaving(true);
    setError(null);
    try {
      let req = request;
      if (!req) {
        req = await requestsApi.create({ requestType: 'ADD' });
        setRequest(req);
      }
      await demographicsApi.upsert(req.id, values);
      setStep(2);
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

  if (catalogLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-gray-500">Loading catalog data...</div>
      </div>
    );
  }

  if (catalogError || !catalog) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="rounded-lg bg-red-50 border border-red-300 p-4 text-red-700">
          Failed to load catalog: {catalogError}. Is the API running?
        </div>
        <button className="btn-secondary mt-4" onClick={() => router.push('/')}>Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <RequestHeader request={request} step={step} totalSteps={3} stepLabels={STEPS} />

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 border border-red-300 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Step 1: Demographics */}
      {step === 1 && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">User Demographics</h2>
          <DemographicsForm
            catalog={catalog}
            onSubmit={handleDemographicsSubmit}
            isLoading={isSaving}
            showUserId={true}
          />
          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={() => router.push('/')} className="btn-secondary">Cancel</button>
            <button
              type="submit"
              form="demographics-form"
              className="btn-primary"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Next: Access'}
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Access */}
      {step === 2 && request && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">Configure Access</h2>
          <TabbedAccessEditor
            catalog={catalog}
            onSave={handleAccessSave}
            isLoading={isSaving}
          />
          <div className="flex justify-between mt-6 pt-4 border-t border-gray-200">
            <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
            <button onClick={handleGoToPreview} className="btn-primary" disabled={isSaving}>
              {isSaving ? 'Loading...' : 'Preview Request'}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Preview */}
      {step === 3 && preview && (
        <div className="card p-6">
          <h2 className="font-bold text-gray-800 text-lg mb-4">Preview & Submit</h2>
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
