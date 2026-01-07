
import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send
} from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert('Please fill in all fields');
      return;
    }

    // ✅ Replace with backend / Firebase later
    console.log('Contact Message:', form);

    alert('✅ Message sent successfully!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="bg-pink-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-800">
            Contact Us
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Have a question or need help? Our team is here for you.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

          {/* CONTACT FORM */}
          <div className="bg-white p-8 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                className="w-full border px-4 py-3 rounded-xl
                  focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-2
                  bg-pink-600 text-white px-8 py-3 rounded-full
                  font-bold hover:bg-pink-700 transition"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>

          {/* CONTACT INFO */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold">
              Get in Touch
            </h2>

            <div className="flex items-start gap-4">
              <MapPin className="text-pink-600 mt-1" />
              <div>
                <p className="font-medium">Our Address</p>
                <p className="text-slate-600">
                  123 Flower Street, Phnom Penh, Cambodia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-pink-600 mt-1" />
              <div>
                <p className="font-medium">Phone</p>
                <p className="text-slate-600">+855 12 345 678</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-pink-600 mt-1" />
              <div>
                <p className="font-medium">Email</p>
                <p className="text-slate-600">support@florastore.com</p>
              </div>
            </div>

            {/* MAP (optional) */}
            <div className="rounded-2xl overflow-hidden shadow">
              <iframe
                title="Florastore Location"
                src="https://www.google.com/maps?q=Phnom%20Penh&output=embed"
                className="w-full h-64 border-0"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
