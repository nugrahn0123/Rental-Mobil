'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { BadgeCheck, CalendarDays, CarFront, MapPin, PhoneCall, ShieldCheck, Sparkles, Star, Users } from 'lucide-react'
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

export default function HomePage() {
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
        <div className="hero-content">
          <motion.p className="eyebrow" variants={cardReveal} transition={{ delay: 0.05 }}>
            Company Profile · PrimeDrive Rental Mobil
          </motion.p>
          <motion.h1 variants={cardReveal} transition={{ delay: 0.12 }}>
            Solusi Transportasi Korporat & Pribadi yang Profesional
          </motion.h1>
          <motion.p variants={cardReveal} transition={{ delay: 0.18 }}>
            Layanan sewa mobil terpercaya untuk kebutuhan pribadi dan perusahaan, dengan armada terawat dan respons cepat 24/7.
          </motion.p>

          <motion.div className="hero-cta" variants={cardReveal} transition={{ delay: 0.24 }}>
            <Link href="/purchase" className="btn">
              Booking Sekarang
            </Link>
            <Link href="#tentang" className="btn btn-secondary">
              Lihat Profil Kami
            </Link>
          </motion.div>

          <motion.div className="hero-stats" variants={cardReveal} transition={{ delay: 0.3 }}>
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="tentang" id="tentang" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={sectionReveal}>
        <p className="section-kicker">
          <Sparkles size={16} /> Tentang PrimeDrive
        </p>
        <h2>Tentang PrimeDrive</h2>
        <p className="section-desc">
          PrimeDrive adalah perusahaan rental mobil yang berfokus pada kualitas layanan, keamanan perjalanan, dan kenyamanan pelanggan. Kami melayani kebutuhan transportasi personal, keluarga, wisata, hingga operasional perusahaan dengan standar pelayanan premium.
        </p>

        <div className="about-grid">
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
        </div>
      </motion.section>

      <motion.section className="layanan" id="layanan" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <BadgeCheck size={16} /> Layanan Utama
        </p>
        <h2>Layanan Utama</h2>
        <p className="section-desc">Layanan fleksibel untuk kebutuhan individu, bisnis, dan perjalanan dinas.</p>

        <div className="layanan-grid">
          {services.map((service) => (
            <motion.article key={service.title} className="layanan-item" variants={cardReveal} whileHover={{ y: -6 }}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section className="mobil" id="mobil" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={sectionReveal}>
        <p className="section-kicker">
          <CarFront size={16} /> Armada Kami
        </p>
        <h2>Armada Kami</h2>
        <p className="section-desc">Semua mobil menggunakan standar foto yang konsisten, kondisi unit real-time, dan inspeksi rutin sebelum keberangkatan.</p>

        <div className="mobil-container">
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
        </div>
      </motion.section>

      <motion.section className="harga" id="keunggulan" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <ShieldCheck size={16} /> Keunggulan
        </p>
        <h2>Kenapa Pilih Kami?</h2>
        <p className="section-desc">Kami hadir sebagai partner transportasi, bukan sekadar penyedia kendaraan.</p>

        <div className="fitur">
          {advantages.map((item) => (
            <motion.div key={item} variants={cardReveal} whileHover={{ y: -6 }}>
              <Star size={18} />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section className="testimoni" id="testimoni" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <Users size={16} /> Testimoni
        </p>
        <h2>Apa Kata Klien Kami</h2>
        <p className="section-desc">Testimoni pelanggan personal dan perusahaan yang telah menggunakan layanan PrimeDrive.</p>

        <div className="testimoni-grid">
          {testimonials.map((testimonial) => (
            <motion.article key={testimonial.name} className="testimoni-card" variants={cardReveal} whileHover={{ y: -5 }}>
              <p>{testimonial.quote}</p>
              <h3>{testimonial.name}</h3>
              <span>{testimonial.role}</span>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section className="faq" id="faq" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <CalendarDays size={16} /> FAQ
        </p>
        <h2>Pertanyaan yang Sering Diajukan</h2>
        <p className="section-desc">Berikut informasi umum terkait proses sewa mobil di PrimeDrive.</p>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </motion.section>

      <motion.section className="kontak" id="kontak" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={sectionReveal}>
        <p className="section-kicker">
          <PhoneCall size={16} /> Kontak
        </p>
        <h2>Hubungi Kami</h2>
        <p className="section-desc">Konsultasikan kebutuhan transportasi bisnis atau personal Anda bersama tim PrimeDrive.</p>

        <div className="contact-list">
          <p>
            <strong>Alamat:</strong> Jl. Pengayoman No. 88, Makassar
          </p>
          <p>
            <strong>Jam Operasional:</strong> Senin - Minggu, 06.00 - 23.00 WITA
          </p>
          <p>
            <strong>Email:</strong> info@primedrive.id
          </p>
        </div>

        <div className="contact-grid">
          <div className="map-card">
            <MapPin size={18} />
            <iframe
              title="Lokasi PrimeDrive"
              src="https://maps.google.com/maps?q=makassar&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>

          <motion.a href="https://wa.me/6281234567890" className="btn contact-btn" whileHover={{ y: -2 }}>
            Hubungi via WhatsApp
          </motion.a>
        </div>
      </motion.section>

      <SiteFooter text="© 2026 PrimeDrive Rental Mobil · Company Profile · All Rights Reserved" />
    </>
  )
}