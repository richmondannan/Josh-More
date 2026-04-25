import { useEffect, useRef } from 'react';
import { Mail, Phone, Youtube, ChevronLeft, ChevronRight } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import img1 from "../imports/image.png";
import img2 from "../imports/image-1.png";
import img3 from "../imports/image-3.png";
import img4 from "../imports/image-6.png";
import img5 from "../imports/image-7.png";
import img6 from "../imports/image-8.png";

const CustomPrevArrow = (props: any) => {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-violet-600 hover:bg-violet-700 border border-violet-400 flex items-center justify-center transition-all group"
      aria-label="Previous"
    >
      <ChevronLeft className="w-6 h-6 text-white" />
    </button>
  );
};

const CustomNextArrow = (props: any) => {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-violet-600 hover:bg-violet-700 border border-violet-400 flex items-center justify-center transition-all group"
      aria-label="Next"
    >
      <ChevronRight className="w-6 h-6 text-white" />
    </button>
  );
};

export default function App() {
  const videoRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const galleryImages = [
    { src: img1, alt: 'Josh More BW - Professional Portrait' },
    { src: img2, alt: 'Josh More BW - Ministry Event' },
    { src: img3, alt: 'Josh More BW - Outdoor Shoot' },
    { src: img4, alt: 'Josh More BW - Studio Session' },
    { src: img5, alt: 'Josh More BW - Fellowship' },
    { src: img6, alt: 'Josh More BW - Performance' },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero */}
      <section id="home" className="relative min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-black"></div>
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-violet-600/20 rounded-full blur-3xl"></div>

        <nav className="relative z-50 px-6 py-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="text-2xl tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>JOSH MORE</div>
            <a href="https://www.youtube.com/@JoshMoreBW" target="_blank" rel="noopener noreferrer"
               className="bg-red-600 px-6 py-2.5 rounded-sm hover:bg-red-700 transition-all flex items-center gap-2">
              <Youtube className="w-4 h-4" />
              <span>SUBSCRIBE</span>
            </a>
          </div>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-20">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 space-y-8 pt-12">
              <div className="space-y-4">
                <div className="inline-block border border-amber-500/50 px-4 py-1.5 text-amber-400 text-sm tracking-widest">
                  GOSPEL ARTIST
                </div>
                <h1 className="text-6xl md:text-7xl xl:text-8xl leading-none tracking-tight">
                  JOSH<br/>MORE<br/><span className="text-violet-400">BW</span>
                </h1>
                <div className="flex items-center gap-3 text-lg tracking-wide">
                  <span className="text-violet-300">Afro Gospel</span>
                  <span className="w-1 h-1 bg-violet-400 rounded-full"></span>
                  <span className="text-violet-300">RnB</span>
                  <span className="w-1 h-1 bg-violet-400 rounded-full"></span>
                  <span className="text-violet-300">House</span>
                </div>
              </div>

              <p className="text-lg text-gray-300 leading-relaxed max-w-md">
                From Kanye, Botswana. Bringing fresh energy to worship music with authentic African sounds and powerful spiritual messages.
              </p>

              <div className="flex gap-4">
                <button onClick={() => scrollToSection('music')}
                        className="bg-violet-600 px-8 py-4 hover:bg-violet-700 transition-all tracking-wide">
                  LISTEN NOW
                </button>
                <button onClick={() => scrollToSection('contact')}
                        className="border border-white/30 px-8 py-4 hover:bg-white/10 transition-all tracking-wide">
                  CONTACT
                </button>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition"></div>
                <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                  <iframe
                    ref={videoRef}
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/ZmRNfOv5c_Y?autoplay=1&mute=1&controls=1&rel=0"
                    title="ATOKONGWA JESO"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="mt-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded">
                  <div className="text-amber-400 text-sm tracking-widest mb-1">LATEST RELEASE</div>
                  <div className="text-xl">ATOKONGWA JESO</div>
                  <div className="text-sm text-gray-400">featuring Rev Pastor Don</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 px-6 bg-gradient-to-b from-black to-zinc-900 fade-in-section opacity-0 transition-all duration-1000">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute inset-0 bg-violet-600/20 blur-3xl rounded-full"></div>
              <img src={img1} alt="Josh More" className="relative rounded-sm w-full aspect-[3/4] object-cover shadow-2xl" />
              <div className="absolute -bottom-8 -left-8 w-72 border-l-2 border-b-2 border-amber-500 h-72 -z-10"></div>
            </div>

            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <div className="text-amber-400 tracking-widest mb-4">THE ARTIST</div>
                <h2 className="text-5xl md:text-6xl mb-6 leading-tight">Ogaufi Joshua<br/>Molokoane</h2>
                <div className="w-24 h-0.5 bg-gradient-to-r from-violet-600 to-transparent"></div>
              </div>

              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  Known affectionately as <span className="text-violet-400">Josh More BW</span>, this Kanye-born artist is redefining gospel music for a new generation. His sound merges the heartbeat of Africa with contemporary worship, creating something entirely his own.
                </p>
                <p>
                  With tracks like <span className="text-white">"No More Delay"</span> and <span className="text-white">"I Would Not Give Up"</span>, Josh More has built a reputation for authenticity and spiritual depth. His newest single, <span className="text-white">"Ke githa le wena"</span>, celebrates joy and connection in worship.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="border-l-2 border-violet-600 pl-4">
                  <div className="text-3xl mb-1">🎵</div>
                  <div className="text-sm text-gray-400 mb-1">SOUND</div>
                  <div>Afro Gospel<br/>RnB & House</div>
                </div>
                <div className="border-l-2 border-amber-500 pl-4">
                  <div className="text-3xl mb-1">📍</div>
                  <div className="text-sm text-gray-400 mb-1">FROM</div>
                  <div>Kanye<br/>Botswana</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music */}
      <section id="music" className="py-32 px-6 bg-gradient-to-b from-zinc-900 to-black relative overflow-hidden fade-in-section opacity-0 transition-all duration-1000">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-violet-600/10 blur-3xl rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20">
            <div className="text-amber-400 tracking-widest mb-4">DISCOGRAPHY</div>
            <h2 className="text-5xl md:text-6xl mb-4">Latest Releases</h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-zinc-900/50 border border-white/10 p-8 hover:border-violet-500/50 transition-all duration-300">
              <div className="aspect-square bg-gradient-to-br from-violet-900 to-purple-900 mb-6 flex items-center justify-center text-6xl relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative">🎵</div>
              </div>
              <h3 className="text-2xl mb-3">No More Delay</h3>
              <p className="text-gray-400 mb-6">Faith and breakthrough. A declaration over your life.</p>
              <a href="https://www.youtube.com/@JoshMoreBW" target="_blank" rel="noopener noreferrer"
                 className="inline-block w-full text-center bg-white/5 border border-white/20 py-3 hover:bg-violet-600 hover:border-violet-600 transition-all tracking-wide">
                STREAM NOW
              </a>
            </div>

            <div className="group bg-zinc-900/50 border border-white/10 p-8 hover:border-violet-500/50 transition-all duration-300">
              <div className="aspect-square bg-gradient-to-br from-purple-900 to-violet-900 mb-6 flex items-center justify-center text-6xl relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative">🎵</div>
              </div>
              <h3 className="text-2xl mb-3">I Would Not Give Up</h3>
              <p className="text-gray-400 mb-6">An anthem of perseverance. Keep pushing forward.</p>
              <a href="https://www.youtube.com/@JoshMoreBW" target="_blank" rel="noopener noreferrer"
                 className="inline-block w-full text-center bg-white/5 border border-white/20 py-3 hover:bg-violet-600 hover:border-violet-600 transition-all tracking-wide">
                STREAM NOW
              </a>
            </div>

            <div className="group bg-gradient-to-br from-violet-900/30 to-purple-900/30 border border-violet-500 p-8 hover:border-violet-400 transition-all duration-300 relative">
              <div className="absolute top-4 right-4 bg-amber-500 text-black px-3 py-1 text-xs tracking-widest">NEW</div>
              <div className="aspect-square bg-gradient-to-br from-violet-800 to-purple-900 mb-6 flex items-center justify-center text-6xl relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative">🎵</div>
              </div>
              <h3 className="text-2xl mb-3">Ke githa le wena</h3>
              <p className="text-gray-300 mb-6">A celebration song. Dancing in worship together.</p>
              <a href="https://www.youtube.com/@JoshMoreBW" target="_blank" rel="noopener noreferrer"
                 className="inline-block w-full text-center bg-violet-600 border border-violet-600 py-3 hover:bg-violet-700 transition-all tracking-wide">
                STREAM NOW
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-32 px-6 bg-gradient-to-b from-black to-zinc-900 fade-in-section opacity-0 transition-all duration-1000">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="text-amber-400 tracking-widest mb-4">MOMENTS</div>
            <h2 className="text-5xl md:text-6xl mb-4">In Frame</h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>

          <div className="gallery-carousel relative px-4">
            <Slider {...sliderSettings}>
              {galleryImages.map((image, index) => (
                <div key={index} className="px-4">
                  <div className="relative group">
                    <div className="absolute -inset-3 border-2 border-violet-600/30 group-hover:border-violet-600/60 transition-colors"></div>
                    <div className="absolute -inset-4 border border-amber-500/20 group-hover:border-amber-500/40 transition-colors"></div>
                    <div className="relative overflow-hidden bg-black">
                      <img src={image.src} alt={image.alt} className="w-full h-auto group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 bg-gradient-to-b from-zinc-900 to-black relative overflow-hidden fade-in-section opacity-0 transition-all duration-1000">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-violet-600/10 blur-3xl"></div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-20 text-center">
            <div className="text-amber-400 tracking-widest mb-4">LET'S CONNECT</div>
            <h2 className="text-5xl md:text-6xl mb-4">Book Josh More</h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-violet-600 to-transparent mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Available for ministry events, collaborations, and bookings
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-violet-900/50 border border-violet-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-2 tracking-wider">PHONE</div>
                  <a href="tel:+26776618492" className="text-lg hover:text-violet-400 transition-colors block">+267 7661 8492</a>
                  <a href="tel:+26778191672" className="text-lg hover:text-violet-400 transition-colors block">+267 7819 1672</a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-violet-900/50 border border-violet-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-2 tracking-wider">EMAIL</div>
                  <a href="mailto:joshuamolokoane@gmail.com" className="text-lg hover:text-violet-400 transition-colors break-all">
                    joshuamolokoane@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-red-900/50 border border-red-600 flex items-center justify-center flex-shrink-0">
                  <Youtube className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-2 tracking-wider">YOUTUBE</div>
                  <a href="https://www.youtube.com/@JoshMoreBW" target="_blank" rel="noopener noreferrer"
                     className="text-lg hover:text-red-400 transition-colors">
                    @JoshMoreBW
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 border border-violet-600/50 p-10">
              <h3 className="text-2xl mb-4">Available For:</h3>
              <ul className="space-y-4 text-lg text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-violet-400 mt-1">→</span>
                  <span>Church services & crusades</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-violet-400 mt-1">→</span>
                  <span>Gospel concerts & festivals</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-violet-400 mt-1">→</span>
                  <span>Studio collaborations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-violet-400 mt-1">→</span>
                  <span>Ministry partnerships</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              JOSH MORE BW
            </div>
            <div className="flex gap-6">
              <a href="https://www.youtube.com/@JoshMoreBW" target="_blank" rel="noopener noreferrer"
                 className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="mailto:joshuamolokoane@gmail.com"
                 className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-violet-500 hover:text-violet-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:+26776618492"
                 className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-violet-500 hover:text-violet-500 transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="text-center mt-8 text-gray-500 text-sm">
            © {new Date().getFullYear()} Josh More BW
          </div>
        </div>
      </footer>

      <style>{`
        .fade-in-section.animate-in {
          opacity: 1 !important;
        }

        .gallery-carousel .slick-dots {
          bottom: -50px;
        }

        .gallery-carousel .slick-dots li button:before {
          color: #8B5CF6;
          font-size: 12px;
          opacity: 0.5;
        }

        .gallery-carousel .slick-dots li.slick-active button:before {
          color: #F59E0B;
          opacity: 1;
        }

        .gallery-carousel .slick-slide > div {
          margin: 0 auto;
        }

        .gallery-carousel .slick-track {
          display: flex;
          align-items: center;
        }

        .gallery-carousel .slick-list {
          overflow: visible;
          margin: 0 -16px;
        }
      `}</style>
    </div>
  );
}
