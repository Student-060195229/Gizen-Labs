import React, { useState, useEffect, useId, useMemo } from 'react';
import { FaqItem } from '../types';
import { FAQ_ITEMS } from '../data/gizenData';
import { 
  ChevronDown, Search, X, Check, Copy, Code, 
  Sparkles, Maximize2, Minimize2, HelpCircle 
} from 'lucide-react';

export interface FaqAccordionProps {
  items?: FaqItem[];
  title?: string;
  description?: string;
  showSearch?: boolean;
  showCategories?: boolean;
  showSchemaInspector?: boolean;
  schemaScope?: 'all' | 'filtered';
  allowMultipleOpen?: boolean;
  defaultOpenId?: string | null;
  className?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items = FAQ_ITEMS,
  title = "Pertanyaan yang Sering Diajukan",
  description = "Temukan jawaban lengkap seputar alur kerja, estimasi waktu, skema pengerjaan, dan garansi layanan di Gizen Labs.",
  showSearch = true,
  showCategories = true,
  showSchemaInspector = false,
  schemaScope = 'all',
  allowMultipleOpen = false,
  defaultOpenId = items[0]?.id || null,
  className = ""
}) => {
  const componentId = useId();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showInspectorModal, setShowInspectorModal] = useState<boolean>(false);
  const [schemaCopied, setSchemaCopied] = useState<boolean>(false);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map((i) => i.category)));
    return ['All', ...cats];
  }, [items]);

  // Filter items based on category and search query
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesQuestion = item.question.toLowerCase().includes(query);
      const matchesAnswer = item.answer.toLowerCase().includes(query);
      return matchesCategory && (matchesQuestion || matchesAnswer);
    });
  }, [items, selectedCategory, searchQuery]);

  // Determine items to include in JSON-LD Schema
  const schemaItems = schemaScope === 'filtered' ? filteredItems : items;

  // Build JSON-LD Object
  const jsonLdSchema = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": schemaItems.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    };
  }, [schemaItems]);

  const jsonLdString = useMemo(() => {
    return JSON.stringify(jsonLdSchema, null, 2);
  }, [jsonLdSchema]);

  // Dynamic DOM Script Injection & Automatic Updating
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

  // Accordion Toggles
  const toggleItem = (id: string) => {
    if (allowMultipleOpen) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  const expandAll = () => {
    setOpenIds(filteredItems.map((item) => item.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  const copyDirectLink = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copySchemaText = () => {
    navigator.clipboard.writeText(jsonLdString);
    setSchemaCopied(true);
    setTimeout(() => setSchemaCopied(false), 2000);
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Header Section if Title provided */}
      {(title || description) && (
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0F3D4E]/10 text-[#0F3D4E] font-mono text-xs font-bold uppercase tracking-widest mb-3">
            <HelpCircle className="w-4 h-4 text-[#1FA6A6]" />
            <span>Interactive FAQ & Schema Engine</span>
          </div>
          {title && (
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight leading-tight mb-3 font-heading">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-xs sm:text-sm text-[#1D1F23]/80 leading-relaxed font-sans">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Control Bar (Search & Filters) */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#D8E6E8] shadow-xs mb-8 space-y-4">
        {/* Search Input */}
        {showSearch && (
          <div className="relative">
            <label htmlFor={`faq-search-${componentId}`} className="sr-only">Cari Pertanyaan FAQ</label>
            <Search className="w-5 h-5 text-[#4F5B66] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={`faq-search-${componentId}`}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kata kunci pertanyaan atau jawaban (misal: garansi, bayar, waktu)..."
              className="w-full min-h-[48px] pl-12 pr-10 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs sm:text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#4F5B66] hover:text-[#0F3D4E] hover:bg-[#E6EEF1] transition-colors cursor-pointer"
                title="Hapus kata kunci"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Category Pills & Quick Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2 border-t border-[#E6EEF1]">
          {/* Categories */}
          {showCategories && (
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
                    selectedCategory === cat
                      ? 'bg-[#0F3D4E] text-white shadow-xs'
                      : 'bg-[#F7FAFB] text-[#4F5B66] border border-[#D8E6E8] hover:border-[#1FA6A6] hover:text-[#0F3D4E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Action Tools */}
          <div className="flex items-center justify-between sm:justify-end gap-2 text-xs font-medium text-[#4F5B66]">
            {/* Count Badge */}
            <span className="text-[11px] font-semibold text-[#0D7476] bg-[#EAF4F5] px-2.5 py-1 rounded-md border border-[#1FA6A6]/20 shrink-0">
              {filteredItems.length} Pertanyaan
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={expandAll}
                className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#D8E6E8] hover:bg-[#F7FAFB] hover:text-[#0F3D4E] transition-colors flex items-center gap-1 cursor-pointer"
                title="Buka semua accordion"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#1FA6A6]" />
                <span className="hidden sm:inline">Buka Semua</span>
              </button>
              <button
                onClick={collapseAll}
                className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#D8E6E8] hover:bg-[#F7FAFB] hover:text-[#0F3D4E] transition-colors flex items-center gap-1 cursor-pointer"
                title="Tutup semua accordion"
              >
                <Minimize2 className="w-3.5 h-3.5 text-[#1FA6A6]" />
                <span className="hidden sm:inline">Tutup Semua</span>
              </button>

              {/* JSON-LD Inspector Trigger */}
              {showSchemaInspector && (
                <button
                  onClick={() => setShowInspectorModal(true)}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#0F3D4E]/10 text-[#0F3D4E] hover:bg-[#0F3D4E] hover:text-white transition-all flex items-center gap-1.5 font-bold cursor-pointer"
                  title="Lihat JSON-LD Schema terpilih"
                >
                  <Code className="w-3.5 h-3.5 text-[#1FA6A6]" />
                  <span>Schema JSON-LD</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Accordion List */}
      {filteredItems.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl text-center border border-[#D8E6E8] shadow-xs">
          <HelpCircle className="w-10 h-10 text-[#79B8B2] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#0F3D4E] mb-1">Pertanyaan Tidak Ditemukan</h3>
          <p className="text-xs text-[#4F5B66] max-w-md mx-auto mb-4">
            Tidak ada pertanyaan yang sesuai dengan kata kunci "{searchQuery}" pada kategori {selectedCategory}.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0F3D4E] text-white text-xs font-bold hover:bg-[#188B8B] transition-colors cursor-pointer"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredItems.map((item, index) => {
            const isOpen = openIds.includes(item.id);
            const accordionHeaderId = `faq-header-${item.id}`;
            const accordionContentId = `faq-content-${item.id}`;

            return (
              <div
                key={item.id}
                id={item.id}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#1FA6A6] shadow-sm ring-1 ring-[#1FA6A6]/30'
                    : 'border-[#D8E6E8] hover:border-[#79B8B2]'
                }`}
              >
                {/* Accordion Trigger Header */}
                <div
                  id={accordionHeaderId}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-controls={accordionContentId}
                  onClick={() => toggleItem(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleItem(item.id);
                    }
                  }}
                  className="w-full min-h-[52px] p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                >
                  <div className="space-y-1.5 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0D7476] bg-[#EAF4F5] px-2 py-0.5 rounded-md border border-[#1FA6A6]/20">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-[#0F3D4E] font-heading leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                    {/* Chevron Toggle Icon */}
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 ${
                      isOpen ? 'bg-[#0F3D4E] text-[#1FA6A6] rotate-180' : 'bg-[#E6EEF1] text-[#0F3D4E]'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Accordion Expandable Body */}
                {isOpen && (
                  <div
                    id={accordionContentId}
                    role="region"
                    aria-labelledby={accordionHeaderId}
                    className="px-5 pb-6 pt-0 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#1D1F23]/80 leading-relaxed border-t border-[#E6EEF1] font-sans whitespace-pre-line animate-in fade-in duration-200"
                  >
                    <p className="pt-4 text-[#2C3E50]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* JSON-LD Schema Inspector Modal */}
      {showInspectorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1E28]/70 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-[#D8E6E8] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-[#0F3D4E] text-white flex items-center justify-between border-b border-[#1FA6A6]/20">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#1FA6A6]/20 text-[#1FA6A6]">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white font-heading">
                    Dynamic JSON-LD Schema (FAQPage)
                  </h3>
                  <p className="text-[11px] text-[#79B8B2]">
                    Secara otomatis dibuat & diinjeksikan ke `head` document
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowInspectorModal(false)}
                className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content - JSON Viewer */}
            <div className="p-5 sm:p-6 overflow-y-auto bg-[#0B1E28] text-[#79B8B2] font-mono text-xs leading-relaxed flex-1 select-all">
              <pre className="whitespace-pre-wrap break-words text-emerald-400">
                {jsonLdString}
              </pre>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 bg-[#F7FAFB] border-t border-[#D8E6E8] flex items-center justify-between gap-4">
              <span className="text-[11px] text-[#4F5B66]">
                Di-update otomatis sesuai {schemaItems.length} item FAQ aktif.
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={copySchemaText}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#1FA6A6] text-white font-bold text-xs hover:bg-[#188B8B] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {schemaCopied ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Schema JSON-LD</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setShowInspectorModal(false)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#E6EEF1] text-[#0F3D4E] font-bold text-xs hover:bg-[#D8E6E8] transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
