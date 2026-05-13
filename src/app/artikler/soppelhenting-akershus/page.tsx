import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Søppelhenting i Akershus: Hva kan hentes og hvordan bestille",
  description:
    "Trenger du å bli kvitt søppel, gammelt inventar eller bygningsavfall i Akershus? Vi tilbyr enkel søppelhenting, vi henter, du slipper stresset.",
  keywords: ["søppelhenting Akershus"],
};

export default function SoppelhentingAkershusArticlePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-16 pt-10 sm:px-6">
      <article className="p-1 sm:p-0">
        <a
          href="/artikler"
          className="inline-flex items-center text-sm font-semibold text-[#1C1C1E] underline decoration-2 underline-offset-4"
        >
          ← Gå tilbake
        </a>

        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Søppelhenting i Akershus: Hva kan hentes og hvordan bestille
        </h1>

        <p className="mt-4 text-base leading-7 text-[#4b4b4f]">
          Bod som har blitt lager for ting ingen bruker. En hage full av
          greinavfall etter høstens rydding. Gamle møbler som ikke fikk plass i
          den nye leiligheten. Det er ting som bare står og venter, fordi det er
          tungvint å gjøre noe med det.
        </p>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Vi gjør det enkelt. Du forteller oss hva du trenger å bli kvitt, vi
          henter det og kjører det dit det hører hjemme.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Hva kan vi hente?</h2>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Vi henter det meste som får plass i en varebil. Vanlige oppdrag vi tar:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7 text-[#4b4b4f]">
          <li>Gamle møbler - sofaer, madrasser, bokhyller, bord og stoler</li>
          <li>Hvitevarer - komfyrer, kjøleskap, vaskemaskiner</li>
          <li>Hageavfall - greiner, jord, gressklipp og annet organisk avfall</li>
          <li>Bygningsavfall - rester etter oppussing som ikke er farlig avfall</li>
          <li>
            Generelt ryddeavfall - det som samler seg etter en skikkelig
            bodopprydding
          </li>
        </ul>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Er du usikker på om vi tar det du har, spør oss. Vi er ærlige om hva vi
          kan og ikke kan håndtere.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Hva vi ikke henter</h2>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Vi tar ikke farlig avfall. Det inkluderer maling, løsemidler,
          batterier, elektrisk avfall med skjerm (TV, PC-skjermer) og kjemikalier.
          Dette må leveres til godkjent mottak, nærmeste for deg i Akershus er
          Follestad i Ski eller Grønmo i Oslo.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Slik bestiller du</h2>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Det er ingen komplisert prosess:
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-base leading-7 text-[#4b4b4f]">
          <li>Ta kontakt via telefon eller e-post</li>
          <li>Beskriv kort hva som skal hentes og hvor det befinner seg</li>
          <li>Vi avtaler dato og tidspunkt som passer</li>
          <li>Vi henter, du er ferdig</li>
        </ol>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Du trenger ikke sortere eller pakke noe på forhånd, men det kan hjelpe
          oss å gi deg et nøyaktig prisestimat hvis du har en grov oversikt over
          mengde.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Hvor mye koster det?</h2>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Prisen avhenger av mengde og type avfall. Vi gir alltid et estimat før
          vi avtaler noe. Det er ingen skjulte kostnader, du vet hva du betaler
          før vi starter.
        </p>

        <h2 className="mt-8 text-2xl font-bold">Hvilke områder dekker vi?</h2>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Vi holder til på Holmlia og kjører i hele Akershus og Oslo. Vi kjenner
          områdene godt og er raskt på plass.
        </p>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Noen steder vi dekker jevnlig:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7 text-[#4b4b4f]">
          <li>Holmlia, Lambertseter og Søndre Nordstrand</li>
          <li>Oppegård, Ski og Kolbotn</li>
          <li>Ås, Frogn og Nesodden</li>
          <li>Nordstrand og resten av Oslo syd</li>
        </ul>

        <h2 className="mt-8 text-2xl font-bold">Bestill søppelhenting i dag</h2>
        <p className="mt-3 text-base leading-7 text-[#4b4b4f]">
          Ikke la det stå der lenger enn nødvendig. Ta kontakt så ordner vi det.
        </p>
        <p className="mt-3 text-base leading-7">
          📞{" "}
          <a className="font-semibold underline" href="tel:+4740000000">
            +47 40 00 00 00
          </a>
          <br />
          📧{" "}
          <a className="font-semibold underline" href="mailto:post@holmliatransport.no">
            post@holmliatransport.no
          </a>
        </p>

        <p className="mt-5 text-sm italic text-[#4b4b4f]">
          Vi henter søppel og avfall i hele Akershus og Oslo, raskt og uten
          stress.
        </p>
      </article>
    </main>
  );
}
