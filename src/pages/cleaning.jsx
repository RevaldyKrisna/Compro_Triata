import { Droplet, Truck, Package, Recycle, Factory, CheckCircle } from "lucide-react";
import cleanImage from '../assets/img/clean.png'
import Reveal from "../components/Reveal";

const Cleaning = () => {
  return (
    <div className="pt-20 animate-fade-in-up">
      <section className="relative py-24 px-6 bg-cover bg-center text-white overflow-hidden" style={{backgroundImage: `url(${cleanImage})`}}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Reveal delay={200} className="inline-block p-4 bg-white/10 backdrop-blur-md rounded-2xl mb-6">
            <Droplet className="w-16 h-16" />
          </Reveal>

          <Reveal delay={200} className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Pengurasan / Pembersihan Limbah B3
            </h1>
            <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
              PT. Triata Mulia Indonesia siap membantu pihak industri terhadap permasalahan pengurasan dan pembersihan limbah B3
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 px-6 bg-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Segera hubungi kami, selanjutnya kami membantu anda untuk mengatasi permasalahan pengolahan limbah
            </h2>
            <div className="bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
              <p className="text-gray-700 mb-4 font-semibold">
                Tim kami akan mendatangi anda untuk mengidentifikasi awal:
              </p>
              <div className="space-y-3">
                {[
                  "Jenis Limbah",
                  "Perlakuan pengemasan",
                  "Sample Limbah"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white rounded-lg p-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Layanan Kami
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Factory className="w-8 h-8" />,
                title: "Pengurasan Pond/IPAL",
                desc: "Layanan pengurasan kolam pengolahan limbah dan IPAL industri"
              },
              {
                icon: <Droplet className="w-8 h-8" />,
                title: "Pembersihan Tangki",
                desc: "Pembersihan tangki dan lahan terkontaminasi limbah B3"
              },
              {
                icon: <Package className="w-8 h-8" />,
                title: "Pengemasan Limbah B3",
                desc: "Pengemasan limbah B3 sesuai standar dan regulasi"
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200 hover:-translate-y-2 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center text-white mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Proyek Pengurasan & Pengangkutan
          </h2>
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-6 flex-col md:flex-row">
                <div className="w-full md:w-16 h-16 bg-emerald-700 rounded-xl flex items-center justify-center text-white font-bold text-2xl shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Proyek Pengurasan Tangki</h3>
                  <div className="bg-emerald-50 rounded-lg p-6 border-l-4 border-emerald-600">
                    <h4 className="font-bold text-gray-900 mb-2">Pengurasan Limbah Cair</h4>
                    <p className="text-gray-600">
                      Limbah cair dari pond berupa larutan pencucian dari industri pelapisan logam. Setelah limbah di transfer ke IBC Tank, maka limbah B3 kemudian diolah secara IPAL Electrocoagulation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-6 flex-col md:flex-row">
                <div className="w-full md:w-16 h-16 bg-emerald-700 rounded-xl flex items-center justify-center text-white font-bold text-2xl shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Pengangkutan Limbah B3</h3>
                  <div className="space-y-4">
                    <div className="bg-teal-50 rounded-lg p-6 border-l-4 border-teal-600">
                      <div className="flex items-start gap-3">
                        <Package className="w-6 h-6 text-teal-700 shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">Limbah Cair dalam IBC Tank</h4>
                          <p className="text-gray-600">
                            Limbah cair berupa bekas cucian dikemasi dalam IBC Tank dan diolah secara Electrocoagulation.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-50 rounded-lg p-6 border-l-4 border-emerald-600">
                      <div className="flex items-start gap-3">
                        <Truck className="w-6 h-6 text-emerald-700 shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">Pengangkutan Secara Curah</h4>
                          <p className="text-gray-600">
                            Jenis limbah B3 berupa fly/bottom ash dan diolah sebagai bahan baku pembuatan batako/paving block.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-teal-50 rounded-lg p-6 border-l-4 border-teal-600">
                      <div className="flex items-start gap-3">
                        <Recycle className="w-6 h-6 text-teal-700 shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">Limbah Padat dalam Jumbo Bag</h4>
                          <p className="text-gray-600">
                            Limbah secara padat berupa WWT sludge, dikemasi dalam jumbo bag dan diolah secara cement co-processing sebagai alternatif bahan baku pembuatan semen.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 mb-10 rounded-3xl bg-linear-to-br from-emerald-900 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Siap Membantu Permasalahan Limbah Anda</h2>
          <p className="text-xl text-emerald-100 mb-8">
            Hubungi kami untuk konsultasi dan penawaran layanan pengurasan serta pembersihan limbah B3
          </p>
          <a
            href="mailto:info@triata.co.id"
            className="inline-block px-10 py-4 bg-white text-emerald-700 rounded-full font-semibold text-lg hover:-translate-y-1 hover:shadow-2xl transition-all"
          >
            Hubungi Kami Sekarang
          </a>
        </div>
      </section>
    </div>
  );
};

export default Cleaning;