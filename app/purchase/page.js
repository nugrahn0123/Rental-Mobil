'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, ChevronLeft, ClipboardList, Headphones, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import SiteFooter from '../../components/SiteFooter'
import SiteHeader from '../../components/SiteHeader'
import { bookingDurations, bookingServices, fleet, purchaseLinks, whatsappNumber } from '../../components/siteData'

const formReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
}

const listReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12
    }
  }
}

export default function PurchasePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const selectedServices = formData.getAll('layanan')

    const message = [
      'Halo PrimeDrive Rental',
      '',
      `Nama: ${formData.get('nama') || '-'}`,
      `No HP: ${formData.get('hp') || '-'}`,
      `Instansi: ${formData.get('instansi') || '-'}`,
      `Mobil: ${formData.get('mobil') || '-'}`,
      `Tanggal: ${formData.get('tanggal') || '-'}`,
      `Lokasi Jemput: ${formData.get('pickup') || '-'}`,
      `Durasi: ${formData.get('durasi') || '-'}`,
      `Jenis Layanan: ${selectedServices.length ? selectedServices.join(', ') : '-'}`,
      `Catatan: ${formData.get('catatan') || '-'}`
    ].join('\n')

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setIsSubmitting(false)
    event.currentTarget.reset()
  }

  return (
    <>
      <SiteHeader links={purchaseLinks} ctaLabel="Kembali ke Beranda" ctaHref="/" />
      <motion.div className="floating-accent one" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.12 }} />
      <motion.div className="floating-accent two" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} />

      <motion.section className="form-section" initial="hidden" animate="visible" variants={formReveal}>
        <p className="eyebrow form-eyebrow">Booking Center · PrimeDrive</p>
        <h2>Form Booking Mobil</h2>
        <Link href="/" className="back-home">
          <ChevronLeft size={16} /> Kembali ke Beranda
        </Link>

        <p className="section-desc">
          Isi data dengan lengkap agar tim kami dapat menghubungi Anda lebih cepat untuk konfirmasi unit, jadwal, dan penawaran terbaik.
        </p>

        <div className="form-panel">
          <motion.div className="booking-info" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <div className="booking-info-row">
              <ClipboardList size={18} />
              <p>Layanan: Lepas kunci, dengan driver, corporate contract, drop-off bandara.</p>
            </div>
            <div className="booking-info-row">
              <MapPin size={18} />
              <p>Area: Makassar dan sekitarnya.</p>
            </div>
          </motion.div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <input type="text" name="nama" placeholder="Nama Lengkap" required />
            <input type="tel" name="hp" placeholder="Nomor WhatsApp" required />
            <input type="text" name="instansi" placeholder="Nama Perusahaan / Instansi (opsional)" />

            <select name="mobil" required defaultValue="">
              <option value="">Pilih Mobil</option>
              {fleet.map((vehicle) => (
                <option key={vehicle.name} value={vehicle.name}>
                  {vehicle.name}
                </option>
              ))}
            </select>

            <input type="date" name="tanggal" required />
            <input type="text" name="pickup" placeholder="Lokasi Jemput" required />

            <select name="durasi" required defaultValue="">
              <option value="">Durasi Sewa</option>
              {bookingDurations.map((duration) => (
                <option key={duration} value={duration}>
                  {duration}
                </option>
              ))}
            </select>

            <fieldset className="layanan-checklist">
              <legend>Pilih Layanan (opsional)</legend>
              {bookingServices.map((service) => (
                <label key={service}>
                  <input type="checkbox" name="layanan" value={service} /> {service}
                </label>
              ))}
            </fieldset>

            <textarea name="catatan" placeholder="Catatan tambahan (opsional)" />

            <button type="submit" className="btn" disabled={isSubmitting}>
              <MessageCircle size={16} /> {isSubmitting ? 'Mengirim...' : 'Kirim & WhatsApp'}
            </button>
          </form>
        </div>

        <div className="booking-features">
          <div>
            <ShieldCheck size={18} />
            <span>Data booking langsung diproses oleh tim customer service.</span>
          </div>
          <div>
            <Headphones size={18} />
            <span>Support aktif setiap hari untuk konfirmasi dan reschedule.</span>
          </div>
          <div>
            <CalendarDays size={18} />
            <span>Booking fleksibel untuk harian, mingguan, dan bulanan.</span>
          </div>
        </div>
      </motion.section>

      <SiteFooter text="© 2026 PrimeDrive Rental Mobil · Booking Center" />
    </>
  )
}