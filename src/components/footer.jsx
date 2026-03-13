import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Phone,
  Printer,
  Mail
} from "lucide-react";
import logo from "../assets/img/logo.png";

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Kolom 1: Logo & Deskripsi */}
          <div>
            <img 
              src={logo} 
              alt="Triata Mulia" 
              className="w-100 h-auto mb-4"
            />
            <p className="text-emerald-100 text-sm leading-relaxed mb-6">
              PT. Triata Mulia Indonesia menyediakan layanan pengelolaan limbah B3 dan non-B3 secara aman, profesional, dan berkelanjutan.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/triatama.id/" },
                { Icon: Linkedin, href: "https://www.linkedin.com/company/pt-triata-mulia-indonesia/about/" },
              ].map(({ Icon, href }, idx) => (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-emerald-900 hover:bg-white hover:text-emerald-800 rounded-lg flex items-center justify-center transition-colors "
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Kolom 2: Kontak Kami */}
          <div>
            <h4 className="text-xl font-bold mb-4 mt-3">Kontak Kami</h4>
            <div className="space-y-3 text-sm text-emerald-100">
              <p className="leading-relaxed">
                Kawasan Pergudangan & Industri Meiko Abadi VI Blok G-01, Desa Sumput, Dusun, Karanglo, Kec. Driyorejo, Kabupaten Gresik, Jawa Timur 60294
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <span>: +62 31 5052246</span>
              </p>
              <p className="flex items-center gap-2">
                <Printer className="w-4 h-4 shrink-0" />
                <span>: +62 31 5051754</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <span>: <a href="mailto:info@triata.co.id" className="hover:text-white transition-colors">info@triata.co.id</a></span>
              </p>
              <p className="pt-2">Senin – Jumat: 08.00 – 17.00</p>
            </div>
          </div>

          {/* Kolom 3: Maps */}
          <div>
            <h4 className="text-xl font-bold mb-4 mt-3">Lokasi Kami</h4>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.97253601533!2d112.60403117481388!3d-7.356974992652009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7faaff6857a5b%3A0x878bcc16f3ced3b6!2sPT.%20Triata%20Mulia%20Indonesia!5e0!3m2!1sid!2sid!4v1764053238656!5m2!1sid!2sid"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi PT. Triata Mulia Indonesia"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-emerald-800 pt-6 text-center">
          <p className="text-emerald-100 text-sm">
            © 2026 PT. Triata Mulia Indonesia — All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;