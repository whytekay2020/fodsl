
import React from 'react';
import { SERVICES } from '../constants';
import { Megaphone, Stethoscope, GraduationCap, ArrowRight } from 'lucide-react';
import Button from '../components/UI/Button';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-fodsl-neutral py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-fodsl-teal mb-6">Our Services</h1>
            <p className="text-lg text-slate-600">
              We provide a comprehensive range of programs designed to tackle diabetes from all angles: prevention, detection, and long-term care.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-16">
            {SERVICES.map((service, idx) => (
              <div key={service.id} className={`flex flex-col lg:flex-row items-center gap-12 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
                    <div className="w-16 h-16 bg-fodsl-teal/10 rounded-2xl flex items-center justify-center text-fodsl-teal mb-6">
                      {service.icon === 'Megaphone' && <Megaphone className="w-8 h-8" />}
                      {service.icon === 'Stethoscope' && <Stethoscope className="w-8 h-8" />}
                      {service.icon === 'GraduationCap' && <GraduationCap className="w-8 h-8" />}
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-fodsl-teal mb-4">{service.title}</h2>
                    <p className="text-slate-600 text-lg leading-relaxed mb-6">
                      {service.longDescription}
                    </p>
                    <Link to="/get-involved">
                      <Button variant="primary">
                        Support this program <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <img 
                    src={`https://picsum.photos/800/600?random=${idx + 30}`} 
                    alt={service.title} 
                    className="rounded-3xl shadow-xl object-cover h-[400px] w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra: Specialized Support */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-fodsl-teal mb-12">Additional Support Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Medication Assistance",
              "Nutritional Counseling",
              "Foot Care Clinics",
              "Youth Support Groups"
            ].map((item, idx) => (
              <div key={idx} className="p-6 border border-slate-100 rounded-xl hover:border-fodsl-accent transition-colors">
                <p className="font-bold text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
