import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MessageSquare, Phone } from 'lucide-react';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';
import type { BlogPost } from '../data/blog';
import { BLOG_POSTS } from '../data/blog';
import { COMPANY_DATA } from '../data/company';

export const BlogPostPage: React.FC<{ post: BlogPost }> = ({ post }) => {
  const canonical = `${COMPANY_DATA.baseUrl}/blog/${post.slug}`;
  const breadcrumbs = [
    { label: 'Blog', href: `${COMPANY_DATA.baseUrl}/blog` },
    { label: post.h1, href: canonical },
  ];
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.h1,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'pt-BR',
    mainEntityOfPage: canonical,
    author: { '@type': 'Organization', name: COMPANY_DATA.name, url: COMPANY_DATA.baseUrl },
    publisher: { '@id': `${COMPANY_DATA.baseUrl}/#organization` },
  };
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  return (
    <>
      <EnhancedSEO title={post.title} description={post.description} canonical={canonical} type="article" breadcrumbs={breadcrumbs} faqItems={post.faq} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>
      <main className="min-h-screen bg-[#F2F4F7] text-slate-800 font-body py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <article className="lg:col-span-2 bg-white border border-slate-300 rounded-md shadow-sm overflow-hidden">
              <img src={post.image} alt={post.imageAlt} width={1200} height={807} className="w-full h-auto block" />
              <div className="p-6 sm:p-10 space-y-6">
                <div className="space-y-3">
                  <span className="inline-flex bg-[#FFC107] text-[#0B2545] font-heading font-black text-xs uppercase px-3 py-1 rounded-sm">{post.category}</span>
                  <h1 className="font-heading font-black text-3xl sm:text-4xl text-[#0B2545] uppercase tracking-wide leading-tight">{post.h1}</h1>
                  <p className="text-xs text-slate-500">Água Fácil Desentupidora · {COMPANY_DATA.address.formatted} · WhatsApp {COMPANY_DATA.phoneDisplay}</p>
                </div>
                {post.intro.map((p, i) => (
                  <p key={i} className="text-slate-700 text-sm sm:text-base leading-relaxed">{p}</p>
                ))}
                {post.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h2 className="font-heading font-black text-xl sm:text-2xl text-[#0B2545] uppercase">{section.heading}</h2>
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="text-slate-700 text-sm sm:text-base leading-relaxed">{p}</p>
                    ))}
                    {section.bullets && (
                      <ul className="list-disc pl-6 space-y-1.5 text-slate-700 text-sm sm:text-base leading-relaxed">
                        {section.bullets.map((b) => (<li key={b}>{b}</li>))}
                      </ul>
                    )}
                  </section>
                ))}
                <section className="space-y-3">
                  <h2 className="font-heading font-black text-xl sm:text-2xl text-[#0B2545] uppercase">Perguntas frequentes</h2>
                  {post.faq.map((item) => (
                    <div key={item.question} className="border border-slate-200 rounded-md p-4 space-y-1.5">
                      <h3 className="font-heading font-bold text-base text-[#0B2545]">{item.question}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                    </div>
                  ))}
                </section>
                <div className="bg-[#0B2545] text-white rounded-md p-5 space-y-3">
                  <h2 className="font-heading font-black text-xl uppercase">Precisa de atendimento em Curitiba?</h2>
                  <p className="text-slate-300 text-sm">Sede: {COMPANY_DATA.address.formatted}. Orçamento prévio pelo WhatsApp, sem compromisso.</p>
                  <div className="flex flex-wrap gap-3">
                    <a href={COMPANY_DATA.whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#0B2545] font-black font-heading text-xs uppercase tracking-wider px-4 py-2.5 rounded-md">
                      <MessageSquare className="w-4 h-4 fill-[#0B2545]" /><span>WhatsApp {COMPANY_DATA.phoneDisplay}</span>
                    </a>
                    <a href={`tel:${COMPANY_DATA.landlineRaw}`} className="inline-flex items-center gap-2 bg-white text-[#0B2545] font-black font-heading text-xs uppercase tracking-wider px-4 py-2.5 rounded-md">
                      <Phone className="w-4 h-4" /><span>Fixo {COMPANY_DATA.landlineDisplay}</span>
                    </a>
                  </div>
                </div>
                <nav aria-label="Páginas relacionadas" className="space-y-2">
                  <h2 className="font-heading font-black text-lg text-[#0B2545] uppercase">Veja também</h2>
                  <ul className="space-y-1.5 text-sm">
                    {post.related.map((r) => (
                      <li key={r.href}><a href={r.href} className="text-[#1368AA] font-bold hover:underline">{r.label}</a></li>
                    ))}
                    {others.map((p) => (
                      <li key={p.slug}><a href={`/blog/${p.slug}`} className="text-[#1368AA] font-bold hover:underline">{p.h1}</a></li>
                    ))}
                  </ul>
                </nav>
              </div>
            </article>
            <div className="sticky top-20">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
