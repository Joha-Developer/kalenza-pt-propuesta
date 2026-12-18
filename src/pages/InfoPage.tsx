import { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { INFO_PAGES, getInfoPageBySlug } from '../data/infoPages';
import { useRouter } from '../context/RouterContext';

interface InfoPageProps {
  slug: string;
}

export function InfoPage({ slug }: InfoPageProps) {
  const page = getInfoPageBySlug(slug);
  const { navigate, hrefFor } = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [subject, setSubject] = useState('Acompanhamento de encomenda');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!page) return null;

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    event.preventDefault();
    navigate(to);
  };

  const handleContactSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="border-b border-[var(--hairline)] bg-[#EDEBE3] py-12 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 text-[12px] text-[var(--ink-muted)]">
            <a href={hrefFor('/')} onClick={(e) => handleLink(e, '/')} className="hover:text-[#1A3F7A]">
              Início
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[var(--ink-primary)]">{page.title}</span>
          </div>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A3F7A]">
            {page.eyebrow}
          </p>
          <h1 className="font-editorial mt-2 max-w-3xl text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)]">
            {page.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
            {page.summary}
          </p>
          {page.updatedAt && (
            <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              {page.updatedAt}
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#F6F5F0] py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          {/* Sidebar links to all 10 info pages */}
          <aside className="lg:col-span-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              Apoio e Documentação Legal
            </p>
            <nav aria-label="Páginas informativas" className="border-t border-[var(--hairline)]">
              {INFO_PAGES.map((item) => {
                const active = item.slug === page.slug;
                return (
                  <a
                    key={item.slug}
                    href={hrefFor(`/${item.slug}`)}
                    onClick={(e) => handleLink(e, `/${item.slug}`)}
                    className={`block border-b border-[var(--hairline)] py-3 text-[13.5px] transition-colors ${
                      active
                        ? 'font-semibold text-[#1A3F7A]'
                        : 'text-[var(--ink-primary)] hover:text-[#1A3F7A]'
                    }`}
                  >
                    {item.title}
                  </a>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="space-y-10 lg:col-span-8">
            {page.sections.map((section) => (
              <article
                key={section.heading}
                className="border-b border-[var(--hairline)] pb-8 last:border-b-0"
              >
                <h2 className="font-editorial text-[1.65rem] font-normal text-[var(--ink-primary)]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2 text-[14.5px] text-[var(--ink-primary)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1A3F7A]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            {/* Interactive Contact Form for /apoio-ao-cliente */}
            {page.hasContactForm && (
              <div className="border border-[var(--hairline)] bg-[#EDEBE3] p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-3 border-b border-[var(--hairline)] pb-4">
                  <Mail className="h-5 w-5 text-[#1A3F7A]" aria-hidden="true" />
                  <div>
                    <h2 className="font-editorial text-2xl font-normal text-[var(--ink-primary)]">
                      Enviar mensagem ao Apoio ao Cliente
                    </h2>
                    <p className="text-[13px] text-[var(--ink-muted)]">
                      Resposta garantida em menos de 24 horas úteis para o seu e-mail.
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="flex items-start gap-3 border border-[#1A3F7A]/30 bg-[#F6F5F0] p-5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#1A3F7A] text-[#F6F5F0]">
                      <Check className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--ink-primary)]">
                        Mensagem registada com sucesso.
                      </p>
                      <p className="mt-1 text-[13.5px] text-[var(--ink-muted)]">
                        Obrigado pelo seu contacto, {name || 'estimado cliente'}. A nossa equipa em Portugal responderá para <strong>{email}</strong> com a maior brevidade.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage('');
                        }}
                        className="mt-4 cursor-pointer text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#1A3F7A] underline underline-offset-4"
                      >
                        Enviar nova mensagem
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="support-name"
                          className="block text-[12px] font-medium text-[var(--ink-primary)]"
                        >
                          Nome completo *
                        </label>
                        <input
                          id="support-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex.: Tiago Almeida"
                          className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="support-email"
                          className="block text-[12px] font-medium text-[var(--ink-primary)]"
                        >
                          Correio eletrónico *
                        </label>
                        <input
                          id="support-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nome@exemplo.pt"
                          className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="support-order"
                          className="block text-[12px] font-medium text-[var(--ink-primary)]"
                        >
                          Número de encomenda (opcional)
                        </label>
                        <input
                          id="support-order"
                          type="text"
                          value={orderNumber}
                          onChange={(e) => setOrderNumber(e.target.value)}
                          placeholder="Ex.: KLZ-482190"
                          className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="support-subject"
                          className="block text-[12px] font-medium text-[var(--ink-primary)]"
                        >
                          Assunto
                        </label>
                        <select
                          id="support-subject"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                        >
                          <option value="Acompanhamento de encomenda">
                            Acompanhamento de encomenda
                          </option>
                          <option value="Troca de tamanho ou devolução">
                            Troca de tamanho ou devolução
                          </option>
                          <option value="Garantia de artigo">Garantia de artigo</option>
                          <option value="Dúvida sobre produto">Dúvida sobre produto</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="support-message"
                        className="block text-[12px] font-medium text-[var(--ink-primary)]"
                      >
                        Mensagem *
                      </label>
                      <textarea
                        id="support-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Descreva a sua questão para podermos ajudar rapidamente."
                        className="mt-1.5 w-full border border-[var(--hairline)] bg-[#F6F5F0] px-3.5 py-2.5 text-[14px] focus:border-[#1A3F7A] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="cursor-pointer rounded-[2px] bg-[#1A3F7A] px-6 py-3 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#F6F5F0] transition-colors hover:bg-[#132F5C]"
                    >
                      Enviar pedido de apoio
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
