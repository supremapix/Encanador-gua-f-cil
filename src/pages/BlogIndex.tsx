import React from 'react';
import { BookOpen, MessageSquare } from 'lucide-react';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BLOG_POSTS } from '../data/blog';
import { COMPANY_DATA } from '../data/company';

export const BlogIndexPage: React.FC = () => {
  const canonical = `${COMPANY_DATA.baseUrl}/blog`;
  const breadcrumbs = [{ label: 'Blog', href: canonical }];
  return (
    <>
      <EnhancedSEO
        title="Blog de Desentupimento e Encanador em Curitiba | Água Fácil"
        description="Guias práticos da Água Fácil sobre desentupimento, vazamentos e encanador em Curitiba e Região Metropolitana. Sede na CIC, WhatsApp (41) 98517-1966."
        canonical={canonical}
        breadcrumbs={breadcrumbs}
      />
      <main className="min-h-screen bg-[#F2F4F7] text-slate-800 font-body py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <div className="bg-white border border-slate-300 rounded-md p-6 sm:p-10 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#FFC107] text-[#0B2545] font-heading font-black text-xs uppercase px-3 py-1 rounded-sm">
              <BookOpen className="w-3.5 h-3.5 text-[#0B2545]" />
              <span>GUIAS E ORIENTAÇÕES</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-[#0B2545] uppercase tracking-wide">
              Blog da Água Fácil Desentupidora
            </h1>
            <p className="text-slate-700 text-sm sm:text-base max-w-3xl leading-relaxed">
              Orientações diretas sobre entupimentos, vazamentos e serviços de encanador em Curitiba e na Região Metropolitana, escritas pela equipe que atende a partir da sede na Rua Luiz Maltaca, 36, na CIC.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="bg-white border border-slate-300 rounded-md shadow-sm overflow-hidden flex flex-col">
                <a href={`/blog/${post.slug}`}>
                  <img src={post.image} alt={post.imageAlt} width={1200} height={807} loading="lazy" className="w-full h-auto block" />
                </a>
                <div className="p-5 space-y-3 flex flex-col flex-1">
                  <span className="text-[11px] font-heading font-black uppercase tracking-wider text-[#1368AA]">{post.category}</span>
                  <h2 className="font-heading font-black text-xl text-[#0B2545] uppercase leading-tight">
                    <a href={`/blog/${post.slug}`} className="hover:text-[#1368AA]">{post.h1}</a>
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{post.description}</p>
                  <a href={`/blog/${post.slug}`} className="font-heading font-black text-sm uppercase text-[#1368AA] hover:text-[#0B2545]">Ler o guia completo →</a>
                </div>
              </article>
            ))}
          </div>
          <div className="bg-[#0B2545] text-white rounded-md p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading font-black text-2xl uppercase">Entupiu ou vazou aí?</h2>
              <p className="text-slate-300 text-sm mt-1">Fale direto com a equipe técnica: {COMPANY_DATA.address.formatted}.</p>
            </div>
            <a href={COMPANY_DATA.whatsAppUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#0B2545] font-black font-heading text-sm uppercase tracking-wider px-5 py-3 rounded-md shadow">
              <MessageSquare className="w-4 h-4 fill-[#0B2545]" />
              <span>WhatsApp {COMPANY_DATA.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </main>
    </>
  );
};
