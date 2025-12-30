import { useState } from 'react';
import { ArrowRight, MapPin, Phone, Mail, X, Gauge, Zap, Trophy, Wrench, Star } from 'lucide-react';

const cars = [
  {
    id: 1,
    name: "Ford Mustang Mach 1",
    year: "'71",
    price: "245 000 PLN",
    tag: "V8 Power",
    img: "https://images.unsplash.com/photo-1547744152-14d985cb937f?auto=format&fit=crop&q=80&w=1000",
    engine: "5.8L Cleveland V8",
    power: "335 KM",
    accel: "6.3 s",
    desc: "Legenda amerykańskich szos w rzadkiej wersji Mach 1. Ten egzemplarz przeszedł pełną renowację ramy i silnika. Oryginalny lakier Grabber Blue."
  },
  {
    id: 2,
    name: "Porsche 911 Targa",
    year: "'74",
    price: "380 000 PLN",
    tag: "German Classic",
    img: "https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&q=80&w=1000",
    engine: "2.7L Flat-6",
    power: "175 KM",
    accel: "7.8 s",
    desc: "Ikona stylu. Klasyczna sylwetka z otwieranym dachem typu Targa. Samochód bez korozji, silnik po generalnym remoncie."
  },
  {
    id: 3,
    name: "Dodge Challenger R/T",
    year: "'70",
    price: "310 000 PLN",
    tag: "Muscle Legend",
    img: "https://images.unsplash.com/photo-1626242502839-05a8b7245992?auto=format&fit=crop&q=80&w=1000",
    engine: "7.2L Magnum V8",
    power: "375 KM",
    accel: "5.9 s",
    desc: "Brutalna moc i dźwięk. Egzemplarz w specyfikacji R/T (Road/Track) z manualną skrzynią Hurst Pistol Grip."
  }
];

