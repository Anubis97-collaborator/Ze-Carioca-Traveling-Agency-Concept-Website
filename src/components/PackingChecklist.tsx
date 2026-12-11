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
    <div className="bg-white border-[1.5px] border-[#1B2B20] p-4 sm:p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b-[1.5px] border-[#1B2B20]">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84724] mb-1">
            Interactive Departure Checklist
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-[#1B2B20]">
            Essential Packing List for Duckburg Tourists
          </h3>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-sm font-bold text-[#164E36] tabular-nums">
            {packedCount} / {items.length} packed
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#1B2B20] bg-[#FAF7F0] hover:bg-[#EFE9DB] border border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset List
          </button>
        </div>
      </div>

      <ul className="divide-y divide-[#1B2B20]/15">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-4 py-4"
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={item.packed}
              className="flex items-start gap-3.5 text-left flex-1 min-h-[44px] py-1 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
            >
              <span
                className={`mt-0.5 w-5 h-5 border-[1.5px] flex items-center justify-center shrink-0 transition-colors duration-150 ${
                  item.packed
                    ? 'bg-[#164E36] border-[#1B2B20] text-[#F8F5EE]'
                    : 'bg-white border-[#1B2B20] group-hover:bg-[#EFE9DB]'
                }`}
              >
                {item.packed && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
              </span>

              <span className="flex flex-col gap-0.5">
                <span
                  className={`text-base font-medium transition-colors ${
                    item.packed
                      ? 'line-through text-[#425246]'
                      : 'text-[#1B2B20]'
                  }`}
                >
                  {item.title}
                </span>
                <span className="text-xs text-[#425246]">{item.note}</span>
              </span>
            </button>

            {!item.isDefault && (
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.title}`}
                className="p-2.5 text-[#425246] hover:text-[#B84724] hover:bg-[#FAF7F0] border border-transparent hover:border-[#B84724] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E36]"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
      </ul>

      <form onSubmit={handleAddItem} className="mt-6 pt-5 border-t-[1.5px] border-[#1B2B20]">
        <label
          htmlFor="custom-packing-input"
          className="block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#425246] mb-2"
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
            className="flex-1 min-h-[44px] px-3.5 py-2 text-sm text-[#1B2B20] bg-[#FAF7F0] border-[1.5px] border-[#1B2B20] focus:outline-none focus:border-[#164E36] focus:ring-2 focus:ring-[#164E36]/20"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#F8F5EE] bg-[#164E36] hover:bg-[#103A28] border-[1.5px] border-[#1B2B20] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#164E36]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Add Item
          </button>
        </div>
        {inputError && (
          <p role="alert" className="mt-2 text-xs font-semibold text-[#B84724]">
            {inputError}
          </p>
        )}
      </form>
    </div>
  );
}
