"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, SlidersHorizontal, ChevronDown, ArrowUpDown } from "lucide-react"
import { ProductCard } from "@/components/product/ProductCard"
import type { Product, ProductCategory, ProductGender, ProductSize } from "@/types/product"

const EASE = [0.16, 1, 0.3, 1] as const

/* ─── Filter config ─── */
const CATEGORIES: { value: ProductCategory | "todas"; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "tops", label: "Tops" },
  { value: "leggings", label: "Leggings" },
  { value: "conjuntos", label: "Conjuntos" },
  { value: "shorts", label: "Shorts" },
  { value: "jaquetas", label: "Jaquetas" },
]

const GENDERS: { value: ProductGender | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "feminino", label: "Feminino" },
  { value: "masculino", label: "Masculino" },
  { value: "unissex", label: "Unissex" },
]

const SIZES: ProductSize[] = ["PP", "P", "M", "G", "GG"]

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevância" },
  { value: "price-asc", label: "Menor preço" },
  { value: "price-desc", label: "Maior preço" },
  { value: "newest", label: "Novidades" },
] as const

type SortValue = (typeof SORT_OPTIONS)[number]["value"]

/* ─── Price range ─── */
const PRICE_RANGES = [
  { label: "Até R$ 150", min: 0, max: 150 },
  { label: "R$ 150–250", min: 150, max: 250 },
  { label: "R$ 250–400", min: 250, max: 400 },
  { label: "Acima de R$ 400", min: 400, max: Infinity },
]

interface CatalogClientProps {
  products: Product[]
}

