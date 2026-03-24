'use client';

import { useState, useMemo } from 'react';

export interface ListItem {
  id: string;
  label: string;
  description?: string;
}

interface DualListSelectorProps {
  available: ListItem[];
  selected: ListItem[];
  onAdd: (items: ListItem[]) => void;
  onRemove: (items: ListItem[]) => void;
  availableTitle?: string;
  selectedTitle?: string;
  disabled?: boolean;
}

export function DualListSelector({
  available,
  selected,
  onAdd,
  onRemove,
  availableTitle = 'Available',
  selectedTitle = 'Selected',
  disabled = false,
}: DualListSelectorProps) {
  const [availableSearch, setAvailableSearch] = useState('');
  const [selectedSearch, setSelectedSearch] = useState('');
  const [checkedAvailable, setCheckedAvailable] = useState<Set<string>>(new Set());
  const [checkedSelected, setCheckedSelected] = useState<Set<string>>(new Set());

  const filteredAvailable = useMemo(() => {
    const q = availableSearch.toLowerCase();
    return available.filter(
      (i) => i.label.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q),
    );
  }, [available, availableSearch]);

  const filteredSelected = useMemo(() => {
    const q = selectedSearch.toLowerCase();
    return selected.filter(
      (i) => i.label.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q),
    );
  }, [selected, selectedSearch]);

  const toggleAvailable = (id: string) => {
    setCheckedAvailable((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelected = (id: string) => {
    setCheckedSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleAdd = () => {
    const items = available.filter((i) => checkedAvailable.has(i.id));
    onAdd(items);
    setCheckedAvailable(new Set());
  };

  const handleRemove = () => {
    const items = selected.filter((i) => checkedSelected.has(i.id));
    onRemove(items);
    setCheckedSelected(new Set());
  };

  const handleAddAll = () => {
    onAdd(filteredAvailable);
    setCheckedAvailable(new Set());
  };

  const handleRemoveAll = () => {
    onRemove(filteredSelected);
    setCheckedSelected(new Set());
  };

  return (
    <div className="flex gap-3 h-72">
      {/* Available */}
      <div className="flex-1 flex flex-col panel overflow-hidden">
        <div className="px-3 py-2 border-b border-gray-200 bg-gray-100">
          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
            {availableTitle} ({available.length})
          </div>
          <input
            type="text"
            placeholder="Search..."
            value={availableSearch}
            onChange={(e) => setAvailableSearch(e.target.value)}
            className="input text-xs py-1"
            disabled={disabled}
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredAvailable.length === 0 ? (
            <div className="text-xs text-gray-400 text-center py-4">No items</div>
          ) : (
            filteredAvailable.map((item) => (
              <label
                key={item.id}
                className={`flex items-start gap-2 px-3 py-2 cursor-pointer hover:bg-blue-50 border-b border-gray-100 last:border-0 ${
                  checkedAvailable.has(item.id) ? 'bg-blue-50' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={checkedAvailable.has(item.id)}
                  onChange={() => toggleAvailable(item.id)}
                  className="mt-0.5 shrink-0"
                  disabled={disabled}
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">{item.label}</div>
                  {item.description && (
                    <div className="text-xs text-gray-500 truncate">{item.description}</div>
                  )}
                </div>
              </label>
            ))
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center justify-center gap-2 py-4">
        <button
          onClick={handleAdd}
          disabled={disabled || checkedAvailable.size === 0}
          title="Add selected"
          className="btn-primary text-xs px-2 py-1 disabled:opacity-40"
        >
          Add &rarr;
        </button>
        <button
          onClick={handleAddAll}
          disabled={disabled || filteredAvailable.length === 0}
          title="Add all"
          className="btn-outline text-xs px-2 py-1 disabled:opacity-40"
        >
          All &rarr;
        </button>
        <div className="w-px h-4 bg-gray-300" />
        <button
          onClick={handleRemove}
          disabled={disabled || checkedSelected.size === 0}
          title="Remove selected"
          className="btn-danger text-xs px-2 py-1 disabled:opacity-40"
        >
          &larr; Remove
        </button>
        <button
          onClick={handleRemoveAll}
          disabled={disabled || filteredSelected.length === 0}
          title="Remove all"
          className="btn-outline text-xs px-2 py-1 disabled:opacity-40"
        >
          &larr; All
        </button>
      </div>

      {/* Selected */}
      <div className="flex-1 flex flex-col panel overflow-hidden">
        <div className="px-3 py-2 border-b border-gray-200 bg-gray-100">
          <div className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
            {selectedTitle} ({selected.length})
          </div>
          <input
            type="text"
            placeholder="Search..."
            value={selectedSearch}
            onChange={(e) => setSelectedSearch(e.target.value)}
            className="input text-xs py-1"
            disabled={disabled}
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredSelected.length === 0 ? (
            <div className="text-xs text-gray-400 text-center py-4">None selected</div>
          ) : (
            filteredSelected.map((item) => (
              <label
                key={item.id}
                className={`flex items-start gap-2 px-3 py-2 cursor-pointer hover:bg-red-50 border-b border-gray-100 last:border-0 ${
                  checkedSelected.has(item.id) ? 'bg-red-50' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={checkedSelected.has(item.id)}
                  onChange={() => toggleSelected(item.id)}
                  className="mt-0.5 shrink-0"
                  disabled={disabled}
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">{item.label}</div>
                  {item.description && (
                    <div className="text-xs text-gray-500 truncate">{item.description}</div>
                  )}
                </div>
              </label>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
