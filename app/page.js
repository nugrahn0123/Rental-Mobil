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

const listReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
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
          </motion.div>

          <motion.div className="hero-panel" variants={cardReveal} transition={{ delay: 0.18 }}>
            <div className="hero-panel-top">
              <p>PrimeDrive Fleet Overview</p>
              <strong>Siap jalan kapan saja</strong>
            </div>

            <div className="hero-panel-cards">
              {heroStats.map((stat) => (
                <div key={stat.label} className="hero-panel-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-panel-footnote">
              <span>Area layanan Makassar dan sekitarnya</span>
              <span>Respon cepat untuk pribadi dan corporate</span>
            </div>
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

          <motion.a href="https://wa.me/6281234567890" className="btn contact-btn" whileHover={{ y: -2 }}>
            Hubungi via WhatsApp
          </motion.a>
        </div>
      </motion.section>

      <SiteFooter text="© 2026 PrimeDrive Rental Mobil · Company Profile · All Rights Reserved" />
    </>
  )
}