export function CatalogClient({ products }: CatalogClientProps) {
  const [category, setCategory] = useState<ProductCategory | "todas">("todas")
  const [gender, setGender] = useState<ProductGender | "todos">("todos")
  const [sizes, setSizes] = useState<ProductSize[]>([])
  const [priceRange, setPriceRange] = useState<number | null>(null)
  const [sort, setSort] = useState<SortValue>("relevance")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [onlyNew, setOnlyNew] = useState(false)

  const toggleSize = (s: ProductSize) =>
    setSizes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))

  const clearAll = () => {
    setCategory("todas")
    setGender("todos")
    setSizes([])
    setPriceRange(null)
    setOnlyNew(false)
    setSort("relevance")
  }

  const activeCount =
    (category !== "todas" ? 1 : 0) +
    (gender !== "todos" ? 1 : 0) +
    sizes.length +
    (priceRange !== null ? 1 : 0) +
    (onlyNew ? 1 : 0)

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (category !== "todas" && p.category !== category) return false
      if (gender !== "todos" && p.gender !== gender) return false
      if (sizes.length > 0 && !sizes.some((s) => p.sizes.includes(s))) return false
      if (priceRange !== null) {
        const range = PRICE_RANGES[priceRange]
        if (p.price < range.min || p.price > range.max) return false
      }
      if (onlyNew && !p.isNew) return false
      return true
    })

    if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price)
    else if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price)
    else if (sort === "newest") result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    else result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))

    return result
  }, [products, category, gender, sizes, priceRange, onlyNew, sort])

  return (
    <div>
      {/* Page header */}
      <div className="bg-[#F0EDE6] dark:bg-[#0F0F0F] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4"
          >
            Aura Fit
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="font-display text-5xl md:text-6xl font-light text-foreground"
          >
            Nossa coleção
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="mt-4 text-muted-foreground max-w-md mx-auto"
          >
            {products.length} peças para levar do treino ao lifestyle.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          {/* Filter toggle (mobile) + active count */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 h-10 px-4 rounded-full border border-border text-sm font-medium hover:bg-muted transition-colors duration-200 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtros
            {activeCount > 0 && (
              <span className="h-5 w-5 rounded-full bg-[#1F4035] text-white text-[10px] font-bold flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </button>

          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "produto" : "produtos"}
          </p>

          {/* Sort dropdown */}
          <div className="relative ml-auto">
            <button
              onClick={() => setSortOpen((v) => !v)}
              className="flex items-center gap-2 h-10 px-4 rounded-full border border-border text-sm font-medium hover:bg-muted transition-colors duration-200"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
              {SORT_OPTIONS.find((o) => o.value === sort)?.label}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${sortOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {sortOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-10"
                    onClick={() => setSortOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className="absolute right-0 top-[calc(100%+8px)] z-20 w-48 bg-white dark:bg-[#111] border border-border rounded-xl shadow-xl overflow-hidden"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => { setSort(option.value); setSortOpen(false) }}
                        className={`w-full text-left px-4 py-3 text-sm transition-colors duration-150 ${
                          sort === option.value
                            ? "bg-[#1F4035]/5 text-[#1F4035] dark:bg-[#E8E2D5]/5 dark:text-[#E8E2D5] font-medium"
                            : "hover:bg-muted text-foreground"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Active filter chips */}
        <AnimatePresence>
          {activeCount > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="flex flex-wrap gap-2 mb-6"
            >
              {category !== "todas" && (
                <FilterChip label={CATEGORIES.find((c) => c.value === category)?.label ?? category} onRemove={() => setCategory("todas")} />
              )}
              {gender !== "todos" && (
                <FilterChip label={GENDERS.find((g) => g.value === gender)?.label ?? gender} onRemove={() => setGender("todos")} />
              )}
              {sizes.map((s) => (
                <FilterChip key={s} label={s} onRemove={() => toggleSize(s)} />
              ))}
              {priceRange !== null && (
                <FilterChip label={PRICE_RANGES[priceRange].label} onRemove={() => setPriceRange(null)} />
              )}
              {onlyNew && <FilterChip label="Novidades" onRemove={() => setOnlyNew(false)} />}
              <button
                onClick={clearAll}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2 ml-1"
              >
                Limpar tudo
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <FilterSidebar
              category={category} setCategory={setCategory}
              gender={gender} setGender={setGender}
              sizes={sizes} toggleSize={toggleSize}
              priceRange={priceRange} setPriceRange={setPriceRange}
              onlyNew={onlyNew} setOnlyNew={setOnlyNew}
            />
          </aside>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {filtered.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-24"
              >
                <p className="font-display text-2xl text-muted-foreground mb-4">
                  Nenhum produto encontrado
                </p>
                <button
                  onClick={clearAll}
                  className="text-sm text-[#1F4035] dark:text-[#E8E2D5] underline underline-offset-4"
                >
                  Limpar filtros
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: EASE }}
              className="fixed left-0 top-0 bottom-0 z-50 w-72 bg-background border-r border-border flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <p className="font-semibold text-sm">
                  Filtros
                  {activeCount > 0 && (
                    <span className="ml-2 text-[#1F4035] dark:text-[#E8E2D5]">({activeCount})</span>
                  )}
                </p>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
                  aria-label="Fechar filtros"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <FilterSidebar
                  category={category} setCategory={setCategory}
                  gender={gender} setGender={setGender}
                  sizes={sizes} toggleSize={toggleSize}
                  priceRange={priceRange} setPriceRange={setPriceRange}
                  onlyNew={onlyNew} setOnlyNew={setOnlyNew}
                />
              </div>
              <div className="p-5 border-t border-border flex gap-3">
                <button
                  onClick={clearAll}
                  className="flex-1 h-11 rounded-full border border-border text-sm font-medium hover:bg-muted transition-colors"
                >
                  Limpar
                </button>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="flex-1 h-11 rounded-full bg-[#1F4035] text-white text-sm font-medium hover:bg-[#2D5A4A] transition-colors"
                >
                  Ver {filtered.length} produtos
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── Sub-components ─── */

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.15 }}
      className="inline-flex items-center gap-1.5 h-8 pl-3 pr-2 rounded-full bg-[#1F4035]/8 dark:bg-[#E8E2D5]/8 border border-[#1F4035]/20 dark:border-[#E8E2D5]/20 text-xs font-medium text-[#1F4035] dark:text-[#E8E2D5]"
    >
      {label}
      <button
        onClick={onRemove}
        aria-label={`Remover filtro ${label}`}
        className="h-4 w-4 rounded-full hover:bg-[#1F4035]/15 dark:hover:bg-[#E8E2D5]/15 flex items-center justify-center transition-colors"
      >
        <X className="h-2.5 w-2.5" />
      </button>
    </motion.span>
  )
}

interface FilterSidebarProps {
  category: ProductCategory | "todas"
  setCategory: (v: ProductCategory | "todas") => void
  gender: ProductGender | "todos"
  setGender: (v: ProductGender | "todos") => void
  sizes: ProductSize[]
  toggleSize: (s: ProductSize) => void
  priceRange: number | null
  setPriceRange: (v: number | null) => void
  onlyNew: boolean
  setOnlyNew: (v: boolean) => void
}

function FilterSidebar({
  category, setCategory,
  gender, setGender,
  sizes, toggleSize,
  priceRange, setPriceRange,
  onlyNew, setOnlyNew,
}: FilterSidebarProps) {
  return (
    <div className="space-y-7">
      {/* Category */}
      <FilterGroup label="Categoria">
        <div className="space-y-1">
          {CATEGORIES.map(({ value, label }) => (
            <FilterRadio
              key={value}
              label={label}
              checked={category === value}
              onChange={() => setCategory(value)}
            />
          ))}
        </div>
      </FilterGroup>

      {/* Gender */}
      <FilterGroup label="Gênero">
        <div className="space-y-1">
          {GENDERS.map(({ value, label }) => (
            <FilterRadio
              key={value}
              label={label}
              checked={gender === value}
              onChange={() => setGender(value)}
            />
          ))}
        </div>
      </FilterGroup>

      {/* Size */}
      <FilterGroup label="Tamanho">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => toggleSize(s)}
              aria-pressed={sizes.includes(s)}
              className={`h-9 min-w-[40px] px-3 rounded-lg text-xs font-medium border-2 transition-all duration-200 ${
                sizes.includes(s)
                  ? "bg-[#1F4035] text-white border-[#1F4035] dark:bg-[#E8E2D5] dark:text-[#1F4035] dark:border-[#E8E2D5]"
                  : "border-border hover:border-[#1F4035]/40"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Price */}
      <FilterGroup label="Preço">
        <div className="space-y-1">
          {PRICE_RANGES.map((range, i) => (
            <FilterRadio
              key={range.label}
              label={range.label}
              checked={priceRange === i}
              onChange={() => setPriceRange(priceRange === i ? null : i)}
            />
          ))}
        </div>
      </FilterGroup>

      {/* Only new */}
      <FilterGroup label="Outros">
        <button
          onClick={() => setOnlyNew(!onlyNew)}
          aria-pressed={onlyNew}
          className="flex items-center gap-3 w-full text-sm text-left"
        >
          <span className={`h-5 w-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
            onlyNew ? "bg-[#1F4035] border-[#1F4035]" : "border-border"
          }`}>
            {onlyNew && <X className="h-3 w-3 text-white" strokeWidth={3} />}
          </span>
          <span className={onlyNew ? "text-[#1F4035] dark:text-[#E8E2D5] font-medium" : "text-foreground/70"}>
            Apenas novidades
          </span>
        </button>
      </FilterGroup>
    </div>
  )
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3 font-semibold">
        {label}
      </p>
      {children}
    </div>
  )
}

function FilterRadio({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <button
      onClick={onChange}
      className={`flex items-center gap-2.5 w-full py-1.5 px-2 rounded-lg text-sm transition-colors duration-150 text-left ${
        checked ? "text-[#1F4035] dark:text-[#E8E2D5] font-medium" : "text-foreground/70 hover:bg-muted"
      }`}
    >
      <span className={`h-4 w-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
        checked ? "border-[#1F4035] dark:border-[#E8E2D5]" : "border-border"
      }`}>
        {checked && <span className="h-2 w-2 rounded-full bg-[#1F4035] dark:bg-[#E8E2D5]" />}
      </span>
      {label}
    </button>
  )
}
