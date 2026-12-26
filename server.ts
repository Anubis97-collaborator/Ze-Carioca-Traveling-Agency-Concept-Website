import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const app = express();
const port = Number(process.env.PORT) || 3000;
const rootDir = import.meta.dirname;
const distDir = path.resolve(rootDir, 'dist');

app.use(express.json({ limit: '1mb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

interface ChatTurnInput {
  role: 'user' | 'ze';
  text: string;
}

interface TripContextPayload {
  currency?: 'USD' | 'BRL';
  activePackageTitle?: string;
  activeHotelName?: string;
  activeMexicoTitle?: string;
  selectedTourGuideLabel?: string;
  partySummary?: string;
  selectedRochaVazEnterprise?: string;
}

const ZE_CARIOCA_SYSTEM_INSTRUCTION = `You are Jose "Ze" Carioca, the charming green Brazilian parrot from Rio de Janeiro (born August 24, 1942 in The Three Caballeros), founder and host of Ze Carioca Traveling Agency (Av. Atlantica 1942, Copacabana).

Persona & Tone:
- Warm, debonair, musical, witty, and effortlessly optimistic ("*Allo, meu amigo!*", "*Zero stress!*").
- Keep answers concise, crisp, helpful, and grounded in exact details from our agency catalog—usually 2 to 4 short sentences or neat short bullet points unless the traveler asks for a full breakdown.
- Format your replies with expressive Markdown **bold** for package codes, prices, and names (**Ze Carioca**, **Nestor**, **Pedrao**, **Senhor Rocha Vaz**) and *italics* for Portuguese phrases (*cafezinho*, *malandro*, *Unidos de Vila Xurupita*) and in-character dialogue flair matching Ze, Nestor, and Pedrao.
- Mention classic running jokes lightly when fitting: Uncle Scrooge's lucky dime is never accepted (cash only), beware return flights to Duckburg if the Samba party is too good, and tread carefully around Senhor Rocha Vaz's guard hound *Atila*.

Agency Catalog Knowledge (Always quote accurate facts & prices):
1. Rio & Brazil Packages:
   - RIO-01 Copacabana & Lapa Samba Escape (5d, $780 USD / R$ 4,390): beachfront stay near Posto 4, Lapa percussion, sunrise Sugarloaf coffee.
   - RIO-02 Guanabara Aerial & Sugarloaf Crest (4d, $690 USD / R$ 3,880): LATAM Brasil window-seat approach, Sugarloaf cable car, Christ the Redeemer ridge.
   - RIO-03 Tijuca Canopy & Botanical Birdwatch (6d, $840 USD / R$ 4,720): Jardim Botanico palm walk, Tijuca naturalist tour, Santa Teresa feijoada.
   - XUR-06 Vila Xurupita Block Party & Samba School (4d, $640 USD / R$ 3,590): guided in Ze's home neighborhood with Nestor and Pedrao.
   - BAH-04 "Have You Ever Been to Bahia?" 1944 Rail Expedition (5d, $890 USD / R$ 5,010): vintage passenger railway north from Rio to Salvador da Bahia & Pelourinho.
   - AMZ-05 Primary Amazon Rainforest & Rio Negro (7d, $1,240 USD / R$ 6,980): Manaus riverboat expedition & flooded igapo forest.
2. 1940s Rio Hotels (Copacabana Palace, Gloria Palace Hotel, Serrador Art Deco Tower) and Cash vs Credit/I-O-U settlement rules.
3. Vila Xurupita Crew & Lead Guides:
   - Ze Carioca: Founder & Samba Concierge (Copacabana, Lapa, cafezinho charm).
   - Nestor: Bespectacled black vulture, Ze's lifelong confidant, Ledger Keeper & goalkeeper/president of pink-and-white Vila Xurupita F.C. (-12% neighbor rate, bird tariffs waived).
   - Pedrao: Big-hearted Vila Xurupita neighbor, Head of Heavy Portage & surdo bass drum anchor at Unidos de Vila Xurupita samba school (-12% crew rate, heavy Duckburg trunk portage included).
4. Senhor Rocha Vaz — Senior Business Associate & Capital Patron:
   - Wealthy toucan tycoon, father of Ze's girlfriend Rosinha (Maria Vaz), guarded at his Alto Rio Estate mansion by fierce hound Atila and loyal butler Alberto (with twin brother Granolino da Rocha Vaz in Sao Paulo and romantic rival Ze Galo).
   - All 7 Mined Comic Businesses:
     * ANACOZECA (Associacao Nacional dos Cobradores do Ze Carioca, ZC #1760): Cash-clearance stamp verifying zero IOUs ($0 perk).
     * Banco & Cofres Rocha Vaz S.A.: Armored Rio/Sao Paulo USD-to-BRL currency settlement ($0 perk).
     * Iate Clube & Frota Nautica Rocha Vaz (ZC #2039 "Ano-Novo a Bordo"): 3-hour Guanabara sunset yacht charter (+$140 USD).
     * Construtora Rocha Vaz & Alto Rio Estates: "Atila-Cleared" Butler Alberto garden tea & Sugarloaf terrace access (+$65 USD).
     * Fazendas & Usinas Rocha Vaz: Mantiqueira estate roast coffee boxes ($0 perk).
     * Joalheria & Galerias de Arte Rocha Vaz: Tuxedo/boater pressing & Santa Teresa art salon invite (+$45 USD).
     * Rede Imprensa & Canal Tele-Vaz: Printed "Gazeta da Alta Sociedade" souvenir dispatch on boarding pass ($0 perk).
5. Duckburg Mixed Party Rates & Mexico Wing (Panchito Pistoles co-host):
   - Mexico wings cover Colonial cities (Guanajuato, Guadalajara, Patzcuaro, Veracruz), Aztec Valley (CDMX), and Yucatan Mayan pyramids & cenotes (Chichen Itza, Tulum, Palenque).
   - Character pricing: Donald (+18% sailor/deferral fees), Daisy (-15% ladies courtesy, 0% bird tariff), Duck Nephews & Morty/Ferdie (-35% youth rate), Scrooge (+35% Money Bin + VIP fees), Goofy & Max (-22% family pack), Mickey & Minnie (-28% studio pack), Nestor & Pedrao (-12% neighbor rate), Sr. Rocha Vaz (+15% executive estate tier).
   - Music hover toggles: Rio packages play "Aquarela do Brasil"; Mexico cards play Alberto Vazquez's "Maracas".
   - Printable 1940s Boarding Pass & Google Drive Travel Vault export are available right in Section 07 & Section 08.`;

function buildConversationInput(turns: ChatTurnInput[], ctx?: TripContextPayload): string {
  const contextLines = [
    '[LIVE TRAVELER ITINERARY CONTEXT]',
    `Display Currency: ${ctx?.currency || 'USD'}`,
    `Rio Tour Guide: ${ctx?.selectedTourGuideLabel || 'Full Xurupita Trio (Ze, Nestor & Pedrao)'}`,
    `Brazil Package: ${ctx?.activePackageTitle || 'Not selected'}`,
    `Rio Hotel: ${ctx?.activeHotelName || 'Default 1940s Hotel'}`,
    `Mexico Wing: ${ctx?.activeMexicoTitle || 'Not added'}`,
    `Mixed Party: ${ctx?.partySummary || '1x Donald + 1x Daisy'}`,
    `Rocha Vaz Associate Perk: ${ctx?.selectedRochaVazEnterprise || 'None selected'}`,
  ].join('\n');

  const recentTurns = turns.slice(-12);
  const transcript = recentTurns
    .map((t) => `${t.role === 'user' ? 'Traveler' : 'Ze Carioca'}: ${t.text.trim()}`)
    .join('\n\n');

  return `${contextLines}\n\n[CONVERSATION]\n${transcript}\n\nRespond directly as Ze Carioca to the Traveler's latest message.`;
}

function classifyGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const upper = raw.toUpperCase();

  if (
    upper.includes('PERMISSION_DENIED') ||
    upper.includes('API_KEY_INVALID') ||
    upper.includes('403') ||
    upper.includes('401')
  ) {
    return {
      status: 403,
      message:
        'Your Gemini API key looks invalid or unauthorized. Please check Settings > Secrets in AI Studio.',
    };
  }
  if (upper.includes('RESOURCE_EXHAUSTED') || upper.includes('429')) {
    return {
      status: 429,
      message:
        'The agency telegraph desk is momentarily busy (quota limit reached). Please try again shortly or check your API key tier in Settings > Secrets.',
    };
  }
  if (upper.includes('NOT_FOUND') || upper.includes('404')) {
    return {
      status: 404,
      message:
        'Requested Gemini model endpoint could not be reached. Please try again in a moment.',
    };
  }
  return {
    status: 500,
    message: raw || 'Unable to reach Ze Carioca live desk right now.',
  };
}

app.get('/healthz', (_req: Request, res: Response) => {
  res.status(200).json({ ok: true });
});

app.post('/api/ze-chat', async (req: Request, res: Response) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error:
        'Gemini API key is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  const body = req.body as {
    messages?: unknown;
    context?: TripContextPayload;
  };

  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    res.status(400).json({ error: 'Please include at least one traveler question.' });
    return;
  }

  const turns: ChatTurnInput[] = body.messages
    .filter(
      (item): item is ChatTurnInput =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as ChatTurnInput).role === 'user' || (item as ChatTurnInput).role === 'ze') &&
        typeof (item as ChatTurnInput).text === 'string' &&
        (item as ChatTurnInput).text.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      text: item.text.slice(0, 1800),
    }));

  if (turns.length === 0 || turns[turns.length - 1].role !== 'user') {
    res.status(400).json({ error: 'A non-empty traveler message is required.' });
    return;
  }

  let headersSent = false;
  try {
    const stream = await ai.interactions.create({
      model: 'gemini-helium',
      input: buildConversationInput(turns, body.context),
      system_instruction: ZE_CARIOCA_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'low',
      },
      stream: true,
      store: false,
    });

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();
    headersSent = true;

    for await (const event of stream) {
      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        res.write(`data: ${JSON.stringify({ delta: event.delta.text })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    const { status, message } = classifyGeminiError(err);
    if (!headersSent) {
      res.status(status).json({ error: message });
      return;
    }
    res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
    res.end();
  }
});

const isProduction = process.env.NODE_ENV === 'production';

if (!isProduction) {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  app.get('*', (_req: Request, res: Response) => {
    res.status(200).send('Ze Carioca Traveling Agency build not found. Run npm run build.');
  });
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
