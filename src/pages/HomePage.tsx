import { useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import {
  CATEGORIES,
  CURATORIAL_STORIES,
  HOME_FAQS,
  HOME_REVIEWS,
  PRODUCTS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useRouter } from '../context/RouterContext';
import { assetUrl, formatEUR } from '../utils/format';

interface HomePageProps {
  onOpenCart: () => void;
}

const MARQUEE_ITEMS = [
  'PAGAMENTO NA ENTREGA DISPONÍVEL',
  'ENVIO GRATUITO 48–72H ÚTEIS EM PORTUGAL',
  'MB WAY E MULTIBANCO',
  'GARANTIA LEGAL DE 3 ANOS (DL 84/2021)',
  'DEVOLUÇÕES EM 14 DIAS',
];

export function HomePage({ onOpenCart }: HomePageProps) {
  const { navigate, hrefFor } = useRouter();
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const displayedProducts = showAllProducts ? PRODUCTS : PRODUCTS.slice(0, 4);
  const activeCategory = CATEGORIES[activeCategoryIndex] ?? CATEGORIES[0];
  const activeStory = CURATORIAL_STORIES[activeStoryIndex] ?? CURATORIAL_STORIES[0];

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  return (
    <>
      {/* 1. Hero Editorial Asimétrico (7fr / 5fr) sobre #EDEBE3 */}
      <section className="border-b border-[var(--hairline)] bg-[#EDEBE3]">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-14 lg:px-10 lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              LISBOA · OBJETOS DO QUOTIDIANO
            </p>

            <h1 className="font-editorial mt-5 text-[clamp(3.1rem,6.8vw,6.2rem)] font-normal leading-[0.95] tracking-[-0.038em] text-[var(--ink-primary)]">
              A casa funcional, pensada ao{' '}
              <em className="italic text-[#1A3F7A]">detalhe.</em>
            </h1>

            <p className="mt-6 max-w-lg text-[15.5px] leading-relaxed text-[var(--ink-muted)] sm:text-[16.5px]">
              Dezassete artigos práticos escolhidos pela durabilidade e utilidade real em casa, no jardim ou em viagem — entregues em 48–72 horas úteis em Portugal, com pagamento à chegada.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={hrefFor('/#catalogo')}
                onClick={(e) => handleLink(e, '/#catalogo')}
                className="inline-flex items-center justify-center rounded-[2px] bg-[#1A3F7A] px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
              >
                Ver seleção
              </a>

              <a
                href={hrefFor('/#categorias')}
                onClick={(e) => handleLink(e, '/#categorias')}
                className="nav-link-editorial text-[13.5px] font-medium text-[var(--ink-primary)]"
              >
                Por categoria
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: 1:1 Foto Editorial + Rail Vertical 1px */}
          <div className="flex items-stretch justify-end gap-4 sm:gap-5">
            <div className="w-full max-w-[540px] bg-[var(--bg-elevated)]">
              <img
                src={assetUrl('/images/hero-editorial.jpg')}
                alt="Seleção editorial Kalenza — Objetos práticos em ambiente de pedra calcária"
                width={900}
                height={900}
                loading="eager"
                fetchPriority="high"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <div className="h-full w-px bg-[var(--hairline)]" aria-hidden="true" />
              <span className="vertical-rail-label text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                EDIÇÃO 01 — PORTUGAL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Marquee Fino Escuro (#141923) */}
      <div
        className="marquee-viewport border-b border-white/10 bg-[#141923] py-3 text-[#F6F5F0]"
        aria-label="Benefícios Kalenza Portugal"
      >
        <div className="marquee-track">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 items-center"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${loopIndex}-${item}`}
                  className="inline-flex items-center text-[11px] font-medium uppercase tracking-[0.16em]"
                >
                  <span className="px-6">{item}</span>
                  <span className="text-[#93C5FD]" aria-hidden="true">
                    ◆
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Seleção em Destaque (#catalogo) */}
      <section id="catalogo" className="border-b border-[var(--hairline)] bg-[#F6F5F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                Catálogo selecionado
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight tracking-[-0.025em] text-[var(--ink-primary)]">
                Seleção em destaque
              </h2>
            </div>

            <p className="max-w-sm text-[13.5px] text-[var(--ink-muted)]">
              Preços finais com IVA incluído, packs transparentes e envio direto para Portugal Continental e Ilhas.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {displayedProducts.map((product, index) => (
              <ProductCard
                key={product.slug}
                product={product}
                eager={index < 4}
                onQuickAdded={onOpenCart}
              />
            ))}
          </div>

          <div className="mt-12 flex justify-center border-t border-[var(--hairline)] pt-8">
            <button
              type="button"
              onClick={() => setShowAllProducts((prev) => !prev)}
              className="cursor-pointer rounded-[2px] border border-[#141923] bg-transparent px-7 py-3 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-primary)] transition-colors hover:bg-[#141923] hover:text-[#F6F5F0]"
            >
              {showAllProducts ? 'Mostrar seleção inicial (4)' : `Ver toda a coleção (${PRODUCTS.length})`}
            </button>
          </div>
        </div>
      </section>

      {/* 4. Índice Interativo de Categorias (#categorias) sobre #E3E0D5 */}
      <section id="categorias" className="border-b border-[var(--hairline)] bg-[#E3E0D5] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex items-baseline justify-between border-b border-[var(--hairline)] pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                Índice completo · 01 a {String(CATEGORIES.length).padStart(2, '0')}
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight tracking-[-0.025em] text-[var(--ink-primary)]">
                Explore por categoria
              </h2>
            </div>
            <span className="hidden text-[12px] uppercase tracking-[0.14em] text-[var(--ink-muted)] lg:inline">
              Passe o cursor para pré-visualizar
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            {/* Esquerda (Desktop): Foto quadrada dinâmica */}
            <div className="hidden lg:sticky lg:top-24 lg:block">
              <div className="aspect-square w-full overflow-hidden bg-[var(--bg-surface)]">
                <img
                  src={assetUrl(activeCategory.image)}
                  alt={activeCategory.name}
                  width={720}
                  height={720}
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between border-b border-[var(--hairline)] pb-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A3F7A]">
                  {String(activeCategoryIndex + 1).padStart(2, '0')} · {activeCategory.name}
                </span>
                <span className="text-[13px] text-[var(--ink-muted)]">
                  {activeCategory.description}
                </span>
              </div>
            </div>

            {/* Direita: Lista numerada 01..10 */}
            <div className="border-t border-[var(--hairline)]">
              {CATEGORIES.map((category, idx) => {
                const isActive = idx === activeCategoryIndex;
                return (
                  <a
                    key={category.slug}
                    href={hrefFor(`/categoria/${category.slug}`)}
                    onClick={(e) => handleLink(e, `/categoria/${category.slug}`)}
                    onMouseEnter={() => setActiveCategoryIndex(idx)}
                    onFocus={() => setActiveCategoryIndex(idx)}
                    className="group flex items-center justify-between gap-4 border-b border-[var(--hairline)] py-4 transition-colors hover:border-[#1A3F7A]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      {/* Miniatura 44x44 visível em móvel */}
                      <img
                        src={assetUrl(category.image)}
                        alt=""
                        width={44}
                        height={44}
                        loading="lazy"
                        className="h-11 w-11 shrink-0 bg-[var(--bg-surface)] object-cover lg:hidden"
                      />

                      <span
                        className={`text-[12px] font-semibold tabular-nums transition-colors ${
                          isActive ? 'text-[#1A3F7A]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <span className="font-editorial truncate text-[clamp(1.45rem,2.4vw,2.1rem)] font-normal leading-none tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[#1A3F7A]">
                        {category.name}
                      </span>
                    </div>

                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[#1A3F7A]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Curadoria / Visor Editorial 01 / 03 (#curadoria) sobre #F6F5F0 */}
      <section id="curadoria" className="border-b border-[var(--hairline)] bg-[#F6F5F0] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex items-baseline justify-between border-b border-[var(--hairline)] pb-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                Curadoria Editorial
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight tracking-[-0.025em] text-[var(--ink-primary)]">
                Objetos em contexto real
              </h2>
            </div>

            <div className="text-[15px] font-semibold tabular-nums tracking-[0.1em] text-[var(--ink-primary)]">
              {activeStory.indexLabel} <span className="text-[var(--ink-muted)]">/ 03</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Story Selector */}
            <div className="space-y-4 lg:col-span-5">
              {CURATORIAL_STORIES.map((story, idx) => {
                const selected = idx === activeStoryIndex;
                return (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => setActiveStoryIndex(idx)}
                    className={`w-full cursor-pointer border-b border-[var(--hairline)] pb-4 text-left transition-colors ${
                      selected ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1A3F7A]">
                      {story.eyebrow}
                    </p>
                    <p className="font-editorial mt-1.5 text-[1.45rem] leading-snug text-[var(--ink-primary)]">
                      {story.title}
                    </p>
                    {selected && (
                      <>
                        <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                          {story.summary}
                        </p>
                        <div className="mt-4 h-px w-full bg-[var(--hairline)]">
                          <div
                            className="h-px bg-[#1A3F7A] transition-all duration-300"
                            style={{ width: `${((idx + 1) / 3) * 100}%` }}
                          />
                        </div>
                      </>
                    )}
                  </button>
                );
              })}

              <div className="pt-2">
                <a
                  href={hrefFor(`/${activeStory.productSlug}`)}
                  onClick={(e) => handleLink(e, `/${activeStory.productSlug}`)}
                  className="inline-flex items-center gap-3 rounded-[2px] bg-[#1A3F7A] px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
                >
                  <span>
                    Explorar {activeStory.productName} · {formatEUR(activeStory.price)}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Clean Editorial Photo */}
            <div className="lg:col-span-7">
              <div className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden bg-[var(--bg-surface)]">
                <img
                  src={assetUrl(activeStory.image)}
                  alt={activeStory.caption}
                  width={520}
                  height={520}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mx-auto mt-3 max-w-[520px] text-[12px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {activeStory.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Compromisso Kalenza (#EDEBE3) — 3 colunas separadas por divisores verticais 1px */}
      <section className="border-b border-[var(--hairline)] bg-[#EDEBE3] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
              Compromisso Kalenza
            </p>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0">
              <div className="md:pr-10">
                <span className="text-[11px] font-semibold tabular-nums text-[var(--ink-muted)]">
                  01
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)]">
                  Pagamento na entrega sem riscos
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  Encomende hoje e pague diretamente ao estafeta quando receber em casa, ou opte por MB WAY e Multibanco com total segurança.
                </p>
              </div>

              <div className="border-t border-[var(--hairline)] pt-8 md:border-t-0 md:border-l md:px-10 md:pt-0">
                <span className="text-[11px] font-semibold tabular-nums text-[var(--ink-muted)]">
                  02
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)]">
                  Envio rápido em Portugal
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  Entrega gratuita entre 48 e 72 horas úteis em Portugal Continental, ou modalidade Expresso 24–48h por apenas 1,99 €.
                </p>
              </div>

              <div className="border-t border-[var(--hairline)] pt-8 md:border-t-0 md:border-l md:pl-10 md:pt-0">
                <span className="text-[11px] font-semibold tabular-nums text-[var(--ink-muted)]">
                  03
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-normal text-[var(--ink-primary)]">
                  Garantia legal e devolução fácil
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  Direito de livre resolução em 14 dias e garantia legal de 3 anos ao abrigo do Decreto-Lei n.º 84/2021.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Avaliações verificadas em Portugal (#F6F5F0) */}
      <section className="border-b border-[var(--hairline)] bg-[#F6F5F0] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                Experiência real
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-normal tracking-[-0.02em] text-[var(--ink-primary)]">
                Avaliações verificadas em Portugal
              </h2>
            </div>
            <p className="text-[13px] font-medium text-[var(--ink-muted)]">
              Classificação média 4,9 / 5 em mais de 10.000 encomendas entregues
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {HOME_REVIEWS.map((review) => (
              <article
                key={review.author}
                className="border-t border-[var(--hairline)] pt-5"
              >
                <div className="flex items-center gap-1 text-[#1A3F7A]" aria-label={`${review.rating} de 5 estrelas`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-primary)]">
                  “{review.comment}”
                </p>
                <div className="mt-4 text-[12.5px] text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--ink-primary)]">{review.author}</span> ·{' '}
                  {review.city} — {review.date}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas Frequentes */}
      <section className="bg-[#F6F5F0] py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
                Esclarecimentos
              </p>
              <h2 className="font-editorial mt-2 text-[clamp(1.85rem,3vw,2.6rem)] font-normal leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
                Perguntas Frequentes
              </h2>
              <p className="mt-3 text-[14px] text-[var(--ink-muted)]">
                Precisa de assistência adicional? Visite a página de{' '}
                <a
                  href={hrefFor('/apoio-ao-cliente')}
                  onClick={(e) => handleLink(e, '/apoio-ao-cliente')}
                  className="text-[#1A3F7A] underline underline-offset-4"
                >
                  Apoio ao Cliente
                </a>
                .
              </p>
            </div>

            <div className="border-t border-[var(--hairline)] lg:col-span-8">
              {HOME_FAQS.map((faq) => (
                <details key={faq.question} className="kalenza-accordion">
                  <summary className="text-[15.5px]">{faq.question}</summary>
                  <div className="pb-5 pr-8 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
