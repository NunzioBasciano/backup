import CardMapper from "./component/CardMapper";
import { categories } from "./constant/categories";
import SectionGen from "./component/SectionGen";
import ArticlePrev from "./component/ArticlePrev";
import { primoPiano } from "./constant/primoPiano";

const data = categories;
const lastArticles = primoPiano;

export default function Home() {
  return (
    <>
      <main className="max-w-6xl mx-auto px-4 py-10">
        <section className="grid md:grid-cols-2 gap-8 items-center bg-white p-[40px] rounded-2xl">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-drab-dark-brown">
              “Philips Airfryer XL Serie 3000 vs Cosori XXL 5,5 L: quale
              scegliere?
            </h2>
            <p className="text-gray-600 mb-6">
              Confronti onesti, test in cucina e consigli per trovare il
              prodotto giusto su Amazon. Scopri guide, offerte e la nostra
              selezione curata di prodotti per rendere la tua casa più smart e
              funzionale.
            </p>

            <div className="flex gap-3">
              <a
                href="#featured"
                className="px-5 py-3 rounded-lg bg-green font-semibold shadow text-white"
              >
                Scopri le recensioni
              </a>
              <a
                href="#categorie"
                className="px-5 py-3 rounded-lg bg-cocoa-brown border"
              >
                Sfoglia per categoria
              </a>
            </div>

            <ul className="mt-6 text-sm text-gray-500 space-y-2">
              <li>✅ Recensioni testate in cucina</li>
              <li>✅ Confronti aggiornati ogni mese</li>
              <li>✅ Link rapidi ad Amazon (programma di affiliazione)</li>
            </ul>
          </div>

          <div>
            <div className="rounded-2xl shadow p-6 bg-white">
              {/*   <img
                src="https://placehold.co/600x400?text=Prodotto+in+evidenza"
                alt="Prodotto in evidenza"
                className="w-full h-56 object-cover rounded-lg mb-4"
              /> */}
              <h3 className="font-semibold text-lg text-robin-egg-clue">
                Instant Pot Duo — Recensione completa
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Multicooker versatile, ideale per risparmiare tempo in cucina.
                Scopri pro, contro e la migliore offerta su Amazon.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="px-4 py-2 rounded-md bg-robin-egg-clue font-medium hover:bg-white hover:border-[1px] hover:border-robin-egg-clue hover:text-robin-egg-clue "
                >
                  Leggi la recensione
                </a>
                <a
                  href="#"
                  className="px-4 py-2 rounded-md bg-white border-[1px] border-robin-egg-clue text-robin-egg-clue "
                >
                  Compra su Amazon
                </a>
              </div>
            </div>
          </div>
        </section>

        <SectionGen title="In primo priano">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lastArticles.map((article, index) => (
              <ArticlePrev
                key={index}
                title={article.title}
                desc={article.desc}
                imgSrc={article.img}
              />
            ))}
          </div>
        </SectionGen>

        <CardMapper
          id="carousel-categories"
          arrayOfCards={data}
          title="Categorie"
        />

        <section id="ultime" className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Ultime recensioni</h3>
            <a href="#" className="text-sm text-gray-600">
              Archivio recensioni
            </a>
          </div>

          <div className="space-y-4">
            <article className="bg-white rounded-xl shadow p-4 flex gap-4">
              {/*        <img
                src="https://placehold.co/120x90?text=Immagine"
                alt=""
                className="w-28 h-20 object-cover rounded-md"
              /> */}
              <div>
                <a href="#" className="font-semibold">
                  Recensione — Cestello per cottura a vapore (B0D7LDBRHK)
                </a>
                <p className="text-xs text-gray-500 mt-1">
                  Breve estratto: perfetto per cuocere al vapore in pentole e
                  multicooker. Leggi la valutazione completa.
                </p>
                <div className="mt-2 text-sm">
                  <a
                    href="#"
                    className="mr-3 px-3 py-1 rounded-md bg-[#FFD6C0]"
                  >
                    Leggi
                  </a>
                  <a href="#" className="px-3 py-1 rounded-md bg-white border">
                    Compra
                  </a>
                </div>
              </div>
            </article>

            <article className="bg-white rounded-xl shadow p-4 flex gap-4">
              {/*     <img
                src="https://placehold.co/120x90?text=Immagine"
                alt=""
                className="w-28 h-20 object-cover rounded-md"
              /> */}
              <div>
                <a href="#" className="font-semibold">
                  Recensione — Coperchio in vetro per Instant Pot
                </a>
                <p className="text-xs text-gray-500 mt-1">
                  Breve estratto: alternativa pratica per controllare la cottura
                  senza perdere calore.
                </p>
                <div className="mt-2 text-sm">
                  <a
                    href="#"
                    className="mr-3 px-3 py-1 rounded-md bg-[#FFD6C0]"
                  >
                    Leggi
                  </a>
                  <a href="#" className="px-3 py-1 rounded-md bg-white border">
                    Compra
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          id="guida-acquisto"
          className="mt-12 bg-white rounded-2xl p-6 shadow"
        >
          <h3 className="text-2xl font-bold mb-3">Guide all acquisto</h3>
          <p className="text-gray-600">
            Guide pratiche per scegliere l elettrodomestico giusto: cosa
            guardare, caratteristiche da non perdere e come risparmiare su
            Amazon.
          </p>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <a href="#" className="p-4 rounded-lg border">
              Come scegliere una friggitrice ad aria
            </a>
            <a href="#" className="p-4 rounded-lg border">
              Quale robot da cucina per la tua famiglia
            </a>
          </div>
        </section>

        <section
          id="newsletter"
          className="mt-12 flex flex-col md:flex-row gap-6 items-center justify-between bg-gradient-to-r from-[#FFF4E6] to-[#F2FFF9] rounded-2xl p-6"
        >
          <div>
            <h4 className="text-xl font-bold">
              Ricevi offerte e recensioni mensili
            </h4>
            <p className="text-sm text-gray-600">
              Iscriviti alla newsletter per ricevere la nostra selezione di
              offerte Amazon e le nuove recensioni.
            </p>
          </div>
          <form className="flex gap-3 w-full md:w-auto">
            <input
              aria-label="email"
              type="email"
              placeholder="La tua email"
              className="px-4 py-2 rounded-lg border w-full md:w-64"
            />
            <button className="px-4 py-2 rounded-lg bg-[#A3D9C8] font-semibold">
              Iscriviti
            </button>
          </form>
        </section>

        <section id="about" className="mt-8 text-xs text-gray-500">
          <p>
            <strong>Disclaimer affiliazione:</strong> Questo sito partecipa al
            Programma di Affiliazione Amazon. Ciò significa che potremmo
            ricevere una commissione dalle vendite effettuate attraverso i link
            presenti nelle nostre recensioni, senza costi aggiuntivi per te. Le
            nostre recensioni sono indipendenti e basate su test e ricerche.
          </p>
        </section>

        <footer className="mt-8 border-t pt-6 pb-12 text-sm text-gray-600">
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-6">
            <div>
              <h5 className="font-semibold">Smart Pick</h5>
              <p className="mt-2">
                Recensioni obiettive su elettrodomestici per la casa. Seguici su
                Instagram per video e demo brevi.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h6 className="font-medium">Supporto</h6>
                <ul className="mt-2 space-y-1">
                  <li>
                    <a href="#">Contatti</a>
                  </li>
                  <li>
                    <a href="#">Collabora con noi</a>
                  </li>
                  <li>
                    <a href="#">Privacy</a>
                  </li>
                </ul>
              </div>
              <div>
                <h6 className="font-medium">Categorie</h6>
                <ul className="mt-2 space-y-1">
                  <li>
                    <a href="#">Cucina</a>
                  </li>
                  <li>
                    <a href="#">Pulizia</a>
                  </li>
                  <li>
                    <a href="#">Caffè</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
