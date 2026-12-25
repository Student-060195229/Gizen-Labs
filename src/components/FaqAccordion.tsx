import React, { useState, useEffect, useId, useMemo } from 'react';
import { FaqItem } from '../types';
import { FAQ_ITEMS } from '../data/gizenData';
import { filterFaqs } from '../utils/consultation';
import { ChevronDown, Search, X, HelpCircle } from 'lucide-react';

export interface FaqAccordionProps {
  items?: FaqItem[];
  showSearch?: boolean;
  showCategories?: boolean;
  allowMultipleOpen?: boolean;
  defaultOpenId?: string | null;
  className?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items = FAQ_ITEMS,
  showSearch = true,
  showCategories = true,
  allowMultipleOpen = true,
  defaultOpenId = items[0]?.id || null,
  className = '',
}) => {
  const componentId = useId();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map((i) => i.category)));
    return ['All', ...cats];
  }, [items]);

  const filteredItems = useMemo(() => {
    return filterFaqs(items, selectedCategory, searchQuery);
  }, [items, selectedCategory, searchQuery]);

  const jsonLdSchema = useMemo(() => {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
  }, [items]);

  useEffect(() => {
    const scriptId = `faq-json-ld-schema-${componentId.replace(/:/g, '')}`;
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }

    scriptTag.textContent = JSON.stringify(jsonLdSchema);

    return () => {
      const existingTag = document.getElementById(scriptId);
      if (existingTag) {
        existingTag.remove();
      }
    };
  }, [jsonLdSchema, componentId]);

  const toggleItem = (id: string) => {
    if (allowMultipleOpen) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Control Bar */}
      {(showSearch || showCategories) && (
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#D8E6E8] mb-8 space-y-4">
          {showSearch && (
            <div className="relative">
              <label htmlFor={`faq-search-${componentId}`} className="sr-only">
                Cari pertanyaan FAQ
              </label>
              <Search className="w-4 h-4 text-[#4F5B66] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id={`faq-search-${componentId}`}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari pertanyaan (misal: CRM, biaya tools, remote, konsultasi)..."
                className="w-full min-h-[44px] pl-11 pr-10 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#4F5B66] hover:text-[#0F3D4E] cursor-pointer"
                  aria-label="Hapus pencarian FAQ"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {showCategories && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#D8E6E8]/70">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter kategori FAQ">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#0F3D4E] text-white'
                        : 'bg-[#F7FAFB] text-[#4F5B66] border border-[#D8E6E8] hover:text-[#0F3D4E]'
                    }`}
                  >
                    {cat === 'All' ? 'Semua Kategori' : cat}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#4F5B66] tabular-nums shrink-0">
                {filteredItems.length} pertanyaan
              </span>
            </div>
          )}
        </div>
      )}

      {/* Accordion List */}
      {filteredItems.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl text-center border border-[#D8E6E8]">
          <HelpCircle className="w-8 h-8 text-[#79B8B2] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#0F3D4E] mb-1">
            Pertanyaan Tidak Ditemukan
          </h3>
          <p className="text-sm text-[#4F5B66] max-w-md mx-auto mb-5">
            Tidak ada hasil untuk &ldquo;{searchQuery}&rdquo; pada kategori yang dipilih.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="min-h-[42px] px-5 py-2 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isOpen = openIds.includes(item.id);
            const accordionHeaderId = `faq-header-${item.id}`;
            const accordionContentId = `faq-content-${item.id}`;

            return (
              <div
                key={item.id}
                id={item.id}
                className={`bg-white rounded-xl border transition-colors duration-150 ${
                  isOpen ? 'border-[#0D7476]' : 'border-[#D8E6E8] hover:border-[#9CC8C3]'
                }`}
              >
                <button
                  type="button"
                  id={accordionHeaderId}
                  aria-expanded={isOpen}
                  aria-controls={accordionContentId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full min-h-[56px] p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1 pr-2">
                    <div className="text-xs font-semibold text-[#0D7476]">
                      {item.category}
                    </div>
                    <h3 className="text-base font-bold text-[#0F3D4E] leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#0F3D4E] text-white rotate-180'
                        : 'bg-[#EFF5F6] text-[#0F3D4E]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <div
                  id={accordionContentId}
                  role="region"
                  aria-labelledby={accordionHeaderId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    <div className="px-5 pb-6 sm:px-6 border-t border-[#D8E6E8]/70">
                      <p className="pt-4 text-sm text-[#4F5B66] leading-relaxed whitespace-pre-line">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
