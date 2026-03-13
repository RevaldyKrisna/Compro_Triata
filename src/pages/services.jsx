import {
  Truck,
  ClipboardCheck,
  Check,
  RefreshCw,
  Package,
  Tag,
  Shield,
  Info,
  Droplet,
} from "lucide-react";
import truckImage from '../assets/img/truck02.png'
import Reveal from "../components/Reveal";

const Services = () => {
  return (
    <div className="pt-20 bg-gray-50 animate-fade-in-up">
      {/* Page Header */}
      <section className="relative py-24 px-6 bg-cover bg-center overflow-hidden text-white" style={{backgroundImage: `url(${truckImage})`}}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Reveal delay={200} className="inline-block p-4 bg-white/10 backdrop-blur-md rounded-2xl mb-6">
            <Droplet className="w-16 h-16" />
          </Reveal>

          <Reveal delay={200} className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Layanan Pengangkutan Limbah B3
            </h1>
            <p className="text-xl text-emerald-100">
              Solusi profesional dan terpercaya untuk pengangkutan limbah B3 dan Non-B3 dengan perizinan lengkap
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Service Detail Card */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 mb-12">
          {/* Service Header */}
          <div className="flex flex-col md:flex-row items-center gap-6 pb-8 mb-8 border-b-4 border-emerald-50">
            {/* <div className="w-20 h-20 bg-linear-to-br from-emerald-700 to-emerald-500 rounded-2xl flex items-center justify-center text-white shrink-0">
              <Truck className="w-10 h-10" />
            </div> */}
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-700 text-center md:text-left">
              Pengangkutan Limbah B3 & Non-B3
            </h2>
          </div>

          {/* Permits Section */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-emerald-700 mb-6 flex items-center gap-2">
              <ClipboardCheck className="w-7 h-7" />
              Perizinan Resmi
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-6 bg-linear-to-r from-emerald-50 to-gray-50 rounded-xl border-l-4 border-emerald-700 transition-transform">
                <div className="w-10 h-10 bg-linear-to-br from-emerald-700 to-emerald-600 rounded-lg flex items-center justify-center text-white shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Rekomendasi Pengangkutan Limbah B3</strong> dari
                  Kementerian Negara Lingkungan Hidup RI
                </p>
              </div>

              <div className="flex items-start gap-4 p-6 bg-linear-to-r from-emerald-50 to-gray-50 rounded-xl border-l-4 border-emerald-700 transition-transform">
                <div className="w-10 h-10 bg-linear-to-br from-emerald-700 to-emerald-600 rounded-lg flex items-center justify-center text-white shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Izin Pengangkutan Limbah B3</strong> oleh Kementerian
                  Perhubungan RI
                </p>
              </div>

              <div className="flex items-start gap-4 p-6 bg-linear-to-r from-emerald-50 to-gray-50 rounded-xl border-l-4 border-emerald-700 transition-transform">
                <div className="w-10 h-10 bg-linear-to-br from-emerald-700 to-emerald-600 rounded-lg flex items-center justify-center text-white shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Manifest Limbah B3</strong> dengan kode register AAH
                </p>
              </div>
            </div>
          </div>

          {/* Process Section */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-emerald-700 mb-8 flex items-center gap-2">
              <RefreshCw className="w-7 h-7" />
              Prosedur Pengangkutan
            </h3>

            <div className="space-y-8">
              {[
                {
                  num: 1,
                  title: "Pengambilan Sample Limbah",
                  desc: "Sebelum melakukan pengangkutan, kami akan melakukan pengambilan sample limbah B3 dan non-B3 terlebih dahulu. Sample limbah tersebut dilakukan untuk menentukan pihak pengolah/pemanfaat yang akan mengelola dan metode pengolahan/pemanfaatan yang akan digunakan dengan mempertimbangkan dari segi biaya.",
                },
                {
                  num: 2,
                  title: "Supervisi Pengangkutan",
                  desc: "Setiap pengangkutan limbah B3 dan non-B3 oleh PT. Triata Mulia Indonesia akan dilakukan supervisi dari pihak kami untuk memastikan proses berjalan dengan aman dan sesuai prosedur.",
                },
                {
                  num: 3,
                  title: "Dokumentasi Manifest",
                  desc: "Sesuai dengan Kep Bapedal No 02 Tahun 1995, setiap pengangkutan/perpindahan limbah B3 harus dilengkapi dengan dokumen resmi atau Manifest. Manifest ini merupakan sarana pengawasan yang ditetapkan pemerintah untuk mengetahui mata rantai perpindahan dan penyebaran limbah B3.",
                },
                {
                  num: 4,
                  title: "Pelaporan Periodik",
                  desc: "Manifest akan kami distribusikan ke pihak penghasil, pengumpul/pemanfaat/pengolah dan pihak pemerintah. Laporan ke pihak pemerintah akan kami lakukan secara periodik untuk menjamin kepada pihak penghasil bahwa kegiatan pengelolaan limbah B3 telah dilakukan dengan baik.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col md:flex-row gap-6 items-start"
                >
                  <div className="w-16 h-16 bg-linear-to-br from-emerald-700 to-emerald-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shrink-0 shadow-lg mx-auto md:mx-0">
                    {step.num}
                  </div>
                  <div className="flex-1 bg-white p-8 rounded-xl border-2 border-emerald-50 hover:border-emerald-700 hover:shadow-lg hover:translate-x-2 transition-all">
                    <h4 className="text-xl font-bold text-emerald-700 mb-3">
                      {step.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Supervision Features */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-emerald-700 mb-6">
              Tujuan Supervisi Kami
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border-2 border-emerald-50 hover:border-emerald-500 hover:bg-emerald-50 hover:-translate-y-2 hover:shadow-xl transition-all flex gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-emerald-700 to-emerald-600 rounded-xl flex items-center justify-center text-white shrink-0">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-700 mb-2">
                    Verifikasi Kemasan
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Memastikan limbah tersebut telah sesuai dengan kemasannya
                    untuk menjamin keamanan transportasi
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-2 border-emerald-50 hover:border-emerald-500 hover:bg-emerald-50 hover:-translate-y-2 hover:shadow-xl transition-all flex gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-emerald-700 to-emerald-600 rounded-xl flex items-center justify-center text-white shrink-0">
                  <Tag className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-700 mb-2">
                    Verifikasi Label
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Memastikan simbol dan label telah sesuai dengan jenis limbah
                    yang diangkut sesuai regulasi
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border-2 border-emerald-50 hover:border-emerald-500 hover:bg-emerald-50 hover:-translate-y-2 hover:shadow-xl transition-all flex gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-emerald-700 to-emerald-600 rounded-xl flex items-center justify-center text-white shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-700 mb-2">
                    Keamanan Perjalanan
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Memastikan keamanan selama masa perjalanan ke pihak
                    pengolah/pemanfaat
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-linear-to-r from-red-600 to-red-500 p-8 rounded-2xl border-l-8 border-red-700 shadow-lg">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Info className="w-6 h-6" />
              Pentingnya Dokumen Limbah B3 (Manifest)
            </h4>
            <p className="text-red-50 leading-relaxed">
              Karena sifat dari limbah B3, maka perpindahan limbah B3 harus
              dilengkapi dengan dokumen limbah B3 atau yang dikenal dengan
              Manifest. Dokumen limbah B3 ini merupakan sarana/alat pengawasan
              yang ditetapkan pemerintah untuk mengetahui mata rantai
              perpindahan dan penyebaran limbah B3, memastikan transparansi dan
              akuntabilitas dalam setiap tahap pengelolaan.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-linear-to-r from-emerald-900 to-emerald-700 rounded-3xl p-12 text-white text-center shadow-xl">
          <h3 className="text-3xl font-bold mb-4">
            Butuh Layanan Pengangkutan Limbah B3?
          </h3>
          <p className="text-xl text-emerald-100 mb-8">
            Hubungi kami untuk konsultasi gratis dan penawaran terbaik
          </p>
          <a
            href="mailto:info@triata.co.id"
            className="inline-block px-10 py-4 bg-white text-emerald-700 rounded-full font-semibold text-lg hover:-translate-y-1 hover:shadow-2xl transition-all"
          >
            Hubungi Kami Sekarang
          </a>
        </div>
      </main>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(-50px, -50px);
          }
        }
      `}</style>
    </div>
  );
};

export default Services;