function App() {
  const [selectedCar, setSelectedCar] = useState<typeof cars[0] | null>(null);

  const scrollToContact = () => {
    const footer = document.getElementById('contact-section');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans selection:bg-[#D94E1E] selection:text-white">

      <nav className="fixed w-full z-40 bg-[#FDFBF7]/95 backdrop-blur-sm border-b border-[#D94E1E]/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-3xl font-serif font-bold tracking-tighter text-[#D94E1E]">
            VELVET<span className="text-[#1A1A1A]">V8</span>
          </div>
          <button
            onClick={scrollToContact}
            className="bg-[#1A1A1A] text-[#FDFBF7] px-6 py-2 rounded-sm text-sm font-bold hover:bg-[#D94E1E] transition-all duration-300 shadow-sm uppercase tracking-wider"
          >
            Kontakt
          </button>
        </div>
      </nav>

      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-[#D94E1E] fill-[#D94E1E]" />
              <span className="text-[#D94E1E] font-bold tracking-widest uppercase text-xs">Premium Classics</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-6">
              Inwestuj w<br />
              <span className="italic text-[#D94E1E]">historię.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
              Oferujemy wyselekcjonowane klasyki z lat 70. Auta, które z każdym rokiem zyskują na wartości.
            </p>
            <a href="#collection" className="inline-flex items-center gap-2 bg-[#D94E1E] text-white px-8 py-4 font-bold hover:bg-[#B53B10] transition-colors shadow-lg">
              Zobacz Kolekcję <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="order-1 md:order-2 h-[350px] md:h-[500px] bg-gray-200 rounded-sm overflow-hidden shadow-2xl relative">
            <img
              src="https://images.unsplash.com/photo-1632428419486-c047ab5901e5?q=80&w=1200&auto=format&fit=crop"
              alt="Classic Interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="collection" className="py-20 px-6 bg-[#F5F2EB]">
        <div className="container mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-12 text-center md:text-left">Aktualna Oferta</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {cars.map((car) => (
              <div key={car.id} className="bg-white p-4 shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-transparent hover:border-[#D94E1E]">
                <div className="relative h-64 mb-4 cursor-pointer overflow-hidden bg-gray-100" onClick={() => setSelectedCar(car)}>
                  <div className="absolute top-4 left-4 bg-[#1A1A1A] text-white px-3 py-1 text-xs font-bold uppercase z-10">
                    {car.tag}
                  </div>
                  <img
                    src={car.img}
                    alt={car.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <h3 className="text-xl font-bold font-serif mb-1">{car.name}</h3>
                <div className="text-[#D94E1E] font-serif italic mb-4">{car.year}</div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                  <span className="font-bold text-lg">{car.price}</span>
                  <button onClick={() => setSelectedCar(car)} className="text-sm font-bold hover:text-[#D94E1E] flex items-center gap-1">
                    SZCZEGÓŁY <ArrowRight className="w-4 h-4"/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#1A1A1A] text-[#FDFBF7]">
        <div className="container mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div className="p-6 border border-white/10 hover:border-[#D94E1E] transition-colors">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-[#D94E1E]" />
            <h3 className="text-xl font-bold mb-2">Certyfikowana Jakość</h3>
            <p className="text-gray-400 text-sm">Pełna dokumentacja i certyfikat autentyczności.</p>
          </div>
          <div className="p-6 border border-white/10 hover:border-[#D94E1E] transition-colors">
            <Wrench className="w-12 h-12 mx-auto mb-4 text-[#D94E1E]" />
            <h3 className="text-xl font-bold mb-2">Własny Serwis</h3>
            <p className="text-gray-400 text-sm">Zapewniamy wsparcie i dostęp do części.</p>
          </div>
          <div className="p-6 border border-white/10 hover:border-[#D94E1E] transition-colors">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-[#D94E1E]" />
            <h3 className="text-xl font-bold mb-2">Dostawa do Domu</h3>
            <p className="text-gray-400 text-sm">Bezpieczny transport w całej Europie.</p>
          </div>
        </div>
      </section>

      <footer id="contact-section" className="bg-[#111] text-gray-400 py-16 px-6 border-t-4 border-[#D94E1E]">
        <div className="container mx-auto md:flex justify-between items-center">
          <div className="mb-8 md:mb-0">
            <div className="text-4xl font-serif font-bold text-[#D94E1E] mb-4">
              VELVET<span className="text-white">V8</span>
            </div>
            <p className="max-w-sm">Spełniamy marzenia o legendach motoryzacji.</p>
          </div>
          <div className="space-y-4">
            <a href="tel:+48500600700" className="flex items-center gap-3 hover:text-white transition-colors text-xl font-bold text-white">
              <Phone className="w-6 h-6 text-[#D94E1E]" /> +48 500 600 700
            </a>
            <a href="mailto:kontakt@velvetv8.pl" className="flex items-center gap-3 hover:text-white transition-colors">
              <Mail className="w-6 h-6 text-[#D94E1E]" /> kontakt@velvetv8.pl
            </a>
          </div>
        </div>
        <div className="container mx-auto mt-12 pt-8 border-t border-white/10 text-center text-xs opacity-50">
          &copy; 2025 Velvet V8 Classics.
        </div>
      </footer>

      {selectedCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedCar(null)}>
          <div className="bg-[#FDFBF7] w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="relative h-64 md:h-80">
              <img src={selectedCar.img} className="w-full h-full object-cover" alt={selectedCar.name} />
              <button onClick={() => setSelectedCar(null)} className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-[#D94E1E]">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-serif font-bold mb-2">{selectedCar.name}</h2>
              <p className="text-gray-600 mb-6 leading-relaxed border-l-4 border-[#D94E1E] pl-4">{selectedCar.desc}</p>

              <div className="grid grid-cols-3 gap-2 text-center mb-8 bg-white p-4 border border-gray-100">
                <div>
                  <Gauge className="w-5 h-5 mx-auto mb-1 text-[#D94E1E]" />
                  <div className="text-xs text-gray-400 uppercase">Silnik</div>
                  <div className="font-bold text-sm">{selectedCar.engine}</div>
                </div>
                <div>
                  <Zap className="w-5 h-5 mx-auto mb-1 text-[#D94E1E]" />
                  <div className="text-xs text-gray-400 uppercase">Moc</div>
                  <div className="font-bold text-sm">{selectedCar.power}</div>
                </div>
                <div>
                  <Trophy className="w-5 h-5 mx-auto mb-1 text-[#D94E1E]" />
                  <div className="text-xs text-gray-400 uppercase">0-100</div>
                  <div className="font-bold text-sm">{selectedCar.accel}</div>
                </div>
              </div>

              <button
                onClick={() => { setSelectedCar(null); scrollToContact(); }}
                className="w-full bg-[#D94E1E] text-white py-4 font-bold hover:bg-[#B53B10] transition-colors"
              >
                ZAPYTAJ O TO AUTO
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
