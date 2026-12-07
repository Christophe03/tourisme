'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Check,
  MapPin,
  Clock,
  Users,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Circuit,
  CIRCUITS,
  Destination,
  Article,
  GalleryPhoto,
} from '@/lib/mali-data';
import { MaliImage } from './MaliImage';

function formatFcfa(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;
}

/* -------------------------------------------------------------------------- */
/* Booking & Custom Inquiry Modal                                             */
/* -------------------------------------------------------------------------- */

interface BookingModalProps {
  isOpen: boolean;
  initialCircuit: Circuit | null;
  initialMode: 'circuit' | 'custom';
  prefilledDates?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialCircuit,
  initialMode,
  prefilledDates = '',
  onClose,
}: BookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <BookingModalInner
          key={`${initialMode}-${initialCircuit?.id ?? 'none'}-${prefilledDates}`}
          initialCircuit={initialCircuit}
          initialMode={initialMode}
          prefilledDates={prefilledDates}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function BookingModalInner({
  initialCircuit,
  initialMode,
  prefilledDates = '',
  onClose,
}: Omit<BookingModalProps, 'isOpen'>) {
  const [mode, setMode] = useState<'circuit' | 'custom'>(initialMode);
  const [selectedCircuitId, setSelectedCircuitId] = useState<string>(
    initialCircuit?.id ?? CIRCUITS[0].id
  );
  const [travelDates, setTravelDates] = useState(
    prefilledDates || '14 – 20 novembre 2026'
  );
  const [travelers, setTravelers] = useState(2);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const activeCircuit =
    CIRCUITS.find((c) => c.id === selectedCircuitId) ?? CIRCUITS[0];

  const estimatedTotal = activeCircuit.priceFcfa * travelers;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Veuillez indiquer votre nom complet.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setErrorMsg(
        'Veuillez renseigner un numéro WhatsApp ou une adresse e-mail.'
      );
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Le format de l'adresse e-mail semble invalide.");
      return;
    }
    setErrorMsg('');
    const refCode = `TDM-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setConfirmationRef(refCode);
  };

  const whatsappText = encodeURIComponent(
    mode === 'circuit'
      ? `Bonjour Terres du Mali, je souhaite réserver le circuit "${activeCircuit.title}" pour ${travelers} voyageur(s) (${travelDates}). Réf: ${confirmationRef ?? 'Nouvelle demande'} - ${fullName || 'Voyageur'}`
      : `Bonjour Terres du Mali, je souhaite préparer un séjour sur mesure au Mali pour ${travelers} voyageur(s) (${travelDates}). ${notes}`
  );

  return (
    <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-light-on-surface/60"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low sticky top-0 z-10">
              <div>
                <h2
                  id="booking-modal-title"
                  className="font-headline text-[22px] font-semibold text-light-on-surface"
                >
                  {mode === 'circuit'
                    ? 'Réserver un circuit'
                    : 'Voyage sur mesure au Mali'}
                </h2>
                <p className="font-body text-[13px] text-light-on-surface-variant">
                  Réponse confirmée par notre agence de Bamako sous 2 heures
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fenêtre de réservation"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {confirmationRef ? (
              <div className="p-6 md:p-8 flex flex-col items-center text-center gap-5">
                <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-medium text-light-secondary uppercase tracking-wider">
                    Demande enregistrée · Réf. {confirmationRef}
                  </span>
                  <h3 className="font-headline text-[24px] font-semibold text-light-on-surface">
                    Merci {fullName}, votre dossier est prêt
                  </h3>
                  <p className="font-body text-[15px] text-light-on-surface-variant max-w-md">
                    {mode === 'circuit'
                      ? `Nous avons bien enregistré votre pré-réservation pour « ${activeCircuit.title} » (${travelers} voyageur${travelers > 1 ? 's' : ''}, ${travelDates}).`
                      : `Notre conseiller à Bamako étudie votre projet de séjour sur mesure (${travelers} voyageur${travelers > 1 ? 's' : ''}, ${travelDates}).`}
                  </p>
                </div>

                {mode === 'circuit' && (
                  <div className="w-full bg-light-surface-container-low border border-light-outline-variant rounded-sm p-4 flex items-center justify-between text-left">
                    <span className="font-body text-[14px] text-light-on-surface-variant">
                      Estimation totale ({travelers} pers.)
                    </span>
                    <span className="font-title text-[18px] font-semibold text-light-on-surface tabular-nums">
                      {formatFcfa(estimatedTotal)}
                    </span>
                  </div>
                )}

                <div className="w-full flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={`https://wa.me/22320220000?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 py-3 font-label text-[15px] font-semibold hover:bg-light-primary-container transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Confirmer sur WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-5 py-3 font-label text-[15px] font-medium hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-1 p-1 bg-light-surface-container rounded-lg">
                  <button
                    type="button"
                    onClick={() => setMode('circuit')}
                    className={`py-2 px-3 rounded-md font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                      mode === 'circuit'
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    Circuit accompagné
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('custom')}
                    className={`py-2 px-3 rounded-md font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                      mode === 'custom'
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    Séjour sur mesure
                  </button>
                </div>

                {mode === 'circuit' && (
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-circuit"
                      className="font-label text-[13px] font-medium text-light-on-surface"
                    >
                      Circuit choisi
                    </label>
                    <select
                      id="booking-circuit"
                      value={selectedCircuitId}
                      onChange={(e) => setSelectedCircuitId(e.target.value)}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none"
                    >
                      {CIRCUITS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title} — {c.priceFormatted}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-dates"
                      className="font-label text-[13px] font-medium text-light-on-surface"
                    >
                      Dates souhaitées
                    </label>
                    <input
                      id="booking-dates"
                      type="text"
                      value={travelDates}
                      onChange={(e) => setTravelDates(e.target.value)}
                      placeholder="14 – 20 novembre 2026"
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-travelers"
                      className="font-label text-[13px] font-medium text-light-on-surface"
                    >
                      Nombre de voyageurs
                    </label>
                    <select
                      id="booking-travelers"
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
                        <option key={count} value={count}>
                          {count} voyageur{count > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-name"
                    className="font-label text-[13px] font-medium text-light-on-surface"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex. Aminata Konaté"
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-phone"
                      className="font-label text-[13px] font-medium text-light-on-surface"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+223 70 00 00 00"
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-email"
                      className="font-label text-[13px] font-medium text-light-on-surface"
                    >
                      E-mail
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voyageur@exemple.com"
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-notes"
                    className="font-label text-[13px] font-medium text-light-on-surface"
                  >
                    Précisions ou envies particulières
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Rythme souhaité, hébergement, transfert depuis l'aéroport de Bamako-Sénou..."
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface focus:border-light-primary focus:outline-none resize-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-[13px] font-medium text-light-error bg-light-error-container/40 border border-light-error/30 rounded-sm px-3.5 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                {mode === 'circuit' && (
                  <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm px-4 py-3 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="font-label text-[12px] text-light-on-surface-variant">
                        Estimation indicative ({travelers} voyageur
                        {travelers > 1 ? 's' : ''})
                      </span>
                      <span className="font-body text-[12px] text-light-on-surface-variant">
                        Aucun paiement requis à cette étape
                      </span>
                    </div>
                    <span className="font-title text-[18px] font-semibold text-light-on-surface tabular-nums">
                      {formatFcfa(estimatedTotal)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-light-outline-variant px-5 py-2.5 font-label text-[14px] font-medium text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-[15px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    Envoyer la demande
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Circuit Detail Modal                                                       */
/* -------------------------------------------------------------------------- */

interface CircuitDetailModalProps {
  circuit: Circuit | null;
  onClose: () => void;
  onReserve: (circuit: Circuit) => void;
}

export function CircuitDetailModal({
  circuit,
  onClose,
  onReserve,
}: CircuitDetailModalProps) {
  useEffect(() => {
    if (!circuit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [circuit, onClose]);

  return (
    <AnimatePresence>
      {circuit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="circuit-detail-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-light-on-surface/60"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm shadow-2xl"
          >
            <div className="relative">
              <MaliImage
                src={circuit.image}
                alt={circuit.imageAlt}
                fallbackLabel={circuit.title}
                className="w-full h-56 md:h-64 object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fiche du circuit"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 md:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-medium text-light-secondary">
                  {circuit.meta}
                </span>
                <h2
                  id="circuit-detail-title"
                  className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface"
                >
                  {circuit.title}
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                  {circuit.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-light-surface-container py-4">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-[12px] text-light-on-surface-variant">
                      Départ
                    </p>
                    <p className="font-body text-[13px] font-medium text-light-on-surface">
                      {circuit.departure}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Users
                    className="w-4 h-4 text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-[12px] text-light-on-surface-variant">
                      Taille du groupe
                    </p>
                    <p className="font-body text-[13px] font-medium text-light-on-surface">
                      {circuit.groupSize}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar
                    className="w-4 h-4 text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-[12px] text-light-on-surface-variant">
                      Meilleure saison
                    </p>
                    <p className="font-body text-[13px] font-medium text-light-on-surface">
                      {circuit.bestSeason}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  Itinéraire jour par jour
                </h3>
                <div className="flex flex-col divide-y divide-light-surface-container border border-light-outline-variant rounded-sm">
                  {circuit.itinerary.map((step) => (
                    <div key={step.day} className="p-4 flex flex-col gap-1">
                      <span className="font-label text-[12px] font-semibold text-light-secondary uppercase tracking-wider">
                        {step.day} · {step.title}
                      </span>
                      <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                  Inclus dans le séjour
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {circuit.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-[14px] text-light-on-surface-variant"
                    >
                      <Check
                        className="w-4 h-4 text-light-primary mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-light-outline-variant">
                <div className="flex flex-col">
                  <span className="font-label text-[12px] text-light-on-surface-variant">
                    À partir de
                  </span>
                  <span className="font-title text-[20px] font-semibold text-light-on-surface tabular-nums">
                    {circuit.priceFormatted}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onReserve(circuit);
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[15px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Réserver ce circuit
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Destination Detail Modal                                                   */
/* -------------------------------------------------------------------------- */

interface DestinationModalProps {
  destination: Destination | null;
  onClose: () => void;
  onFilterByRegion: (regionKey: string) => void;
}

export function DestinationModal({
  destination,
  onClose,
  onFilterByRegion,
}: DestinationModalProps) {
  useEffect(() => {
    if (!destination) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [destination, onClose]);

  return (
    <AnimatePresence>
      {destination && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-light-on-surface/60"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm shadow-2xl"
          >
            <div className="relative">
              <MaliImage
                src={destination.image}
                alt={destination.imageAlt}
                fallbackLabel={destination.title}
                className="w-full h-56 object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer les détails de la destination"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-medium text-light-secondary">
                  {destination.subtitle}
                </span>
                <h2
                  id="dest-modal-title"
                  className="font-headline text-[24px] font-semibold text-light-on-surface"
                >
                  {destination.title}
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                  {destination.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-4">
                <div>
                  <p className="font-label text-[12px] text-light-on-surface-variant">
                    Accès depuis Bamako
                  </p>
                  <p className="font-body text-[14px] font-medium text-light-on-surface">
                    {destination.distanceFromBamako}
                  </p>
                </div>
                <div>
                  <p className="font-label text-[12px] text-light-on-surface-variant">
                    Saison recommandée
                  </p>
                  <p className="font-body text-[14px] font-medium text-light-on-surface">
                    {destination.bestPeriod}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-[17px] font-semibold text-light-on-surface">
                  À ne pas manquer
                </h3>
                <ul className="flex flex-col gap-1.5">
                  {destination.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 font-body text-[14px] text-light-on-surface-variant"
                    >
                      <Check
                        className="w-4 h-4 text-light-primary mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFilterByRegion(destination.regionKey);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-[15px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span>Découvrir les circuits associés</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Editorial Article Reader Modal                                             */
/* -------------------------------------------------------------------------- */

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onOpenCircuitById: (circuitId: string) => void;
}

export function ArticleModal({
  article,
  onClose,
  onOpenCircuitById,
}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-light-on-surface/60"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm shadow-2xl"
          >
            <div className="relative">
              <MaliImage
                src={article.image}
                alt={article.imageAlt}
                fallbackLabel={article.title}
                className="w-full h-56 md:h-64 object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer l'article"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 md:p-8 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-light-on-surface-variant">
                  <span className="font-label font-medium text-light-secondary uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
                <h2
                  id="article-modal-title"
                  className="font-headline text-[26px] leading-[34px] font-semibold text-light-on-surface"
                >
                  {article.title}
                </h2>
                <p className="font-body text-[14px] text-light-on-surface-variant">
                  Par {article.author}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {article.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="font-body text-[16px] leading-[26px] text-light-on-surface text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-4 flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold text-light-primary uppercase tracking-wider">
                  Conseil du guide
                </span>
                <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
                  {article.practicalTip}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCircuitById(article.relatedCircuitId);
                  }}
                  className="inline-flex items-center gap-2 font-label text-[15px] font-semibold text-light-primary hover:text-light-primary-container cursor-pointer"
                >
                  <span>Voir le circuit associé</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-light-outline-variant px-4 py-2 font-label text-[14px] font-medium text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------- */
/* Gallery Lightbox                                                           */
/* -------------------------------------------------------------------------- */

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length, onChangeIndex, onClose]);

  const currentPhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {currentPhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galerie photo du Mali"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-light-on-surface/90"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-4xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between text-light-on-primary">
              <span className="font-label text-[13px] font-medium tabular-nums">
                {activeIndex + 1} / {photos.length} · {currentPhoto.location}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la galerie"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/15 text-light-on-primary hover:bg-light-surface-container-lowest/25 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-light-on-surface rounded-sm overflow-hidden">
              <MaliImage
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                fallbackLabel={currentPhoto.title}
                className="w-full max-h-[68vh] object-contain mx-auto"
              />

              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Photo précédente"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface hover:bg-light-surface-container-lowest shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                aria-label="Photo suivante"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface hover:bg-light-surface-container-lowest shadow-md cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1 text-light-on-primary">
              <h3 className="font-headline text-[20px] font-semibold">
                {currentPhoto.title}
              </h3>
              <p className="font-body text-[14px] text-light-on-primary/85">
                {currentPhoto.caption}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
