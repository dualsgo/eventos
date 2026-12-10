"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck, ExternalLink, Copy, Check, Mail, Info, AlertCircle, ArrowRight } from 'lucide-react';

export const CORPORATE_URL = 'https://sites.google.com/rihappy.com.br/geradordeselosecupons';

interface CorporateMigrationNoticeProps {
  onContinueHere: () => void;
}

export function CorporateMigrationNotice({ onContinueHere }: CorporateMigrationNoticeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CORPORATE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = CORPORATE_URL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <main className="min-h-screen w-full bg-zinc-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-xl">
        <Card className="border border-zinc-200/80 bg-white shadow-xl shadow-zinc-200/50 rounded-3xl overflow-hidden">
          {/* Topo com destaque */}
          <div className="bg-zinc-900 text-white px-6 py-7 sm:px-8 text-center">
            <div className="mx-auto mb-3 h-12 w-12 rounded-2xl bg-[#E10098]/20 border border-[#E10098]/40 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6 text-[#ff5ec7]" />
            </div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-zinc-300 bg-white/10 px-3 py-1 rounded-full mb-3">
              Novo Endereço Corporativo
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
              Esta página mudou de endereço
            </h1>
            <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
              O gerador de <b>Selo Troca, Eventos, Cupom 10% e Natal</b> agora funciona no nosso portal interno.
            </p>
          </div>

          <CardContent className="p-6 sm:p-8 space-y-5">
            {/* Botão principal + copiar link */}
            <div className="space-y-2.5">
              <Button
                asChild
                size="lg"
                className="w-full py-6 rounded-2xl bg-[#E10098] hover:bg-[#c40083] text-white font-bold text-base shadow-lg shadow-[#E10098]/20 transition-all active:scale-[0.98]"
              >
                <a href={CORPORATE_URL} target="_blank" rel="noopener noreferrer">
                  <span>Acessar o Novo Gerador</span>
                  <ExternalLink className="ml-2 h-5 w-5" />
                </a>
              </Button>

              <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2">
                <span className="text-xs font-medium text-zinc-600 truncate flex-1 select-all">
                  {CORPORATE_URL}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="h-8 px-2.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-200/70 shrink-0 rounded-lg"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 mr-1 text-emerald-600" />
                      <span className="text-emerald-700">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 mr-1" />
                      <span>Copiar link</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Aviso principal — filtro de segurança */}
            <div className="rounded-2xl bg-amber-50 border border-amber-200/90 p-4 space-y-2">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="text-sm font-bold text-amber-950 leading-snug">
                    Importante: a página só abre com e-mail da empresa conectado
                  </p>
                  <p className="text-xs sm:text-[13px] text-amber-900 leading-relaxed">
                    Isso é apenas um <b>filtro de segurança</b> para garantir que somente pessoas da empresa consigam usar nossos modelos oficiais de etiquetas e cupons.
                  </p>
                  <p className="text-xs sm:text-[13px] text-amber-900 leading-relaxed">
                    <b>Não é necessário pedir liberação!</b> A página <b>não solicita acesso</b>. Se aparecer um aviso de erro ou tela pedindo permissão, significa apenas que o navegador está conectado em uma conta pessoal (como <i>@gmail.com</i>) ou sem nenhuma conta logada.
                  </p>
                </div>
              </div>
            </div>

            {/* Passo a passo simples */}
            <div className="rounded-2xl bg-zinc-50 border border-zinc-200/80 p-4 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-700 flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-zinc-600" />
                Como abrir sem erro
              </p>
              <ol className="text-xs sm:text-[13px] text-zinc-700 space-y-2 list-decimal pl-5 leading-relaxed">
                <li>
                  Use um navegador onde o <b>e-mail corporativo da loja/empresa</b> já esteja conectado (ex.: <b>@rihappy.com.br</b>).
                </li>
                <li>
                  Se estiver no celular ou computador com seu Gmail pessoal aberto, <b>troque para a conta corporativa</b> no Google (ou abra em uma janela anônima entrando com o e-mail da loja).
                </li>
                <li>
                  Salve o novo endereço nos <b>Favoritos</b> do navegador da loja para acessar mais rápido no dia a dia.
                </li>
              </ol>
            </div>

            {/* Botão secundário para seguir nesta página temporariamente */}
            <div className="pt-1 space-y-2.5">
              <Button
                type="button"
                variant="outline"
                onClick={onContinueHere}
                className="w-full py-5 rounded-2xl border-zinc-300 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 font-semibold text-sm transition-all"
              >
                <span>Seguir nesta página por enquanto</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400">
                <Info className="h-3.5 w-3.5 shrink-0" />
                <span>Esta página antiga será desativada em breve.</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
