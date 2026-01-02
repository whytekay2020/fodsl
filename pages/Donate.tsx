
import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Heart, Users, CheckCircle2 } from 'lucide-react';
import Button from '../components/UI/Button';

const Donate: React.FC = () => {
  const [amount, setAmount] = useState<number | string>(50);
  const [isSuccess, setIsSuccess] = useState(false);

  const presets = [25, 50, 100, 250, 500];

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center animate-in zoom-in duration-500">
        <div className="text-center max-w-lg p-12 bg-white rounded-3xl shadow-xl border border-slate-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-4xl font-serif font-bold text-fodsl-teal mb-4">Thank You!</h2>
          <p className="text-lg text-slate-600 mb-8">
            Your generous gift of ${amount} will directly support our mobile testing clinics and help save lives in Sierra Leone.
          </p>
          <Button variant="primary" onClick={() => setIsSuccess(false)}>Return to Donation</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-fodsl-neutral py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Context & Impact */}
            <div className="lg:w-1/2 space-y-8">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-fodsl-teal">Support a Healthier Future</h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Your donation provides critical testing supplies, insulin support, and community education to those who need it most.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <div className="p-3 bg-fodsl-accent/10 text-fodsl-accent rounded-xl shrink-0"><Users size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">$25 provides 10 tests</h3>
                    <p className="text-sm text-slate-500">Gives 10 people in remote markets their first diabetes screening.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <div className="p-3 bg-fodsl-teal/10 text-fodsl-teal rounded-xl shrink-0"><ShieldCheck size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">$100 funds a workshop</h3>
                    <p className="text-sm text-slate-500">Educates 50 schoolchildren about nutrition and healthy habits.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <div className="p-3 bg-fodsl-accent/10 text-fodsl-accent rounded-xl shrink-0"><Heart size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">$500 supports a clinic</h3>
                    <p className="text-sm text-slate-500">Covers travel and staffing for a full-day outreach clinic in a new district.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Donation Form */}
            <div className="lg:w-1/2">
              <form className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100 space-y-8" onSubmit={handleDonate}>
                <div>
                  <h3 className="text-xl font-bold mb-6 flex items-center">
                    <CreditCard className="mr-3 text-fodsl-teal" /> Choose Amount (USD)
                  </h3>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {presets.map(p => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setAmount(p)}
                        className={`py-4 rounded-xl font-bold transition-all border-2 ${
                          amount === p 
                          ? 'bg-fodsl-teal border-fodsl-teal text-white shadow-lg' 
                          : 'bg-white border-slate-100 text-slate-600 hover:border-fodsl-teal/30'
                        }`}
                      >
                        ${p}
                      </button>
                    ))}
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                      <input 
                        type="number"
                        placeholder="Other"
                        value={typeof amount === 'number' && presets.includes(amount) ? '' : amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full h-full py-4 pl-8 rounded-xl bg-white border-2 border-slate-100 focus:border-fodsl-teal focus:outline-none font-bold text-slate-600"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Card Information</label>
                    <div className="relative">
                      <input required type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal pl-12" />
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal" />
                    <input required type="text" placeholder="CVC" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal" />
                  </div>
                </div>

                <Button variant="accent" size="lg" fullWidth type="submit">
                  Securely Donate ${amount}
                </Button>

                <p className="text-[10px] text-center text-slate-400">
                  Your payment is processed securely. We never store your card information. 
                  FoDSL is a registered 501(c)(3) equivalent nonprofit.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
