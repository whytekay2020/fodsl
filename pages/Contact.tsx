
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import Button from '../components/UI/Button';

const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-20">
            {/* Contact Details */}
            <div className="lg:w-1/3 space-y-12">
              <div>
                <h1 className="text-4xl font-serif font-bold text-fodsl-teal mb-6">Get in Touch</h1>
                <p className="text-slate-600">
                  We'd love to hear from you. Whether you have a question about our services or want to partner with us, our team is here to help.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-fodsl-teal/10 text-fodsl-teal rounded-xl"><MapPin size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg">Office</h3>
                    <p className="text-slate-600">123 Wilkinson Road<br />Freetown, Sierra Leone</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-fodsl-teal/10 text-fodsl-teal rounded-xl"><Phone size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg">Phone</h3>
                    <p className="text-slate-600">+232-78-731-505</p>
                     <p className="text-slate-600">+44 (0) 207 635 5082</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-fodsl-teal/10 text-fodsl-teal rounded-xl"><Mail size={24} /></div>
                  <div>
                    <h3 className="font-bold text-lg">Email</h3>
                    <p className="text-slate-600">info@fodsl.org</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <h4 className="font-bold mb-4">Follow Us</h4>
                <div className="flex space-x-6">
                  <a href="#" className="p-3 bg-slate-100 rounded-full text-slate-600 hover:bg-fodsl-teal hover:text-white transition-all"><Facebook size={20} /></a>
                  <a href="#" className="p-3 bg-slate-100 rounded-full text-slate-600 hover:bg-fodsl-teal hover:text-white transition-all"><Twitter size={20} /></a>
                  <a href="#" className="p-3 bg-slate-100 rounded-full text-slate-600 hover:bg-fodsl-teal hover:text-white transition-all"><Instagram size={20} /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <form className="bg-fodsl-neutral p-10 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Your Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Subject</label>
                  <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal">
                    <option>General Inquiry</option>
                    <option>Volunteer Interest</option>
                    <option>Testing Request</option>
                    <option>Media/Press</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Your Message</label>
                  <textarea className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-fodsl-teal h-40" placeholder="How can we help you?"></textarea>
                </div>
                <Button variant="primary" size="lg" className="w-full md:w-auto">Send Message</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Integration (Placeholder) */}
      <section className="h-96 w-full bg-slate-200 relative grayscale">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white">
            <MapPin className="text-fodsl-teal mx-auto mb-2" size={32} />
            <p className="font-bold text-fodsl-teal">Our Freetown Headquarters</p>
            <p className="text-xs text-slate-500">123 Wilkinson Road, Freetown</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
