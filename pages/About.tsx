
import React from 'react';
import { History, Target, Users, Landmark } from 'lucide-react';
import { TEAM } from '../constants';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Header */}
      <section className="bg-fodsl-teal text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">About FoDSL</h1>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto">
            Founded in 2013, we are the voice and hope for diabetics in Sierra Leone.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <Target className="w-12 h-12 text-fodsl-teal mb-6" />
            <h2 className="text-2xl font-serif font-bold text-fodsl-teal mb-4">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              To transform the landscape of diabetes care in Sierra Leone through education, widespread screening, and patient-centered support, ensuring no one suffers from preventable complications.
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <History className="w-12 h-12 text-fodsl-accent mb-6" />
            <h2 className="text-2xl font-serif font-bold text-fodsl-teal mb-4">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">
              A Sierra Leone where diabetes is understood, manageable, and treated with dignity, leading to improved health outcomes and longer, healthier lives for all citizens.
            </p>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-fodsl-neutral">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-center text-fodsl-teal mb-16">Our Journey</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            {[
              { year: "2013", title: "Founding", text: "FoDSL established in Freetown with a small group of volunteers." },
              { year: "2015", title: "First Mobile Clinic", text: "Launched our first mobile screening unit to reach the Western Rural Area." },
              { year: "2018", title: "National Recognition", text: "Partnered with the Ministry of Health for the first National Diabetes Awareness Month." },
              { year: "2023", title: "Expansion", text: "Opened our dedicated education center and expanded testing to 5 major districts." }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-6 items-center">
                <div className="text-3xl font-bold text-fodsl-teal shrink-0 w-24 text-center md:text-right">{item.year}</div>
                <div className="hidden md:block w-px h-12 bg-fodsl-teal/30"></div>
                <div className="flex-1 bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-center text-fodsl-teal mb-16">The Team Behind the Mission</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TEAM.map((member, idx) => (
              <div key={idx} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-fodsl-teal">{member.name}</h3>
                <p className="text-fodsl-accent font-semibold mb-3">{member.role}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-12">Our Partners & Supporters</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-50">
             <Landmark className="w-16 h-16" />
             <div className="text-3xl font-serif font-bold">MOHS SL</div>
             <div className="text-3xl font-serif font-bold">WHO</div>
             <div className="text-3xl font-serif font-bold">UNICEF</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
