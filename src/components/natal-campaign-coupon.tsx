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

          {/* Chamada curta e direta */}
          <p className="text-xs font-bold leading-tight text-black">
            Compre <span className="font-black">R$ 199,99</span> e concorra a
          </p>

          <div className="my-1 leading-none">
            <p className="font-black text-[34px] leading-none tracking-tighter text-black">
              R$ 1.000
            </p>
            <p className="font-black text-base uppercase tracking-tight text-black">
              POR MÊS EM BRINQUEDOS
            </p>
          </div>

          <p className="text-[11px] font-bold leading-tight text-black">
            todos os meses, o ano todo!
          </p>

          {/* QR Code compacto */}
          <div className="mt-2.5 bg-white p-1">
            <QRCode
              value={CAMPAIGN_QR_URL}
              size={116}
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
            <p className="text-[11px] font-bold uppercase tracking-wide leading-tight">
              Escaneie para participar
            </p>
          </div>

          <div
            className="w-full h-[1px] bg-black my-2"
            style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          />

          {/* Rodapé legal resumido */}
          <p className="text-[8px] leading-tight font-medium text-black">
            05/12 a 24/12/2026 • CPF na nota = 1 nº da sorte (máx. 3/CPF) • Sorteio 30/12/2026
            <br />
            Regulamento: www.gruporihappy.com.br/natalrihappy
            <br />
            Cert. Autorização SPA/ME nº 04.054968/2026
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
            Ao comprar <span className="font-extrabold">R$199,99</span>,
            <br />
            você concorre a
          </p>

          {/* Prêmio em Destaque */}
          <div className="my-2.5 flex flex-col items-center justify-center">
            <span className="font-black text-[44px] leading-[0.95] tracking-tighter text-black">
              R$ 1.000
            </span>
            <span className="font-black text-[30px] leading-none tracking-tight uppercase text-black mt-0.5">
              POR MÊS
            </span>
          </div>

          {/* Subtítulo */}
          <p className="text-xs font-bold leading-snug text-black px-1">
            para gastar em brinquedos,
            <br />
            todos os meses, durante
            <br />
            o ano todo!
          </p>

          {/* QR Code com moldura P&B */}
          <div
            className="mt-4 p-[3px] bg-black inline-block"
            style={{ backgroundColor: '#000000', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
          >
            <div className="bg-white p-2">
              <QRCode
                value={CAMPAIGN_QR_URL}
                size={148}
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
              Escaneie para participar
              <br />
              da promoção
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

          {/* Texto Legal */}
          <p className="text-[8.5px] leading-[1.3] font-medium text-black text-justify">
            Promoção &quot;A Magia do Natal o Ano Todo&quot;, válida para compras e cadastros de
            05/12/2026 a 24/12/2026 (maiores de 18 anos). Compras a partir de R$ 199,99 com CPF na
            nota = 1 Número da Sorte (limite de 3/CPF). Promoção não cumulativa; não participam
            itens de troca (necessário novo cupom fiscal elegível), marketplace, serviços e
            vale-presente. Sorteio em 30/12/2026. Regulamento completo em
            www.gruporihappy.com.br/natalrihappy. Imagens meramente ilustrativas. Certificado de
            Autorização SPA/ME nº 04.054968/2026.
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
