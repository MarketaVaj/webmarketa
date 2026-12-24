import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, CheckCircle, Sparkles, Send, Users, Coffee, Heart, Mail } from 'lucide-react';
import { IMAGES } from '../assets/images';

interface RetreatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReservation: () => void;
}

interface RetreatItem {
  id: string;
  title: string;
  date: string;
  location: string;
  price?: number;
  priceLabel?: string;
  priceText?: string;
  priceNote?: string;
  badge: string;
  badgeColor?: string;
  posterBg?: string;
  image: string;
  description: string;
  highlights?: string[];
  highlightsTitle?: string;
  externalLink?: string;
  ctaText?: string;
  noReservation?: boolean;
}

const RETREATS: RetreatItem[] = [
  {
    id: 'r-nivamare-2027',
    title: 'Wellness pobyt s jógou',
    date: '5. 2. – 7. 2. 2027',
    location: 'Wellness hotel Nivamare Luhačovice',
    price: 4200,
    priceLabel: 'Cena:',
    badge: 'Volná místa • Akční cena',
    badgeColor: 'bg-[#65744B]',
    posterBg: 'bg-[#7A6351]',
    image: IMAGES.poster,
    description: 'Zimní víkendový pobyt s jógou v krásném prostředí Wellness hotelu Nivamare v Luhačovicích. Čeká vás 6 klasických lekcí jógy, 2 lekce aromaterapie, polopenze a neomezený odpočinek ve wellness a saunovém světě včetně zapůjčení županu. Rezervace je možná e-mailem na straznickejogovani@gmail.com nebo přes Messenger Strážnické jógování.',
    highlights: [
      'Ubytování na 2 noci',
      'Polopenzi',
      '6 klasických lekcí jógy',
      '2 lekce aromaterapie',
      'Neomezený vstup do wellness a saunového světa',
      'Zapůjčení županu',
      'Místní poplatek',
      'Min. počet účastníků: 12'
    ],
    highlightsTitle: 'Cena zahrnuje:',
    ctaText: 'Rezervace emailem',
    externalLink: 'mailto:straznickejogovani@gmail.com?subject=Rezervace%20-%20Wellness%20pobyt%20s%20j%C3%B3gou%20Luha%C4%8Dovice%205.%20-%207.%202.%202027'
  },
  {
    id: 'r-zitkova',
    title: 'Víkendový pobyt s jógou',
    date: '12. 3. – 14. 3. 2027',
    location: 'Hotel Kopanice – Žítková',
    price: 4400,
    priceLabel: 'Cena:',
    priceNote: 'do 31. 12. 2026, potom 4 600 Kč',
    badge: 'Volná místa',
    badgeColor: 'bg-[#65744B]',
    posterBg: 'bg-[#C49D66]',
    image: IMAGES.zitkovaPoster,
    description: 'Víkendový pobyt s jógou v kouzelné a tajuplné krajině Bílých Karpat na Žítkové. Čeká vás harmonická jógová praxe obohacená o aromaterapii, společná procházka malebnou krajinou Žítkovských bohyní, lahodná polopenze a ničím nerušený odpočinek ve vířivce.',
    highlights: [
      'Ubytování na 2 noci',
      'Polopenzi',
      '7 lekcí jógy',
      'Lekce s aromaterapií',
      'Procházku po malebné krajině Žítkovských bohyní',
      'Vstup do vířivky',
      'Místní poplatek v ceně',
      'Min. počet účastníků: 10'
    ],
    highlightsTitle: 'Cena zahrnuje:',
    ctaText: 'Rezervace emailem',
    externalLink: 'mailto:straznickejogovani@gmail.com?subject=Rezervace%20-%20V%C3%ADkendov%C3%BD%20pobyt%20s%20j%C3%B3gou%20%C5%BD%C3%ADtkov%C3%A1'
  },
  {
    id: 'a-detska-joga',
    title: 'Den dětské jógy',
    date: 'Sobota 23. 1. 2027',
    location: 'Klubovna Orelské jednoty',
    priceLabel: 'Rezervace:',
    priceText: 'Každá lekce se rezervuje samostatně',
    badge: 'Volná místa',
    badgeColor: 'bg-[#65744B]',
    posterBg: 'bg-[#3E2C6E]',
    image: IMAGES.detskaJogaPoster,
    description: 'Den plný hravého pohybu a jógy pro děti všech věkových kategorií i společného cvičení s rodiči. Akcí vás provedou lektorky Nikola Zichová a Markéta Boťánková.',
    highlights: [
      '9:15 Děti s rodiči (1–4 roky)',
      '10:00 Děti 4–7 let',
      '11:00 Děti a dospělí (4–7 roků)',
      '14:00 Děti 8–13 let',
      '15:00 Děti a dospělí (8–13 let)'
    ],
    highlightsTitle: 'Program dne:',
    ctaText: 'Rezervovat v Reservio',
    externalLink: 'https://www.reservio.cz/b/straznicke-jogovani'
  },
  {
    id: 'a-indie-beseda',
    title: 'Indie – země chutí, vůní, historie a jógy',
    date: '12. 1. v 17:30',
    location: 'Komunitní centrum Strážnice (ve spolupráci s Knihovnou Strážnice)',
    badge: 'Bez rezervací',
    badgeColor: 'bg-[#65744B]',
    posterBg: 'bg-[#1E434C]',
    image: IMAGES.indiePoster,
    description: 'Beseda, která vám přiblíží kousek obrovské a fascinující země plné kontrastů. Země, kde historické památky berou dech a nad jejich velkolepostí se nepřestáváte ptát: Jak tohle mohl někdo postavit? Představí vám kus jógového světa, protože v zemi má tato praxe hluboké kořeny, a zároveň vám ukáže jinou tvář Indie – rušnou, hlasitou a neustále v pohybu. Ulice plné lidí, aut a všudypřítomných tuktuků vytvářející nezaměnitelný chaos, ve kterém se mísí troubení, pouliční ruch a každodenní život milionů lidí. A co by to byla za beseda bez zmínky o místní kuchyni. Tu nelze přehlédnout, jak je voňavá a pestrá, plná koření a překvapivých chutí. Dobré jídlo se zde stává zážitkem samo o sobě a přiměje vás zpomalit a zapomenout na hluk přelidněných ulic.',
    noReservation: true
  }
];

