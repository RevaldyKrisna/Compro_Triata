import { Droplet, Info, CheckCircle, ArrowRight } from "lucide-react";
import muatImage from '../assets/img/muat.png'
import Reveal from "../components/Reveal";

const Management = () => {
  return (
    <div className="pt-20 animate-fade-in-up">
      <section className="relative py-24 px-6 bg-cover bg-center text-white overflow-hidden" style={{backgroundImage: `url(${muatImage})`}}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Reveal delay={200} className="inline-block p-4 bg-white/10 backdrop-blur-md rounded-2xl mb-6">
            <Droplet className="w-16 h-16" />
          </Reveal>

          <Reveal delay={200} className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Pengelolaan & Pemanfaatan Limbah
            </h1>
            <p className="text-xl text-emerald-100">
              Solusi profesional untuk pengelolaan, pemanfaatan, dan pengolahan
              limbah B3 & Non-B3 secara aman dan sesuai regulasi
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-linear-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200">
              <div className="flex items-center gap-3 mb-6">
                <Info className="w-8 h-8 text-emerald-600" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Hirarki Pengelolaan
                </h2>
              </div>
              <p className="text-gray-700 mb-6">
                Sesuai peraturan menteri KLH No. 02 Tahun 2008, pengelolaan
                limbah B3 dapat dilakukan dengan pemanfaatan cara reuse, recycle
                dan/atau recovery.
              </p>
              <div className="space-y-3">
                {[
                  "Reuse - Penggunaan Kembali",
                  "Recycle - Daur Ulang",
                  "Recovery - Pemulihan Energi",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 bg-white rounded-lg p-3"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Substitusi Bahan Baku",
                  desc: "Limbah B3 dapat digunakan untuk bahan baku industri batako, beton, semen atau peleburan logam.",
                  border: "border-emerald-600",
                },
                {
                  title: "Substitusi Bahan Bakar",
                  desc: "Limbah B3 dengan kandungan kalori minimal 2500 kkal/kg sebagai bahan bakar alternatif.",
                  border: "border-teal-600",
                },
                {
                  title: "Keamanan & Regulasi",
                  desc: "Bekerja sama dengan pemanfaat dan pengolah berizin KLH untuk memastikan sesuai regulasi.",
                  border: "border-emerald-600",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl p-6 shadow-lg border-l-4 ${item.border}`}
                >
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-linear-to-br from-emerald-700 to-teal-700 rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-6">
              Contoh Pemanfaatan Limbah B3
            </h3>
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <table className="w-full">
                <thead>
                  <tr className="bg-emerald-800 text-white">
                    <th className="py-4 px-6 text-left font-semibold">No</th>
                    <th className="py-4 px-6 text-left font-semibold">
                      Jenis Limbah B3
                    </th>
                    <th className="py-4 px-6 text-left font-semibold">
                      Pemanfaatan
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-800">
                  {[
                    {
                      waste: "Fly Ash / Bottom Ash",
                      use: "Batako / Paving Block",
                    },
                    { waste: "Paper Sludge", use: "Kertas Low Grade" },
                    { waste: "Paint Sludge", use: "Bahan Bakar Alternatif" },
                    { waste: "Solvent Bekas", use: "Bahan Bakar Alternatif" },
                    { waste: "Silika", use: "Industri Refraktori" },
                    { waste: "Kemasan Bekas B3", use: "Peleburan Logam" },
                  ].map((item, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
                    >
                      <td className="py-4 px-6 font-medium text-emerald-700">
                        {idx + 1}
                      </td>
                      <td className="py-4 px-6 font-medium">{item.waste}</td>
                      <td className="py-4 px-6 flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item.use}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Metode Pengolahan
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-emerald-800 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Pembakaran (Insinerator)
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Cocok untuk limbah padat seperti sludge, limbah medis, dan
                    lainnya.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-emerald-800 rounded-xl flex items-center justify-center text-white font-bold shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Pengolahan Limbah Cair
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Limbah cair seperti coolant dan elektroplating diolah dengan
                    sistem IPAL.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Management;