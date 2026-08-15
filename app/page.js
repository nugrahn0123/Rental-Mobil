'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { BadgeCheck, CalendarDays, CarFront, ChevronLeft, ChevronRight, MapPin, PhoneCall, ShieldCheck, Sparkles, Star, Users } from 'lucide-react'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import { advantages, fleet, faqs, heroStats, homeLinks, services, testimonials } from '../components/siteData'

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
}

const cardReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
}

const listReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
}

const heroFleet = fleet.map((vehicle, index) => ({
  ...vehicle,
  badge: index === 0 ? 'Best Seller' : index === 1 ? 'Executive Comfort' : index === 2 ? 'Premium SUV' : index === 3 ? 'City Car' : index === 4 ? 'Adventure Ready' : 'Group Travel'
}))

export default function HomePage() {
  const [activeFleetIndex, setActiveFleetIndex] = useState(2)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveFleetIndex((currentIndex) => (currentIndex + 1) % heroFleet.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  const activeFleet = heroFleet[activeFleetIndex]

  function goToNextFleet() {
    setActiveFleetIndex((currentIndex) => (currentIndex + 1) % heroFleet.length)
  }

  function goToPreviousFleet() {
    setActiveFleetIndex((currentIndex) => (currentIndex - 1 + heroFleet.length) % heroFleet.length)
  }

  return (
    <>
      <SiteHeader links={homeLinks} ctaLabel="Booking Sekarang" ctaHref="/purchase" />

      <motion.section
        className="hero"
        id="home"
        initial="hidden"
        animate="visible"
        variants={sectionReveal}
        transition={{ duration: 0.45 }}
      >
        <div className="hero-grid">
          <motion.div className="hero-copy" variants={cardReveal} transition={{ delay: 0.06 }}>
            <p className="eyebrow">Company Profile · PrimeDrive Rental Mobil</p>
            <h1>Solusi Transportasi Korporat & Pribadi yang Profesional</h1>
            <p>
              Layanan sewa mobil terpercaya untuk kebutuhan pribadi dan perusahaan, dengan armada terawat, driver berpengalaman, dan proses booking yang cepat.
            </p>

            <div className="hero-cta">
              <Link href="/purchase" className="btn">
                Booking Sekarang
              </Link>
              <Link href="#tentang" className="btn btn-secondary">
                Lihat Profil Kami
              </Link>
            </div>

            <div className="hero-badges">
              <span>24/7 Support</span>
              <span>Armada Premium</span>
              <span>Booking Cepat</span>
            </div>

            <div className="hero-copy-bottom">
              <div className="hero-copy-highlight">
                <strong>Armada siap pakai</strong>
                <p>Unit bersih, terawat, dan bisa dipilih sesuai kebutuhan perjalanan.</p>
              </div>

              <div className="hero-copy-mini-grid">
                <div>
                  <span>150+</span>
                  <small>Unit Armada</small>
                </div>
                <div>
                  <span>8 Tahun</span>
                  <small>Pengalaman</small>
                </div>
                <div>
                  <span>1 Klik</span>
                  <small>Booking WhatsApp</small>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className="hero-panel" variants={cardReveal} transition={{ delay: 0.18 }}>
            <div className="hero-panel-media">
              <motion.div
                key={activeFleet.image}
                className="hero-panel-image-wrap"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.45 }}
              >
                <Image src={activeFleet.image} alt={activeFleet.alt} width={960} height={720} priority className="hero-panel-image" />
              </motion.div>
              <div className="hero-panel-overlay">
                <span className="hero-panel-tag">{activeFleet.badge}</span>
                <strong>{activeFleet.name}</strong>
                <p>{activeFleet.description}</p>
              </div>

              <button type="button" className="hero-nav hero-nav-prev" aria-label="Previous car" onClick={goToPreviousFleet}>
                <ChevronLeft size={18} />
              </button>
              <button type="button" className="hero-nav hero-nav-next" aria-label="Next car" onClick={goToNextFleet}>
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="hero-panel-meta">
              <div className="hero-panel-specs">
                <span>{activeFleet.specs}</span>
                <strong>{activeFleet.price}</strong>
                <p>{activeFleet.description}</p>
              </div>

              <div className="hero-panel-actions">
                <Link href="/purchase" className="btn btn-small">
                  Booking unit ini
                </Link>
                <span>Booking cepat · Respon 24/7</span>
              </div>
            </div>

            <div className="hero-strip">
              {heroStats.map((stat) => (
                <div key={stat.label} className="hero-panel-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="hero-thumb-row" aria-label="Armada carousel thumbnails">
          {heroFleet.map((vehicle, index) => (
            <button
              type="button"
              key={vehicle.name}
              className={`hero-thumb ${index === activeFleetIndex ? 'is-active' : ''}`}
              onClick={() => setActiveFleetIndex(index)}
            >
              <Image src={vehicle.image} alt={vehicle.alt} width={180} height={120} className="hero-thumb-image" />
              <span>{vehicle.name}</span>
            </button>
          ))}
        </div>
      </motion.section>

      <motion.section className="fleet-strip" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <div className="fleet-strip-head">
          <p className="section-kicker">
            <CarFront size={16} /> Armada Pilihan
          </p>
          <h2>Visual armada yang langsung terasa</h2>
        </div>

        <motion.div className="fleet-strip-grid" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          {fleet.slice(0, 3).map((vehicle) => (
            <motion.article key={vehicle.name} className="fleet-strip-card" variants={cardReveal} whileHover={{ y: -6 }}>
              <Image src={vehicle.image} alt={vehicle.alt} width={640} height={420} className="fleet-strip-image" />
              <div className="fleet-strip-copy">
                <strong>{vehicle.name}</strong>
                <span>{vehicle.price}</span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="tentang" id="tentang" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={sectionReveal}>
        <p className="section-kicker">
          <Sparkles size={16} /> Tentang PrimeDrive
        </p>
        <h2>Tentang PrimeDrive</h2>
        <p className="section-desc">
          PrimeDrive adalah perusahaan rental mobil yang berfokus pada kualitas layanan, keamanan perjalanan, dan kenyamanan pelanggan. Kami melayani kebutuhan transportasi personal, keluarga, wisata, hingga operasional perusahaan dengan standar pelayanan premium.
        </p>

        <motion.div className="about-grid" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.article variants={cardReveal} whileHover={{ y: -6 }}>
            <h3>Visi</h3>
            <p>Menjadi mitra transportasi terpercaya nomor satu di Indonesia Timur dengan layanan yang aman, cepat, dan konsisten.</p>
          </motion.article>
          <motion.article variants={cardReveal} whileHover={{ y: -6 }}>
            <h3>Misi</h3>
            <p>Menyediakan armada berkualitas, meningkatkan kompetensi SDM, serta menghadirkan pengalaman sewa mobil yang transparan dan mudah.</p>
          </motion.article>
          <motion.article variants={cardReveal} whileHover={{ y: -6 }}>
            <h3>Nilai Perusahaan</h3>
            <p>Integritas, profesionalisme, keselamatan, dan kepuasan pelanggan menjadi fondasi utama dalam setiap layanan kami.</p>
          </motion.article>
        </motion.div>
      </motion.section>

      <motion.section className="layanan" id="layanan" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <BadgeCheck size={16} /> Layanan Utama
        </p>
        <h2>Layanan Utama</h2>
        <p className="section-desc">Layanan fleksibel untuk kebutuhan individu, bisnis, dan perjalanan dinas.</p>

        <motion.div className="layanan-grid" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          {services.map((service) => (
            <motion.article key={service.title} className="layanan-item" variants={cardReveal} whileHover={{ y: -6 }}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="mobil" id="mobil" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={sectionReveal}>
        <p className="section-kicker">
          <CarFront size={16} /> Armada Kami
        </p>
        <h2>Armada Kami</h2>
        <p className="section-desc">Semua mobil menggunakan standar foto yang konsisten, kondisi unit real-time, dan inspeksi rutin sebelum keberangkatan.</p>

        <motion.div className="mobil-container" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          {fleet.map((vehicle) => (
            <motion.div key={vehicle.name} className="card fleet-card" variants={cardReveal} whileHover={{ y: -6 }}>
              <Image src={vehicle.image} alt={vehicle.alt} width={640} height={420} priority={vehicle.name === 'Toyota Avanza'} />
              <h3>{vehicle.name}</h3>
              <p>{vehicle.specs}</p>
              <small>{vehicle.description}</small>
              <span>{vehicle.price}</span>
              <Link href="/purchase" className="btn-card">
                Pesan
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="harga" id="keunggulan" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <ShieldCheck size={16} /> Keunggulan
        </p>
        <h2>Kenapa Pilih Kami?</h2>
        <p className="section-desc">Kami hadir sebagai partner transportasi, bukan sekadar penyedia kendaraan.</p>

        <motion.div className="fitur" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          {advantages.map((item) => (
            <motion.div key={item} variants={cardReveal} whileHover={{ y: -6 }}>
              <Star size={18} />
              <span>{item}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="testimoni" id="testimoni" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <Users size={16} /> Testimoni
        </p>
        <h2>Apa Kata Klien Kami</h2>
        <p className="section-desc">Testimoni pelanggan personal dan perusahaan yang telah menggunakan layanan PrimeDrive.</p>

        <motion.div className="testimoni-grid" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          {testimonials.map((testimonial) => (
            <motion.article key={testimonial.name} className="testimoni-card" variants={cardReveal} whileHover={{ y: -5 }}>
              <p>{testimonial.quote}</p>
              <h3>{testimonial.name}</h3>
              <span>{testimonial.role}</span>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="faq" id="faq" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <CalendarDays size={16} /> FAQ
        </p>
        <h2>Pertanyaan yang Sering Diajukan</h2>
        <p className="section-desc">Berikut informasi umum terkait proses sewa mobil di PrimeDrive.</p>

        <motion.div className="faq-list" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="kontak" id="kontak" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <PhoneCall size={16} /> Kontak
        </p>
        <h2>Hubungi Kami</h2>
        <p className="section-desc">Konsultasikan kebutuhan transportasi bisnis atau personal Anda bersama tim PrimeDrive.</p>

        <motion.div className="contact-list" variants={listReveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <p>
            <strong>Alamat:</strong> Jl. Pengayoman No. 88, Makassar
          </p>
          <p>
            <strong>Jam Operasional:</strong> Senin - Minggu, 06.00 - 23.00 WITA
          </p>
          <p>
            <strong>Email:</strong> info@primedrive.id
          </p>
        </motion.div>

        <div className="contact-grid">
          <div className="map-card">
            <MapPin size={18} />
            <iframe
              title="Lokasi PrimeDrive"
              src="https://maps.google.com/maps?q=makassar&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>

          <motion.div className="contact-card" variants={cardReveal} whileHover={{ y: -3 }}>
            <p className="contact-card-label">Respon cepat</p>
            <h3>Hubungi via WhatsApp</h3>
            <p>Kirim kebutuhan sewa Anda, lalu tim kami bantu cek unit, jadwal, dan harga.</p>
            <motion.a href="https://wa.me/6281234567890" className="btn contact-btn" whileHover={{ y: -2 }}>
              Chat Sekarang
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      <SiteFooter text="© 2026 PrimeDrive Rental Mobil · Company Profile · All Rights Reserved" />
    </>
  )
}