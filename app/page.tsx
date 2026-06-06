'use client';

import React from 'react';
import { Home, ShieldCheck, Play, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function PremiumKosanLanding() {
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 * index, duration: 0.5, ease: "easeOut" },
    }),
  };

  const fadeInStaggerVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };

  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [footerBannerRef, footerBannerInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [servicesRef, servicesInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [roomsRef, roomsInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [aboutRef, aboutInView] = useInView({ triggerOnce: true, threshold: 0.4 });

  return (
    <div className="bg-[#fcfbf9] min-h-screen font-sans text-stone-800 antialiased selection:bg-amber-200">
      
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center bg-transparent">
        <div className="flex items-center gap-2 font-bold text-lg text-stone-900 tracking-wider uppercase">
          <Home size={20} className="text-amber-800" />
          <span>KOS 25</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
          {['Fasilitas', 'Tipe Kamar', 'Tentang Kami'].map((item) => (
            <motion.a 
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              whileHover={{ y: -2, color: "#78350f" }}
              className="hover:text-amber-800 transition-colors duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-800 transition-all group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-bold tracking-widest text-stone-400 hidden sm:inline">IDN | ENG</span>
          <Link 
            href="/login" 
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-stone-900 hover:bg-amber-800 text-white px-5 py-2.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <ShieldCheck size={14} />
            Portal Admin
          </Link>
        </div>
      </nav>

      <main ref={heroRef} className="max-w-7xl mx-auto px-6 pt-8 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <motion.div
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={sectionVariants}
          className="lg:col-span-5 space-y-8"
        >
          <div className="space-y-4">
            <motion.p variants={itemVariants} className="text-xs uppercase tracking-widest font-bold text-amber-800">Hunian Premium</motion.p>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-serif text-stone-900 leading-[1.15] tracking-tight">
              THE <br />
              <span className="italic font-normal text-amber-800">PERFECT</span> <br />
              HOME<span className="text-2xl font-sans align-top">®</span>
            </motion.h1>
          </div>

          <motion.p variants={itemVariants} className="text-stone-600 text-sm md:text-base max-w-sm leading-relaxed">
            Kami merancang ruang tinggal modern yang menggabungkan kenyamanan maksimal dengan estetika arsitektur kontemporer.
          </motion.p>

          <motion.div variants={itemVariants}>
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              className="inline-flex bg-stone-900 hover:bg-amber-800 text-white font-medium text-sm px-8 py-3.5 rounded-full tracking-wider uppercase transition-all duration-300 shadow-lg shadow-stone-950/10 hover:shadow-xl"
            >
              Mulai Sewa
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={sectionVariants}
          className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 relative"
        >

          <motion.div 
            variants={itemVariants}
            animate={heroInView ? "visible" : "hidden"}
            className="md:col-span-12 bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-stone-200/60 shadow-2xl max-w-md ml-auto relative z-10 -mb-12 md:mr-12"
          >
            <div className="flex gap-2 mb-4">
              <span className="bg-stone-100 text-stone-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Interior</span>
              <span className="bg-stone-100 text-stone-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Desain</span>
              <span className="bg-amber-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Premium</span>
            </div>
            <h3 className="text-lg font-serif font-medium text-stone-950">Desain ergonomis & efisiensi ruang tingkat tinggi.</h3>
            <p className="text-stone-500 text-xs mt-1">Dari cetak biru hingga kenyamanan nyata.</p>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-12 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl relative h-[400px] bg-stone-200">
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent z-10" />
            
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Kos Premium Exterior"
              fill
              className="object-cover"
            />

            <div className="absolute bottom-6 right-6 z-20 bg-white/90 backdrop-blur-sm p-3 rounded-2xl flex items-center gap-3 border border-stone-200/50 shadow-lg">
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "#b45309" }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-amber-800 text-white rounded-full flex items-center justify-center shadow-md transition-colors duration-300"
              >
                <Play size={14} fill="currentColor" className="ml-0.5" />
              </motion.button>
              <div className="pr-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">Lihat Kamar</p>
                <p className="text-xs font-bold text-stone-900">Video Roomtour</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <motion.section
        ref={footerBannerRef}
        initial="hidden"
        animate={footerBannerInView ? "visible" : "hidden"}
        variants={sectionVariants}
        className="bg-stone-900 text-stone-100 py-12 rounded-t-[3rem]"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          <motion.div variants={itemVariants} className="flex gap-4 items-center">
            <div className="w-16 h-16 bg-stone-800 rounded-2xl shrink-0 overflow-hidden border border-stone-700 flex items-center justify-center p-2">
              <div className="w-full h-full bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg opacity-80" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-medium">Bahan & Furnitur Terbaik</h4>
              <p className="text-stone-400 text-xs mt-0.5">Bekerja sama dengan produsen furnitur lokal bersertifikat.</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="text-center border-y md:border-y-0 md:border-x border-stone-800 py-4 md:py-0">
            <div className="flex justify-center items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-stone-600 border border-stone-900" />
                <div className="w-6 h-6 rounded-full bg-amber-800 border border-stone-900" />
              </div>
              <span className="text-2xl font-serif font-bold text-white tracking-tight">25 Room+</span>
            </div>
            <p className="text-stone-400 text-xs mt-1">Kapasitas Kamar & Manajemen Terintegrasi</p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-2">
            <p className="text-sm font-light leading-snug text-stone-300">
              KAMI MENGGABUNGKAN <span className="text-white font-medium">ALAM, ESTETIKA</span> & KENYAMANAN SEBUAH RUMAH.
          </p>
            <a href="#rooms" className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-amber-500 hover:text-white transition-colors duration-300">
              Pelajari Lebih Lanjut <ArrowUpRight size={14} />
            </a>
        </motion.div>
        </div>
      </motion.section>

      <motion.section
        id="fasilitas"
        ref={servicesRef}
        initial="hidden"
        animate={servicesInView ? "visible" : "hidden"}
        variants={sectionVariants}
        className="max-w-7xl mx-auto px-6 py-24"
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-serif text-stone-900 mb-8">Fasilitas Kami</motion.h2>
        <motion.div
          variants={fadeInStaggerVariants}
          initial="initial"
          animate={servicesInView ? "animate" : "initial"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {[
            { title: "Wi-Fi Cepat", description: "Akses internet berkecepatan tinggi untuk semua kebutuhan Anda." },
            { title: "Keamanan 24 Jam", description: "Sistem keamanan dan CCTV untuk ketenangan Anda." },
            { title: "Dapur Bersama Modern", description: "Dilengkapi peralatan memasak lengkap." },
            { title: "Area Santai Komunal", description: "Tempat nyaman untuk bersosialisasi atau bersantai." },
            { title: "Layanan Kebersihan", description: "Kamar dan area umum dibersihkan secara berkala." },
            { title: "Parkir Luas", description: "Area parkir yang aman untuk kendaraan Anda." }
          ].map((facility, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -10, scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 cursor-pointer"
            >
              <CheckCircle2 size={32} className="text-amber-800 mb-4" />
              <h3 className="font-semibold text-lg text-stone-900 mb-2">{facility.title}</h3>
              <p className="text-stone-600 text-sm">{facility.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section
        id="tipe-kamar"
        ref={roomsRef}
        initial="hidden"
        animate={roomsInView ? "visible" : "hidden"}
        variants={sectionVariants}
        className="max-w-7xl mx-auto px-6 py-24 bg-stone-50 rounded-[3rem]"
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-serif text-stone-900 mb-8 text-center">Pilihan Tipe Kamar</motion.h2>
        <motion.p variants={itemVariants} className="text-center text-stone-600 mb-16 max-w-2xl mx-auto">Kami menyediakan berbagai tipe kamar yang dirancang untuk memenuhi kebutuhan dan preferensi Anda, dari minimalis hingga mewah.</motion.p>
        <motion.div
          variants={fadeInStaggerVariants}
          initial="initial"
          animate={roomsInView ? "animate" : "initial"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >

          <motion.div
            variants={cardVariants}
            custom={0}
            whileHover={{ y: -10, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-stone-200 cursor-pointer"
          >
            <Image
              src="https://images.unsplash.com/photo-1522770179533-24471fcdba45?auto=format&fit=crop&w=600&q=80"
              alt="Kamar Tipe Standard"
              width={600}
              height={320}
              className="object-cover h-48 w-full"
            />
            <div className="p-6">
              <h3 className="font-serif text-2xl text-stone-900 mb-2">Kamar Standard</h3>
              <p className="text-stone-600 text-sm mb-4">Kenyamanan dasar dengan sentuhan modern. Ideal untuk mahasiswa atau pekerja.</p>
              <ul className="text-stone-700 text-sm space-y-2 mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Kasur Single</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Meja Belajar</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Lemari Pakaian</li>
              </ul>
              <div className="text-right">
                <span className="text-stone-900 font-bold text-xl">Rp 1.5jt</span>
                <span className="text-stone-500 text-xs">/bulan</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            custom={1}
            whileHover={{ y: -10, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-stone-200 cursor-pointer"
          >
            <Image
              src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"
              alt="Kamar Tipe Deluxe"
              width={600}
              height={320}
              className="object-cover h-48 w-full"
            />
            <div className="p-6">
              <h3 className="font-serif text-2xl text-stone-900 mb-2">Kamar Deluxe</h3>
              <p className="text-stone-600 text-sm mb-4">Ruang lebih luas dengan fasilitas tambahan untuk kenyamanan ekstra.</p>
              <ul className="text-stone-700 text-sm space-y-2 mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Kasur Queen</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Kamar Mandi Dalam</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> AC</li>
              </ul>
              <div className="text-right">
                <span className="text-stone-900 font-bold text-xl">Rp 2.5jt</span>
                <span className="text-stone-500 text-xs">/bulan</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={cardVariants}
            custom={2}
            whileHover={{ y: -10, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-stone-200 cursor-pointer"
          >
            <Image
              src="https://images.unsplash.com/photo-1616594868565-178d1e724a0c?auto=format&fit=crop&w=800&q=80"
              alt="Kamar Tipe Premium"
              width={800}
              height={320}
              className="object-cover h-48 w-full"
            />
            <div className="p-6">
              <h3 className="font-serif text-2xl text-stone-900 mb-2">Kamar Premium</h3>
              <p className="text-stone-600 text-sm mb-4">Pilihan termewah dengan semua fasilitas dan ruang yang lapang.</p>
              <ul className="text-stone-700 text-sm space-y-2 mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Kasur King Size</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Smart TV</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Balkon Pribadi</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-amber-700" /> Pantry Pribadi</li>
              </ul>
              <div className="text-right">
                <span className="text-stone-900 font-bold text-xl">Rp 4jt</span>
                <span className="text-stone-500 text-xs">/bulan</span>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </motion.section>

      <motion.section
        id="tentang-kami"
        ref={aboutRef}
        initial="hidden"
        animate={aboutInView ? "visible" : "hidden"}
        variants={sectionVariants}
        className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        <motion.div variants={itemVariants} className="space-y-6">
          <h2 className="text-4xl font-serif text-stone-900">Tentang KOS 25</h2>
          <p className="text-stone-600 leading-relaxed">
            KOS 25 didirikan dengan visi untuk menyediakan hunian premium yang tidak hanya nyaman, tetapi juga mendukung gaya hidup modern. Kami percaya bahwa tempat tinggal yang baik adalah fondasi untuk produktivitas dan kesejahteraan.
          </p>
          <p className="text-stone-600 leading-relaxed">
            Setiap detail di KOS 25 dirancang dengan cermat, mulai dari pemilihan lokasi yang strategis, desain interior yang estetis dan fungsional, hingga fasilitas lengkap yang siap memenuhi kebutuhan penghuni. Kami berkomitmen untuk menciptakan lingkungan yang aman, bersih, dan mendukung komunitas.
          </p>
          <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(180,83,9,.2)" }}
              transition={{ duration: 0.2 }}
              href="https://wa.me/628123456789"
              target="_blank"
              className="inline-flex bg-amber-800 hover:bg-stone-900 text-white font-medium text-sm px-8 py-3.5 rounded-full tracking-wider uppercase transition-all shadow-lg shadow-amber-950/10"
            >
              Hubungi Kami
            </motion.a>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Image
            src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80"
            alt="Interior Kosan KOS 25"
            width={800}
            height={600}
            className="rounded-[2.5rem] shadow-2xl border-4 border-white object-cover"
          />
        </motion.div>
      </motion.section>

    </div>
  );
}