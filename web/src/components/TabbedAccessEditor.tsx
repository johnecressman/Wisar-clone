'use client';

import { useState, useMemo } from 'react';
import { DualListSelector, type ListItem } from './DualListSelector';
import type { CatalogData, RequestAccessItem, AccessType, AccessAction } from '@/types';

interface TabConfig {
  key: AccessType;
  label: string;
  getItems: (catalog: CatalogData) => ListItem[];
}

const TABS: TabConfig[] = [
  {
    key: 'APPLICATION',
    label: 'Applications',
    getItems: (c) => c.applications.map((a) => ({ id: a.id, label: a.name, description: a.description })),
  },
  {
    key: 'DATA_SHARE',
    label: 'Data Shares / X Drive',
    getItems: (c) => c.dataShares.map((d) => ({ id: d.id, label: d.name, description: d.path })),
  },
  {
    key: 'PUBLIC_FOLDER',
    label: 'Shared Mail / Public Folders',
    getItems: (c) => c.publicFolders.map((p) => ({ id: p.id, label: p.name, description: p.path })),
  },
  {
    key: 'MAIL_LIST',
    label: 'Mail Lists',
    getItems: (c) => c.mailLists.map((m) => ({ id: m.id, label: m.name, description: m.email })),
  },
  {
    key: 'APPLICATION_CLASS',
    label: 'Optional App Classes',
    getItems: (c) => c.applicationClasses.map((a) => ({ id: a.id, label: a.name, description: a.description })),
  },
];

interface AccessSelection {
  type: AccessType;
  action: AccessAction;
  itemId: string;
}

interface TabbedAccessEditorProps {
  catalog: CatalogData;
  existingItems?: RequestAccessItem[];
  onSave: (selections: AccessSelection[]) => Promise<void>;
  isLoading?: boolean;
}

export function TabbedAccessEditor({ catalog, existingItems = [], onSave, isLoading }: TabbedAccessEditorProps) {
  const [activeTab, setActiveTab] = useState<AccessType>('APPLICATION');
  const [saved, setSaved] = useState(false);

  // Per-tab selections: Map<accessType, Set<itemId>>
  const [selections, setSelections] = useState<Map<AccessType, Set<string>>>(() => {
    const map = new Map<AccessType, Set<string>>();
    for (const tab of TABS) map.set(tab.key, new Set());
    for (const item of existingItems) {
      if (item.action === 'ADD') {
        const key = item.accessType;
        const id =
          item.applicationId ?? item.appClassId ?? item.dataShareId ?? item.publicFolderId ?? item.mailListId ?? '';
        if (id) map.get(key)?.add(id);
      }
    }
    return map;
  });

  const currentTab = TABS.find((t) => t.key === activeTab)!;
  const allAvailable = currentTab.getItems(catalog);
  const selectedIds = selections.get(activeTab) ?? new Set();

  const availableItems = useMemo(
    () => allAvailable.filter((i) => !selectedIds.has(i.id)),
    [allAvailable, selectedIds],
  );

  const selectedItems = useMemo(
    () => allAvailable.filter((i) => selectedIds.has(i.id)),
    [allAvailable, selectedIds],
  );

  const handleAdd = (items: ListItem[]) => {
    setSelections((prev) => {
      const next = new Map(prev);
      const current = new Set(next.get(activeTab));
      items.forEach((i) => current.add(i.id));
      next.set(activeTab, current);
      return next;
    });
    setSaved(false);
  };

  const handleRemove = (items: ListItem[]) => {
    setSelections((prev) => {
      const next = new Map(prev);
      const current = new Set(next.get(activeTab));
      items.forEach((i) => current.delete(i.id));
      next.set(activeTab, current);
      return next;
    });
    setSaved(false);
  };

  const handleSave = async () => {
    const allSelections: AccessSelection[] = [];
    for (const tab of TABS) {
      const ids = selections.get(tab.key) ?? new Set();
      ids.forEach((id) => {
        allSelections.push({ type: tab.key, action: 'ADD', itemId: id });
      });
    }
    await onSave(allSelections);
    setSaved(true);
  };

  const countForTab = (key: AccessType) => selections.get(key)?.size ?? 0;
  const totalCount = TABS.reduce((sum, t) => sum + countForTab(t.key), 0);

  return (
    <div>
      {/* Tabs */}
      <div className="border-b border-gray-200 mb-4">
        <nav className="flex gap-0 overflow-x-auto">
          {TABS.map((tab) => {
            const count = countForTab(tab.key);
            const isActive = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  isActive
                    ? 'border-blue-700 text-blue-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {count > 0 && (
                  <span className="ml-1.5 badge-blue text-xs">{count}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Dual list */}
      <DualListSelector
        available={availableItems}
        selected={selectedItems}
        onAdd={handleAdd}
        onRemove={handleRemove}
        availableTitle="Available"
        selectedTitle="Selected"
        disabled={isLoading}
      />

      {/* Save bar */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200">
        <span className="text-xs text-gray-500">
          {totalCount} total item{totalCount !== 1 ? 's' : ''} selected across all tabs
        </span>
        <div className="flex items-center gap-3">
          {saved && <span className="text-xs text-green-600 font-medium">Draft saved</span>}
          <button onClick={handleSave} disabled={isLoading} className="btn-primary text-sm">
            {isLoading ? 'Saving...' : 'Save Access Draft'}
          </button>
        </div>
      </div>
    </div>
  );
}
