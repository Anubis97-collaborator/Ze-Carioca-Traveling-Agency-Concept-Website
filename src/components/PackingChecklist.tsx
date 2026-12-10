import { useEffect, useState, FormEvent } from 'react';
import { Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { DEFAULT_PACKING_ITEMS, PackingItem } from '../data/travelData';

const STORAGE_KEY = 'ze_carioca_packing_v1';

interface PackingChecklistProps {
  items?: PackingItem[];
  onItemsChange?: (items: PackingItem[]) => void;
}

export function PackingChecklist({
  items: controlledItems,
  onItemsChange,
}: PackingChecklistProps = {}) {
  const [internalItems, setInternalItems] = useState<PackingItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default items if storage is unavailable
    }
    return DEFAULT_PACKING_ITEMS;
  });

  const items = controlledItems ?? internalItems;
  const updateItems = (updater: PackingItem[] | ((prev: PackingItem[]) => PackingItem[])) => {
    const next = typeof updater === 'function' ? updater(items) : updater;
    if (onItemsChange) {
      onItemsChange(next);
    } else {
      setInternalItems(next);
    }
  };

  const [newItemTitle, setNewItemTitle] = useState('');
  const [inputError, setInputError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const packedCount = items.filter((item) => item.packed).length;

  const toggleItem = (id: string) => {
    updateItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  };

  const removeItem = (id: string) => {
    updateItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    updateItems(DEFAULT_PACKING_ITEMS);
    setInputError('');
  };

  const handleAddItem = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newItemTitle.trim();
    if (!trimmed) {
      setInputError('Enter an item before adding it to your suitcase.');
      return;
    }
    const created: PackingItem = {
      id: `custom-${Date.now()}`,
      title: trimmed,
      note: 'Added by traveler',
      packed: false,
      isDefault: false,
    };
    updateItems((prev) => [...prev, created]);
    setNewItemTitle('');
    setInputError('');
  };

  return (
    <div className="bg-white border border-[#E2E7E1] rounded-xl p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#E2E7E1]">
        <div>
          <p className="text-xs font-medium text-[#4B5B53] mb-1">
            Interactive Departure Checklist
          </p>
          <h3 className="font-display text-2xl font-semibold text-[#13221C]">
            Essential Packing List for Duckburg Tourists
          </h3>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-sm font-medium text-[#0E6F4E] tabular-nums">
            {packedCount} / {items.length} packed
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4B5B53] hover:text-[#13221C] hover:bg-[#F2F4F1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset List
          </button>
        </div>
      </div>

      <ul className="divide-y divide-[#E2E7E1]">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-4 py-4"
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={item.packed}
              className="flex items-start gap-3.5 text-left flex-1 min-h-[44px] py-1 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E] rounded"
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                  item.packed
                    ? 'bg-[#0E6F4E] border-[#0E6F4E] text-white'
                    : 'bg-white border-[#C4CEC6] group-hover:border-[#0E6F4E]'
                }`}
              >
                {item.packed && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
              </span>

              <span className="flex flex-col gap-0.5">
                <span
                  className={`text-base font-medium transition-colors ${
                    item.packed
                      ? 'line-through text-[#6E7D75]'
                      : 'text-[#13221C]'
                  }`}
                >
                  {item.title}
                </span>
                <span className="text-sm text-[#4B5B53]">{item.note}</span>
              </span>
            </button>

            {!item.isDefault && (
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.title}`}
                className="p-2.5 text-[#6E7D75] hover:text-[#B42318] hover:bg-[#FEF3F2] rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6F4E]"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
      </ul>

      <form onSubmit={handleAddItem} className="mt-6 pt-5 border-t border-[#E2E7E1]">
        <label
          htmlFor="custom-packing-input"
          className="block text-xs font-medium text-[#4B5B53] mb-2"
        >
          Add your own Rio essential
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="custom-packing-input"
            type="text"
            value={newItemTitle}
            onChange={(e) => {
              setNewItemTitle(e.target.value);
              if (inputError) setInputError('');
            }}
            placeholder="e.g., Film camera or Brazilian Portuguese phrasebook"
            className="flex-1 min-h-[44px] px-3.5 py-2 text-sm text-[#13221C] bg-[#FAF9F6] border border-[#D4DCD5] rounded-lg focus:outline-none focus:border-[#0E6F4E] focus:ring-2 focus:ring-[#0E6F4E]/20"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#13221C] hover:bg-[#243930] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#13221C]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Add Item
          </button>
        </div>
        {inputError && (
          <p role="alert" className="mt-2 text-xs font-medium text-[#B42318]">
            {inputError}
          </p>
        )}
      </form>
    </div>
  );
}
