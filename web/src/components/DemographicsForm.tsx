'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { CatalogData, RequestDemographics } from '@/types';

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  middleInitial: z.string().max(1).optional(),
  userId: z.string().optional(),
  workPhone: z.string().optional(),
  extension: z.string().optional(),
  facilitator: z.string().optional(),
  costCenter: z.string().optional(),
  companyCode: z.string().optional(),
  jobTitle: z.string().optional(),
  userType: z.string().min(1, 'User type is required'),
  isEmployee: z.boolean(),
  comments: z.string().optional(),
});

export type DemographicsFormValues = z.infer<typeof schema>;

interface DemographicsFormProps {
  catalog: CatalogData;
  defaultValues?: Partial<RequestDemographics>;
  onSubmit: (values: DemographicsFormValues) => Promise<void>;
  isLoading?: boolean;
  showUserId?: boolean;
}

export function DemographicsForm({
  catalog,
  defaultValues,
  onSubmit,
  isLoading,
  showUserId = true,
}: DemographicsFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<DemographicsFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      middleInitial: '',
      userId: '',
      workPhone: '',
      extension: '',
      facilitator: '',
      costCenter: '',
      companyCode: '',
      jobTitle: '',
      userType: 'STANDARD',
      isEmployee: true,
      comments: '',
      ...defaultValues,
    },
  });

  useEffect(() => {
    if (defaultValues) {
      reset({
        firstName: '',
        lastName: '',
        middleInitial: '',
        userId: '',
        workPhone: '',
        extension: '',
        facilitator: '',
        costCenter: '',
        companyCode: '',
        jobTitle: '',
        userType: 'STANDARD',
        isEmployee: true,
        comments: '',
        ...defaultValues,
      });
    }
  }, [defaultValues, reset]);

  const field = (name: keyof DemographicsFormValues, label: string, required = false) => (
    <div>
      <label className="label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input {...register(name as any)} className="input" disabled={isLoading} />
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]?.message as string}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} id="demographics-form">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {field('firstName', 'First Name', true)}
        {field('lastName', 'Last Name', true)}
        {field('middleInitial', 'Middle Initial')}
        {showUserId && field('userId', 'User ID')}

        <div>
          <label className="label">
            User Type <span className="text-red-500">*</span>
          </label>
          <select {...register('userType')} className="input" disabled={isLoading}>
            <option value="">— Select —</option>
            {catalog.userTypes.map((ut) => (
              <option key={ut.code} value={ut.code}>{ut.label}</option>
            ))}
          </select>
          {errors.userType && <p className="text-xs text-red-500 mt-1">{errors.userType.message}</p>}
        </div>

        <div>
          <label className="label">Job Title</label>
          <select {...register('jobTitle')} className="input" disabled={isLoading}>
            <option value="">— Select —</option>
            {catalog.jobTitles.map((jt) => (
              <option key={jt.code} value={jt.code}>{jt.label}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3 pt-5">
          <input type="checkbox" id="isEmployee" {...register('isEmployee')} className="w-4 h-4" disabled={isLoading} />
          <label htmlFor="isEmployee" className="text-sm font-medium text-gray-700">
            Employee (uncheck for contractor/vendor)
          </label>
        </div>

        {field('workPhone', 'Work Phone')}
        {field('extension', 'Extension')}
        {field('facilitator', 'Facilitator')}
        {field('costCenter', 'Cost Center')}
        {field('companyCode', 'Company Code')}

        <div className="md:col-span-2">
          <label className="label">Requester Comments</label>
          <textarea
            {...register('comments')}
            rows={3}
            className="input resize-none"
            disabled={isLoading}
            placeholder="Optional notes or comments..."
          />
        </div>
      </div>
    </form>
  );
}
