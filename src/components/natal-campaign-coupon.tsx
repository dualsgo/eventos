"use client";

import QRCode from 'react-qr-code';
import { Card } from '@/components/ui/card';

export type NatalCampaignVariant = 'v1' | 'v2';

interface NatalCampaignCouponProps {
  storeName?: string;
  variant?: NatalCampaignVariant;
}

const RECEIPT_WIDTH_PX = 302;
const RECEIPT_MIN_HEIGHT_PX = 113;
const CAMPAIGN_QR_URL = 'http://www.gruporihappy.com.br/natalrihappy';

export function NatalCampaignCoupon({ storeName, variant = 'v1' }: NatalCampaignCouponProps) {
  if (variant === 'v2') {
    return (
      <Card
        className="receipt px-3 pt-3 pb-4 font-sans shadow-lg transition-all relative overflow-hidden bg-white text-black text-center border-none"
        style={{ width: `${RECEIPT_WIDTH_PX}px`, minHeight: `${RECEIPT_MIN_HEIGHT_PX}px` }}
      >
        <div className="flex flex-col items-center">
          {/* Cabeçalho enxuto */}
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-black">
            NATAL RI HAPPY{storeName ? ` • ${storeName}` : ''}
          </p>

          <div
            className="w-full h-[1px] bg-black my-1.5"
            style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          />

          {/* Chamada curta alinhada ao hotsite */}
          <p className="text-[11px] font-bold leading-tight text-black">
            Compre a partir de <span className="font-black">R$ 199,99*</span> e concorra a
          </p>

          <div className="my-1 leading-none">
            <p className="font-black text-[34px] leading-none tracking-tighter text-black">
              R$ 1.000
            </p>
            <p className="font-black text-[13px] uppercase tracking-tight text-black mt-0.5">
              POR MÊS EM VALE-COMPRAS*
            </p>
          </div>

          <p className="text-[10px] font-bold leading-tight text-black">
            2 prêmios de R$ 12 mil em Happy Vale (12x R$ 1.000)
          </p>

          {/* QR Code compacto */}
          <div className="mt-2 bg-white p-1">
            <QRCode
              value={CAMPAIGN_QR_URL}
              size={112}
              bgColor="#ffffff"
              fgColor="#000000"
              level="M"
            />
          </div>

          {/* CTA enxuto */}
          <div
            className="mt-1.5 bg-black text-white py-1 px-4 rounded-full"
            style={{ backgroundColor: '#000000', color: '#ffffff', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          >
            <p className="text-[10.5px] font-bold uppercase tracking-wide leading-tight">
              Escaneie e cadastre seu cupom
            </p>
          </div>

          {/* Aviso essencial anti-reclamação */}
          <p className="text-[9.5px] font-extrabold leading-tight text-black mt-2">
            CPF na nota + cadastro até 24/12 (23h59).
            <br />
            Guarde o cupom fiscal!
          </p>

          <div
            className="w-full h-[1px] bg-black my-2"
            style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          />

          {/* Rodapé legal sintético sem ambiguidade de datas */}
          <p className="text-[7.5px] leading-[1.28] font-medium text-black text-justify">
            *Promoção &quot;A Magia do Natal o Ano Todo&quot; (Assemelhada a Sorteio). +18 anos,
            residentes no Brasil. Compras e cadastros: 05/12 a 24/12/2026 (até 23h59, Brasília;
            lojas físicas conforme horário de funcionamento). A partir de R$ 199,99 (valor pago
            após descontos) c/ CPF na nota = 1 Nº da Sorte/cupom (não cumulativo por valor; máx.
            3/CPF; mesmo CPF na nota e cadastro). Exceto vale-presente/cartão-conteúdo, serviços,
            marketplace, trocas e compras canceladas/devolvidas. Prêmio em Happy Vale (não
            conversível em dinheiro; uso exclusivo Ri Happy; até 3 resgates/vale). Sorteio Loteria
            Federal: 30/12/2026; apuração: 04/01/2027 (resultado em até 15 dias úteis). Regulamento
            e lojas participantes: www.gruporihappy.com.br/natalrihappy. Cert. SPA/ME nº
            04.054968/2026.
          </p>
        </div>

        {/* Efeito visual de papel rasgado (apenas para tela) */}
        <div
          className="torn-effect absolute bottom-0 left-0 right-0 h-3 bg-repeat-x no-print"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 0, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 1.5px, transparent 1.5px), radial-gradient(circle at 50% 100%, #ffffff 0px, #ffffff 1.5px, transparent 1.5px)`,
            backgroundSize: `6px 3px`,
            backgroundPosition: '0 -1.5px, 0 100%',
          }}
        />
      </Card>
    );
  }

  return (
    <Card
      className="receipt p-4 font-sans shadow-lg transition-all relative overflow-hidden bg-white text-black text-center border-none"
      style={{ width: `${RECEIPT_WIDTH_PX}px`, minHeight: `${RECEIPT_MIN_HEIGHT_PX}px` }}
    >
      {/* Moldura externa P&B (usa bg-black em vez de border para preservar no @media print) */}
      <div
        className="p-[3px] bg-black"
        style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      >
        <div className="bg-white px-3 py-4 flex flex-col items-center">
          {/* Cabeçalho da Campanha */}
          <div
            className="w-full bg-black text-white py-1.5 px-2 mb-3"
            style={{ backgroundColor: '#000000', color: '#ffffff', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          >
            <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">
              A Magia do Natal o Ano Todo
            </p>
            {storeName && (
              <p className="text-[9px] font-semibold uppercase tracking-wider mt-0.5">
                RI HAPPY - {storeName}
              </p>
            )}
          </div>

          {/* Chamada Principal */}
          <p className="text-sm font-bold leading-snug text-black">
            Compre a partir de <span className="font-extrabold">R$ 199,99*</span>
            <br />e concorra a
          </p>

          {/* Prêmio em Destaque */}
          <div className="my-2 flex flex-col items-center justify-center">
            <span className="font-black text-[42px] leading-[0.95] tracking-tighter text-black">
              R$ 1.000
            </span>
            <span className="font-black text-[26px] leading-none tracking-tight uppercase text-black mt-0.5">
              POR MÊS*
            </span>
          </div>

          {/* Subtítulo alinhado ao hotsite e regulamento */}
          <p className="text-xs font-bold leading-snug text-black px-1">
            em Happy Vale (vale-compras) para escolher seus brinquedos favoritos durante 12 meses!
          </p>
          <p className="text-[10px] font-semibold text-black mt-1">
            (2 prêmios de R$ 12 mil • 12x de R$ 1.000/mês)
          </p>

          {/* Passo a passo obrigatório */}
          <div
            className="w-full h-[1px] bg-black my-2.5"
            style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          />
          <p className="text-[10px] font-extrabold uppercase leading-snug text-black">
            1. Peça CPF na nota • 2. Cadastre o cupom
          </p>
          <p className="text-[9.5px] font-bold text-black mt-0.5">
            Compras e cadastros: 05/12 a 24/12/2026 (23h59)
          </p>
          <p className="text-[9.5px] font-bold text-black">
            Guarde o cupom fiscal para validação!
          </p>

          {/* QR Code com moldura P&B */}
          <div
            className="mt-3 p-[3px] bg-black inline-block"
            style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          >
            <div className="bg-white p-2">
              <QRCode
                value={CAMPAIGN_QR_URL}
                size={140}
                bgColor="#ffffff"
                fgColor="#000000"
                level="M"
              />
            </div>
          </div>

          {/* Botão / Tarja CTA */}
          <div
            className="mt-3 w-full bg-black text-white py-2 px-3 rounded-full"
            style={{ backgroundColor: '#000000', color: '#ffffff', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          >
            <p className="text-xs font-bold leading-tight">
              Escaneie e cadastre seu cupom
              <br />
              para participar da promoção
            </p>
          </div>

          <p className="text-[10px] font-bold text-black mt-2 tracking-tight">
            www.gruporihappy.com.br/natalrihappy
          </p>

          {/* Divisor sólido */}
          <div
            className="w-full h-[1px] bg-black my-3"
            style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          />

          {/* Texto Legal Completo sem ambiguidade de datas */}
          <p className="text-[8px] leading-[1.3] font-medium text-black text-justify">
            *Promoção &quot;A Magia do Natal o Ano Todo&quot; (Modalidade Assemelhada a Sorteio),
            para pessoas físicas maiores de 18 anos, residentes no Brasil. Compras e cadastros:
            05/12/2026 (00h01) a 24/12/2026 (23h59, horário de Brasília; lojas físicas conforme
            horário de funcionamento). Compras a partir de R$ 199,99 (valor efetivamente pago, após
            descontos), com CPF na nota, nas lojas físicas participantes e site rihappy.com.br = 1
            Número da Sorte por cupom fiscal (não cumulativo por valor; limite de 3/CPF).
            Obrigatório cadastrar o cupom no hotsite com o mesmo CPF da nota e guardar o documento
            fiscal. Não participam compras com vale-presente/cartão-conteúdo, serviços,
            marketplace, itens de troca (necessário novo cupom fiscal elegível) ou compras
            canceladas/estornadas/devolvidas. Prêmio: 2 contemplados, cada um receberá 12
            vales-compras (Happy Vale) mensais de R$ 1.000 (total R$ 12.000), não conversíveis em
            dinheiro, de uso exclusivo na bandeira Ri Happy (até 3 resgates por vale: 2 em loja
            física e 1 no site). Sorteio pela Loteria Federal em 30/12/2026; apuração em 04/01/2027
            (divulgação do resultado em até 15 dias úteis após a apuração). Consulte o regulamento
            completo e as lojas participantes em www.gruporihappy.com.br/natalrihappy. Imagens
            meramente ilustrativas. Certificado de Autorização SPA/ME nº 04.054968/2026.
          </p>
        </div>
      </div>

      {/* Efeito visual de papel rasgado (apenas para tela) */}
      <div
        className="torn-effect absolute bottom-0 left-0 right-0 h-3 bg-repeat-x no-print"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 0, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 1.5px, transparent 1.5px), radial-gradient(circle at 50% 100%, #ffffff 0px, #ffffff 1.5px, transparent 1.5px)`,
          backgroundSize: `6px 3px`,
          backgroundPosition: '0 -1.5px, 0 100%',
        }}
      />
    </Card>
  );
}