export const RetreatsModal: React.FC<RetreatsModalProps> = ({
  isOpen,
  onClose,
  onOpenReservation,
}) => {
  const [selectedRetreat, setSelectedRetreat] = useState<string | null>(RETREATS[0].id);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isPosterLightboxOpen, setIsPosterLightboxOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', note: '' });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setShowForm(false);
    setSubmitted(false);
    onClose();
  };

  const activeRetreat = RETREATS.find(r => r.id === selectedRetreat) || RETREATS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="retreats-modal-wrapper" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            key="retreats-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="fixed inset-0 bg-black/65 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            key="retreats-container"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative z-10 w-full max-w-4xl bg-[#F5F1EA] rounded-3xl shadow-2xl overflow-hidden border border-[#DCD4C8] text-[#24211D] my-8 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#24211D] text-white px-6 sm:px-8 py-6 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#65744B] flex items-center justify-center text-white">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal">
                    Jógové pobyty a akce
                  </h3>
                  <p className="text-xs text-[#ECE8E2] font-sans">
                    Dopřejte si několik chvil či dní klidu, jógy a inspirace
                  </p>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
              {!showForm ? (
                <>
                  {/* Retreat cards list */}
                  <div className="space-y-6">
                    {RETREATS.map((retreat) => (
                      <div
                        key={retreat.id}
                        onClick={() => {
                          setSelectedRetreat(retreat.id);
                          if (retreat.noReservation) {
                            setIsPosterLightboxOpen(true);
                          }
                        }}
                        className={`group relative rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                          selectedRetreat === retreat.id
                            ? 'bg-white border-[#65744B] ring-2 ring-[#65744B]/20 shadow-lg'
                            : 'bg-white/70 border-[#DCD4C8] hover:bg-white'
                        }`}
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                          {/* Image column displaying poster flyer */}
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedRetreat(retreat.id);
                              setIsPosterLightboxOpen(true);
                            }}
                            className={`md:col-span-5 relative min-h-[320px] md:min-h-[400px] ${retreat.posterBg || 'bg-[#1E434C]'} overflow-hidden flex items-center justify-center cursor-pointer group/poster p-1.5`}
                          >
                            <img
                              src={retreat.image}
                              alt={retreat.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain transition-transform duration-700 group-hover/poster:scale-[1.03]"
                            />
                            <div className={`absolute top-3 left-3 ${retreat.badgeColor || 'bg-[#65744B]'} text-white text-xs font-semibold px-3 py-1 rounded-full shadow z-10`}>
                              {retreat.badge}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedRetreat(retreat.id);
                                setIsPosterLightboxOpen(true);
                              }}
                              className="absolute bottom-3 right-3 bg-black/75 hover:bg-black/90 text-white text-xs px-3.5 py-1.5 rounded-full backdrop-blur-sm transition-all flex items-center gap-1.5 shadow-md z-10 cursor-pointer"
                            >
                              <span>Zobrazit plakát</span>
                              <Sparkles className="w-3.5 h-3.5 text-[#A3B18A]" />
                            </button>
                          </div>

                          {/* Detail column */}
                          <div className="md:col-span-7 p-6 space-y-4 flex flex-col justify-between">
                            <div className="space-y-3">
                              <div className="flex flex-wrap items-center gap-3 text-xs text-[#65744B] font-semibold">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" />
                                  {retreat.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5" />
                                  {retreat.location}
                                </span>
                              </div>

                              <h4 className="font-serif text-2xl font-normal text-[#24211D]">
                                {retreat.title}
                              </h4>

                              <div className="space-y-2.5">
                                {retreat.description.split('\n\n').map((paragraph, pIdx) => (
                                  <p key={pIdx} className="text-sm text-[#56514A] leading-relaxed">
                                    {paragraph}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {/* Program Highlights */}
                            {retreat.highlights && retreat.highlights.length > 0 && (
                              <div className="space-y-1.5 pt-3 border-t border-[#E2DAD0]">
                                <p className="text-xs font-semibold text-[#56514A] uppercase tracking-wider">
                                  {retreat.highlightsTitle || 'Cena zahrnuje:'}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#56514A]">
                                  {retreat.highlights.map((h, i) => (
                                    <div key={i} className="flex items-center gap-1.5">
                                      <CheckCircle className="w-3.5 h-3.5 text-[#65744B] shrink-0" />
                                      <span>{h}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Price and CTA */}
                            {retreat.noReservation ? (
                              <div className="pt-3 border-t border-[#E2DAD0] flex items-center">
                                <span className="text-sm font-semibold text-[#65744B] bg-[#65744B]/10 px-4 py-2 rounded-full border border-[#65744B]/20">
                                  Bez rezervací - Vstupné dobrovolné
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E2DAD0]">
                                <div>
                                  <span className="text-xs text-[#56514A]">{retreat.priceLabel || 'Cena:'}</span>
                                  <div className="flex flex-wrap items-baseline gap-x-2">
                                    {typeof retreat.price === 'number' ? (
                                      <span className="font-serif text-2xl font-bold text-[#24211D]">
                                        {`${retreat.price.toLocaleString('cs-CZ')} Kč`}
                                      </span>
                                    ) : retreat.priceText ? (
                                      <span className="text-sm font-semibold text-[#24211D]">
                                        {retreat.priceText}
                                      </span>
                                    ) : (
                                      <span className="font-serif text-2xl font-bold text-[#24211D]">
                                        Vstup volný
                                      </span>
                                    )}
                                    {retreat.priceNote && (
                                      <span className="text-xs sm:text-sm font-medium text-[#56514A]">
                                        {retreat.priceNote}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {retreat.externalLink ? (
                                <a
                                  href={retreat.externalLink}
                                  target={retreat.externalLink.startsWith('mailto:') ? undefined : '_blank'}
                                  rel={retreat.externalLink.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                  className="px-6 py-2.5 rounded-full bg-[#65744B] hover:bg-[#586640] text-white font-semibold text-sm transition-all shadow cursor-pointer inline-flex items-center justify-center gap-2"
                                  title={retreat.externalLink.startsWith('mailto:') ? 'Napsat e-mail na straznickejogovani@gmail.com' : undefined}
                                >
                                  {retreat.externalLink.startsWith('mailto:') && <Mail className="w-4 h-4" />}
                                  <span>{retreat.ctaText || 'Mám zájem'}</span>
                                </a>
                              ) : (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedRetreat(retreat.id);
                                    setShowForm(true);
                                  }}
                                  className="px-6 py-2.5 rounded-full bg-[#65744B] hover:bg-[#586640] text-white font-semibold text-sm transition-all shadow cursor-pointer"
                                >
                                  {retreat.ctaText || 'Mám zájem o pobyt'}
                                </button>
                              )}
                            </div>
                          )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : !submitted ? (
                /* Application form for selected retreat */
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="bg-white p-5 rounded-2xl border border-[#DCD4C8] space-y-2">
                    <span className="text-xs uppercase font-semibold text-[#65744B] tracking-wider">Vybraný pobyt:</span>
                    <h4 className="font-serif text-2xl text-[#24211D]">{activeRetreat.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-[#56514A]">
                      <span>{activeRetreat.date}</span>
                      <span>•</span>
                      <span>{activeRetreat.location}</span>
                      <span>•</span>
                      <span className="font-bold text-[#65744B]">
                        {typeof activeRetreat.price === 'number'
                          ? `${activeRetreat.price.toLocaleString('cs-CZ')} Kč${activeRetreat.priceNote ? ` (${activeRetreat.priceNote})` : ''}`
                          : 'Vstup volný'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="font-serif text-xl text-[#24211D]">Nezávazná přihláška / Rezervace pobytu</h5>
                      <span className="text-xs text-[#65744B] font-medium bg-[#65744B]/10 px-3 py-1 rounded-full">
                        Rezervace také na: straznickejogovani@gmail.com
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#56514A] uppercase">Jméno a příjmení *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Jan Nováková"
                          className="w-full px-4 py-3 rounded-xl border border-[#DCD4C8] bg-white focus:outline-none focus:ring-2 focus:ring-[#65744B] text-sm"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#56514A] uppercase">E-mail *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="vase.jmeno@email.cz"
                          className="w-full px-4 py-3 rounded-xl border border-[#DCD4C8] bg-white focus:outline-none focus:ring-2 focus:ring-[#65744B] text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#56514A] uppercase">Telefon *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+420 777 123 456"
                          className="w-full px-4 py-3 rounded-xl border border-[#DCD4C8] bg-white focus:outline-none focus:ring-2 focus:ring-[#65744B] text-sm"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#56514A] uppercase">Poznámka / Stravování / Spolucestující</label>
                        <input
                          type="text"
                          value={formData.note}
                          onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                          placeholder="Např. bezlepková strava, jedu s kamarádkou..."
                          className="w-full px-4 py-3 rounded-xl border border-[#DCD4C8] bg-white focus:outline-none focus:ring-2 focus:ring-[#65744B] text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DCD4C8] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-6 py-3 rounded-full border border-[#DCD4C8] hover:bg-white text-sm font-semibold text-[#56514A]"
                    >
                      Zpět k pobytům
                    </button>

                    <button
                      type="submit"
                      className="h-12 px-8 rounded-full bg-[#65744B] hover:bg-[#586640] text-white font-semibold transition-all shadow-md cursor-pointer flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Odeslat přihlášku</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Success state */
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-[#65744B]/15 text-[#65744B] flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-3xl sm:text-4xl text-[#24211D]">
                      Vaše přihláška byla úspěšně odeslána!
                    </h4>
                    <p className="text-sm sm:text-base text-[#56514A] max-w-md mx-auto">
                      Děkujeme за zájem o <span className="font-semibold text-[#24211D]">{activeRetreat.title}</span>. Ozveme se vám do 24 hodin na e-mail <span className="font-semibold text-[#24211D]">{formData.email}</span> s podrobnými informacemi k platbě zálohy a ubytování.
                    </p>
                  </div>

                  <div>
                    <button
                      onClick={handleReset}
                      className="h-12 px-8 rounded-full bg-[#65744B] hover:bg-[#586640] text-white font-semibold shadow-md transition-all cursor-pointer"
                    >
                      Zavřít
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* High-Resolution Poster Lightbox Pop-Up Modal */}
      {isPosterLightboxOpen && (
        <div key="poster-lightbox-wrapper" className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            key="poster-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPosterLightboxOpen(false)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Lightbox Modal Box */}
          <motion.div
            key="poster-lightbox-container"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className={`relative z-10 max-w-2xl sm:max-w-3xl w-full max-h-[94vh] ${activeRetreat.posterBg || 'bg-[#1E434C]'} rounded-2xl shadow-2xl overflow-hidden flex flex-col items-center justify-between border border-white/20`}
          >
            {/* Top Bar */}
            <div className="w-full bg-black/45 backdrop-blur-sm text-white px-5 py-3.5 flex items-center justify-between border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#A3B18A]" />
                <span className="font-serif text-lg text-white">Plakát – {activeRetreat.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsPosterLightboxOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                title="Zavřít"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Poster Image Container */}
            <div className="p-3 sm:p-5 overflow-auto max-h-[80vh] flex items-center justify-center w-full">
              <img
                src={activeRetreat.image}
                alt={`Plakát - ${activeRetreat.title}`}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-auto object-contain rounded-xl shadow-lg border border-white/10"
              />
            </div>

            {/* Footer */}
            <div className="w-full bg-black/45 backdrop-blur-sm px-5 py-3 flex items-center justify-between border-t border-white/10 text-xs text-[#ECE8E2] shrink-0">
              <span>{activeRetreat.location} • {activeRetreat.date}</span>
              <button
                type="button"
                onClick={() => setIsPosterLightboxOpen(false)}
                className="px-4 py-1.5 rounded-full bg-[#65744B] hover:bg-[#586640] text-white text-xs font-medium cursor-pointer transition-colors"
              >
                Zavřít náhled
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
