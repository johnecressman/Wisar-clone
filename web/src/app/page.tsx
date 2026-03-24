'use client';

import { useRouter } from 'next/navigation';

const actions = [
  {
    title: 'Add User',
    description: 'Provision a new user account and configure access rights',
    href: '/users/add',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
    color: 'bg-green-600 hover:bg-green-700',
  },
  {
    title: 'Modify Existing User',
    description: 'Update user demographics or change access permissions',
    href: '/users/modify',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    color: 'bg-blue-700 hover:bg-blue-800',
  },
  {
    title: 'Delete User',
    description: 'Deprovision a user and remove all system access',
    href: '/users/delete',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
      </svg>
    ),
    color: 'bg-red-600 hover:bg-red-700',
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">User Provisioning</h1>
        <p className="text-gray-500 text-sm mt-1">Select an action to begin a provisioning request</p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {actions.map((action) => (
          <button
            key={action.href}
            onClick={() => router.push(action.href)}
            className={`${action.color} text-white rounded-xl p-6 text-left shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-offset-2`}
          >
            <div className="mb-4 opacity-90">{action.icon}</div>
            <div className="font-bold text-lg mb-2">{action.title}</div>
            <div className="text-sm opacity-85 leading-relaxed">{action.description}</div>
          </button>
        ))}
      </div>

      {/* Info panel */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-700 mb-3">How it works</h2>
        <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
          <li>Select an action above to create a provisioning request</li>
          <li>Fill in user demographics and contact information</li>
          <li>Configure application and data access permissions using the tabbed editor</li>
          <li>Preview all changes before submitting</li>
          <li>Submit the request for processing</li>
        </ol>
      </div>
    </div>
  );
}
