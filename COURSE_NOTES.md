# Note del corso Next.js Foundations

Queste note descrivono lo stato del repository fino alla lezione Core Web Vitals. Gli esempi sono didattici: non assumere che autenticazione, invio messaggi o scritture su database siano configurati.

## Avvio e verifiche

- `pnpm install` installa le dipendenze del monorepo.
- `pnpm dev` avvia web su `http://localhost:3000` e blog su `http://localhost:3001/blog`.
- `pnpm check-types` controlla TypeScript e `pnpm lint` esegue Biome.
- `pnpm build` esegue la build di produzione. `next/font/google` richiede accesso a Google Fonts durante la build.
- Per la build Vercel di web imposta `BLOG_URL` all'origine della distribuzione blog, senza `/blog` finale. Per lo sviluppo locale il valore predefinito è `http://localhost:3001`.

## Foundation e Core

- `(marketing)` è un route group: `/about` non contiene il nome della cartella. I layout di marketing e dashboard sono distinti.
- Il dialog è condiviso da web e blog tramite `@repo/ui/components/dialog`. Radix gestisce focus e chiusura; verifica Tab ed Escape nel browser.
- Elenco e dettaglio blog leggono la stessa fonte mock deterministica. I filtri sono nei `searchParams`; lo slug identifica il post. Un post inesistente restituisce `notFound()`.
- `generateStaticParams` prepara un sottoinsieme dei post durante la build; gli altri restano accessibili dinamicamente.
- Il form contatti valida i dati ma non invia né salva un messaggio. Il login e il database non sono configurati; la creazione di post è disabilitata e le azioni prodotti non salvano dati.
- Le variabili server non vanno stampate nell'HTML: la demo mostra solo se la configurazione è presente.

## Advanced fino a Web Vitals

- `next.config.ts` combina rewrite, Cache Components, profili `cacheLife` e configurazione immagini. Non sostituire l'intero oggetto quando si aggiunge una lezione.
- I dati runtime sono letti sotto `Suspense` o dentro route con `loading.tsx`; la pagina mostra prima il contenuto disponibile e poi quello asincrono.
- I prodotti sono dati dimostrativi locali, non un servizio reale: il cache tag è illustrativo finché non esiste un database persistente condiviso.
- La galleria usa `next/image`; il layout ripristina `next/font` insieme a Analytics e Speed Insights.
- `instrumentation-client.ts` registra LCP, INP e CLS. L'endpoint `/api/analytics/vitals` registra i campioni nel log, non in un database.
- Obiettivi della lezione: LCP sotto 2,5 s, INP sotto 200 ms e CLS sotto 0,1. Non sono risultati misurati per questo progetto.

## Da verificare insieme

1. Riavvia il server di sviluppo dopo le modifiche a `instrumentation-client.ts` e `next.config.ts`.
2. Verifica nel browser counter, dialog (focus/Tab/Escape), filtri del blog, paginazione e schermate di errore.
3. In DevTools osserva LCP, INP e CLS; esegui Lighthouse e annota condizioni e valori prima di confrontare le ottimizzazioni.
4. Pubblica una preview quando le modifiche sono pronte e controlla i dati reali in Vercel Speed Insights. Le metriche sul campo richiedono visite e tempo di raccolta.
5. Procedi con Polish & Presentation: revisione sicurezza, query, script di terze parti e immagini avanzate.

## Third-Party Scripts

- Google Analytics: integrazione Next.js `GoogleAnalytics`, caricata dopo l'idratazione solo se `NEXT_PUBLIC_GA_ID` è impostata. L'ID di misurazione è pubblico; non inserire credenziali o chiavi segrete con il prefisso `NEXT_PUBLIC_`.
- Vercel Analytics: componente `@vercel/analytics/next`, misurazione delle visite; carica il proprio script lato client tramite l'integrazione Vercel.
- Vercel Speed Insights: componente `@vercel/speed-insights/next`, misura la performance sul campo; carica il proprio script lato client tramite l'integrazione Vercel.
- Web Vitals personalizzati: codice locale in `instrumentation-client.ts`; invia le metriche all'endpoint locale `/api/analytics/vitals`, che attualmente le scrive nei log.
- Per abilitare Google Analytics, imposta `NEXT_PUBLIC_GA_ID` nel file locale `.env.local` e nelle variabili dell'ambiente Vercel interessato, quindi ricostruisci l'app. Senza ID non viene caricato lo script Google.
- Confronto TBT: esegui almeno tre misure Lighthouse prima e dopo, con stesse condizioni, e registra la mediana. Nessuna misurazione è stata ancora registrata. Monitora l'INP reale con Vercel Speed Insights dopo il deploy e verifica gli eventi Google in DebugView, senza duplicati.
