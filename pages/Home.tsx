
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Stethoscope, BookOpen, Heart, Quote, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMPACT_STATS, SUCCESS_STORIES, HERO_SLIDES } from '../constants';
import Button from '../components/UI/Button';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Slider Section */}
      <section className="relative h-[85vh] md:h-[90vh] flex items-center overflow-hidden bg-slate-900">
        {HERO_SLIDES.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div className="absolute inset-0">
              <img 
                src={slide.url} 
                alt={slide.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 hero-gradient"></div>
            </div>
            
            <div className="container mx-auto px-4 relative z-20 h-full flex flex-col justify-center text-white">
              <div className="max-w-3xl">
                <span className="inline-flex items-center space-x-2 px-3 py-1 bg-fodsl-accent/90 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                  <span>{slide.accent}</span>
                </span>
                <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight animate-in slide-in-from-left duration-700">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-2xl mb-10 text-slate-100 font-medium max-w-2xl leading-relaxed animate-in slide-in-from-left duration-1000">
                  {slide.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <Link to="/info"><Button variant="accent" size="lg" className="shadow-lg">Diabetes Info</Button></Link>
                  <Link to="/donate"><Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-fodsl-teal shadow-lg">Support FoDSL</Button></Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center items-center space-x-6">
          <button 
            onClick={prevSlide}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all border border-white/20"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex space-x-3">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentSlide ? 'bg-fodsl-accent w-8' : 'bg-white/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          <button 
            onClick={nextSlide}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all border border-white/20"
            aria-label="Next Slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-fodsl-teal mb-6">Real Impact, Real People</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-20 text-lg">
            Our mission is driven by numbers, but defined by the thousands of lives we touch daily across Sierra Leone.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_STATS.map((stat, idx) => (
              <div key={idx} className="p-10 rounded-3xl bg-fodsl-neutral border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-fodsl-teal mx-auto mb-8 shadow-sm group-hover:bg-fodsl-teal group-hover:text-white transition-colors">
                  {stat.icon === 'Users' && <Users className="w-8 h-8" />}
                  {stat.icon === 'Stethoscope' && <Stethoscope className="w-8 h-8" />}
                  {stat.icon === 'BookOpen' && <BookOpen className="w-8 h-8" />}
                  {stat.icon === 'Heart' && <Heart className="w-8 h-8" />}
                </div>
                <h3 className="text-4xl font-bold text-fodsl-teal mb-2">{stat.value}</h3>
                <p className="font-bold text-slate-800 mb-3">{stat.label}</p>
                <p className="text-sm text-slate-400 leading-relaxed">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Story Feature */}
      <section className="py-24 bg-fodsl-teal text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-fodsl-tealLight/20 -skew-x-12 translate-x-1/2"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-fodsl-accent rounded-full -z-10 animate-pulse"></div>
                <img 
                  src={SUCCESS_STORIES[0].imageUrl} 
                  alt="Aminata's Story" 
                  className="rounded-[2.5rem] shadow-2xl w-full h-[500px] object-cover ring-8 ring-white/10"
                />
                <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl max-w-xs text-slate-900 hidden md:block">
                  <Quote className="w-10 h-10 text-fodsl-accent mb-4" />
                  <p className="text-lg font-serif italic mb-4 leading-relaxed">"{SUCCESS_STORIES[0].quote}"</p>
                  <p className="font-bold text-fodsl-teal">— {SUCCESS_STORIES[0].name}</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <span className="text-fodsl-accent font-bold uppercase tracking-widest text-sm">Patient Success Story</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">Lives Transformed <br />Through Care</h2>
              <p className="text-xl text-slate-200 leading-relaxed">
                Early detection in a local marketplace changed everything for Aminata. Today, she isn't just surviving diabetes—she's thriving and educating her peers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/gallery">
                  <Button variant="accent" size="lg">Read More Stories</Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-fodsl-teal">Explore Our Services</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-fodsl-teal">Help Us Reach Every District</h2>
            <p className="text-xl text-slate-500 leading-relaxed">
              Your support funds testing kits, medication transport, and awareness workshops in the regions that need it most.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/donate"><Button variant="primary" size="lg" className="px-12">Donate Now</Button></Link>
              <Link to="/get-involved"><Button variant="outline" size="lg" className="px-12">Become a Volunteer</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
