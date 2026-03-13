import { useState, useEffect } from "react";
import {
  ChevronRight,
  Truck,
  Droplet,
  ClipboardCheck,
  Trash2,
  Mail,
  Sparkles,
  TrendingUp,
  Award,
  CheckCircle2,
  Recycle,
  X,
} from "lucide-react";

import hero from "../assets/img/truck01.jpg";
import about from "../assets/img/truck02.jpg";
import headerImg from "../assets/img/header.png";
import g1 from "../assets/img/about.jpg";
import g2 from "../assets/img/clean.jpg";
import g3 from "../assets/img/muat.jpg";
import g4 from "../assets/img/muat2.jpg";
import g5 from "../assets/img/muat3.jpg";
import g6 from "../assets/img/label.jpg";

const galleryImages = [g1, g2, g3, g4, g5, g6];

const Home = () => {
  const [activeService, setActiveService] = useState(null);
  const [counters, setCounters] = useState({
    years: 0,
    clients: 0,
    license: 0,
  });
  const [hasCounterStarted, setHasCounterStarted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Counter animation
  useEffect(() => {
    if (!hasCounterStarted) return;

    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    const targets = { years: 15, clients: 500, license: 100 };
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounters({
        years: Math.floor(targets.years * progress),
        clients: Math.floor(targets.clients * progress),
        license: Math.floor(targets.license * progress),
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, increment);

    return () => clearInterval(timer);
  }, [hasCounterStarted]);

  // Intersection Observer for counter
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id === "stats") {
            setHasCounterStarted(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsElement = document.getElementById("stats");
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section with Enhanced Animations */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Header Image (replaces background video) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={headerImg}
            alt="PT. Triata Mulia - Environmental services header"
            className="w-full h-full object-cover absolute inset-0"
            style={{ filter: "brightness(0.5)", transform: "scale(1.05)" }}
            loading="lazy"
            decoding="async"
            fetchpriority="low"
            srcSet={`${headerImg} 1x, ${headerImg} 2x`}
            sizes="(max-width: 640px) 100vw, 100vw"
          />
        </div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20 animate-grid-float"></div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-emerald-400/30 rounded-full animate-float-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 10}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-block mb-6 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full animate-fade-in-down">
            <span className="text-emerald-100 text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Solusi Lingkungan Terpercaya
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            Environmental & Waste
            <span className="block bg-linear-to-r from-emerald-200 to-teal-200 bg-clip-text text-transparent animate-gradient">
              Management Service
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-emerald-50 mb-10 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
            Partner Anda untuk pengelolaan limbah B3 dan Non-B3 yang aman,
            profesional, dan berkelanjutan
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
            <button
              onClick={() => scrollToSection("services")}
              className="group px-8 py-4 bg-white text-emerald-700 rounded-full font-semibold hover:bg-emerald-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
            >
              Jelajahi Layanan
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-emerald-700 transition-all duration-300"
            >
              Hubungi Kami
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-scroll-down"></div>
          </div>
        </div>
      </section>

      {/* About Section with Reveal Animations */}
      <section id="about" className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wide inline-flex items-center gap-2">
              <Award className="w-4 h-4" />
              Tentang Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Sekilas Tentang Kami
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-emerald-600 to-teal-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-in-left">
              <div className="group p-6 bg-emerald-100 rounded-2xl border-l-4 border-emerald-600 hover:shadow-lg transition-all duration-300">
                <p className="text-gray-700 leading-relaxed">
                  PT. Triata Mulia Indonesia didirikan dengan maksud untuk
                  menjadi partner yang saling menguntungkan bagi industri dalam
                  hal permasalahan limbah B3 atau Non-B3. Dengan mengusung
                  konsep{" "}
                  <strong className="text-emerald-700">
                    3R (Recycle-Reuse-Recovery)
                  </strong>
                  , perlakuan pengelolaan limbah B3 akan lebih ramah lingkungan
                  dan dari segi biaya akan lebih ekonomis.
                </p>
              </div>

              <div className="group p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-all duration-300">
                <p className="text-gray-700 leading-relaxed">
                  Dengan dukungan tenaga-tenaga yang profesional dan telah
                  berpengalaman di bidang pengelolaan limbah B3, kami akan
                  memberikan solusi yang tuntas dari awal sampai akhir dengan
                  perijinan yang lengkap untuk permasalahan limbah B3 dan
                  non-B3.
                </p>
              </div>

              {/* Animated Stats Counter */}
              <div id="stats" className="grid grid-cols-3 gap-4 pt-4">
                {[
                  {
                    value: counters.years,
                    suffix: "+",
                    label: "Tahun Pengalaman",
                    icon: TrendingUp,
                  },
                  {
                    value: counters.clients,
                    suffix: "+",
                    label: "Klien Terlayani",
                    icon: CheckCircle2,
                  },
                  {
                    value: counters.license,
                    suffix: "%",
                    label: "Berlisensi",
                    icon: Award,
                  },
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className="group text-center p-4 bg-linear-to-br from-emerald-900 to-emerald-700 rounded-xl text-white hover:shadow-xl transition-all duration-300 "
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="flex justify-center mb-2">
                      <stat.icon className="w-6 h-6 transition-transform" />
                    </div>
                    <div className="text-3xl font-bold">
                      {stat.value}
                      {stat.suffix}
                    </div>
                    <div className="text-sm mt-1 opacity-90">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image with 3D Hover Effect */}
            <div className="relative animate-slide-in-right">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <div
                  className="aspect-square bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${about})` }}
                >
                  <div className="absolute inset-0 bg-linear-to-t from-emerald-900/60 to-transparent"></div>
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-emerald-900/80 to-transparent flex items-end p-8 group-hover:from-emerald-900/90 transition-colors">
                  <div className="text-white transform group-hover:translate-y-0 translate-y-2 transition-transform">
                    <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                      <Recycle className="w-6 h-6" />
                      Konsep 3R
                    </h3>
                    <p className="text-emerald-100">
                      Recycle • Reuse • Recovery
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl animate-pulse animation-delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Interactive Cards */}
      <section
        id="services"
        className="py-24 px-6 bg-linear-to-b from-gray-50 to-emerald-50 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wide">
              Layanan Kami
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Layanan Profesional
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-emerald-600 to-teal-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Truck,
                title: "Pengangkutan Limbah",
                desc: "Jasa pengangkutan limbah B3 dan non-B3 dengan armada yang memenuhi standar keselamatan dan lingkungan.",
                color: "from-emerald-700 to-emerald-800",
              },
              {
                icon: Droplet,
                title: "Pengurasan & Pengemasan",
                desc: "Jasa pengurasan dan pengemasan limbah B3 dan non-B3 dengan prosedur yang aman dan terkontrol.",
                color: "from-emerald-700 to-emerald-800",
              },
              {
                icon: Trash2,
                title: "Pembersihan Lahan",
                desc: "Jasa pembersihan lahan, tempat, atau tangki yang terkontaminasi limbah B3 dengan teknologi modern.",
                color: "from-emerald-700 to-emerald-800",
              },
              {
                icon: ClipboardCheck,
                title: "Konsultasi Pengelolaan",
                desc: "Konsultasi profesional di bidang pengelolaan limbah B3 dan non-B3 untuk solusi terbaik industri Anda.",
                color: "from-emerald-700 to-emerald-800",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
                onMouseEnter={() => setActiveService(idx)}
                onMouseLeave={() => setActiveService(null)}
              >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-emerald-600 to-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                {/* Background Glow */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 bg-linear-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section with Lightbox Effect */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wide">
              Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Dokumentasi Kerja Kami
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-emerald-600 to-teal-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${idx * 50}ms` }}
                onClick={() => setSelectedImage(img)}
              >
                <div
                  className="aspect-video bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${img})` }}
                />

                {/* Overlay with Info */}
                <div className="absolute inset-0 bg-linear-to-t from-emerald-900/90 via-emerald-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-start justify-end p-6">
                  <p className="text-white font-semibold text-lg mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Photo {idx + 1}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal untuk lihat gambar detail */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full bg-white rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-all"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <img
              src={selectedImage}
              alt="Detail view"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}

      {/* CTA Section with Animated Background */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-900 to-emerald-700 text-white shadow-2xl">

          {/* Animated Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-300/5 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-teal-300/5 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 py-20 px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Butuh Layanan Pengangkutan Limbah B3?
            </h2>
            <p className="text-xl text-emerald-100 mb-10">
              Hubungi kami untuk konsultasi gratis dan penawaran terbaik
            </p>

            <a
              href="mailto:info@triata.co.id"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-emerald-700 rounded-full font-semibold hover:bg-emerald-50 transition-all duration-300 shadow-xl hover:scale-105"
            >
              Hubungi Kami Sekarang
            </a>
          </div>
        </div>
      </section>


      <style jsx>{`
        @keyframes grid-float {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-20px, -20px);
          }
        }

        @keyframes float-particle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }

        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scroll-down {
          0% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(20px);
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-grid-float {
          animation: grid-float 20s ease-in-out infinite;
        }

        .animate-float-particle {
          animation: float-particle linear infinite;
        }

        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
          animation-fill-mode: both;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }

        .animate-scroll-down {
          animation: scroll-down 2s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-blob {
          animation: blob 7s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </>
  );
};

export default Home;