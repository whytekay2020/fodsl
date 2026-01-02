
import React, { useState } from 'react';
import { Calendar, UserPlus, Coins, ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '../components/UI/Button';

const GetInvolved: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-fodsl-accent py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Join the Movement</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Every action, big or small, helps us reach one more person in need. Find out how you can contribute to FoDSL.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Volunteer Form */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100">
              <div className="flex items-center space-x-3 mb-8">
                <UserPlus className="w-8 h-8 text-fodsl-teal" />
                <h2 className="text-2xl font-serif font-bold text-fodsl-teal">Volunteer with Us</h2>
              </div>
              
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                  <p className="text-slate-600">Your application has been received. We'll be in touch soon.</p>
                  <Button variant="secondary" className="mt-8" onClick={() => setSubmitted(false)}>Submit Another</Button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">First Name</label>
                      <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-fodsl-teal outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Last Name</label>
                      <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-fodsl-teal outline-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input required type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-fodsl-teal outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Interest Area</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-fodsl-teal outline-none">
                      <option>Community Outreach</option>
                      <option>Event Planning</option>
                      <option>Medical Professional</option>
                      <option>Admin/Office Support</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Why do you want to join?</label>
                    <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-fodsl-teal outline-none h-32"></textarea>
                  </div>
                  <Button variant="primary" fullWidth type="submit">Send Application</Button>
                </form>
              )}
            </div>

            {/* Other ways to help */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-serif font-bold text-fodsl-teal mb-8">More Ways to Help</h2>
                <div className="space-y-6">
                  <div className="p-8 bg-fodsl-neutral rounded-2xl border border-slate-100 flex items-start space-x-6">
                    <div className="bg-white p-4 rounded-xl shadow-sm text-fodsl-accent">
                      <Coins size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2">Fundraise</h3>
                      <p className="text-slate-600 mb-4">Host a community event, bake sale, or social media campaign to raise funds for diabetes testing kits.</p>
                      <button className="text-fodsl-teal font-bold flex items-center hover:underline">
                        Fundraising Toolkit <ArrowRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                  <div className="p-8 bg-fodsl-neutral rounded-2xl border border-slate-100 flex items-start space-x-6">
                    <div className="bg-white p-4 rounded-xl shadow-sm text-fodsl-teal">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2">Host a Workshop</h3>
                      <p className="text-slate-600 mb-4">Are you a teacher or community leader? Invite our educators to your school or neighborhood.</p>
                      <button className="text-fodsl-teal font-bold flex items-center hover:underline">
                        Request a Session <ArrowRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 text-white p-10 rounded-3xl">
                <h3 className="text-2xl font-serif font-bold mb-6">Upcoming Events</h3>
                <div className="space-y-4">
                  {[
                    { date: "Oct 15", event: "Bo District Awareness Walk" },
                    { date: "Nov 14", event: "World Diabetes Day Gala" },
                    { date: "Dec 05", event: "Volunteer Training Freetown" }
                  ].map((e, i) => (
                    <div key={i} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
                      <div>
                        <p className="text-fodsl-accent font-bold">{e.date}</p>
                        <p className="font-medium">{e.event}</p>
                      </div>
                      <ArrowRight size={18} className="text-white/40" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
