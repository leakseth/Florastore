import { Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t dark:border-slate-800 pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-pink-600 mb-4">FloraStore</h3>
          <p className="text-slate-600 dark:text-slate-400">Bringing nature's beauty to your doorstep since 2024.</p>
        </div>
        <div>
          <h4 className="font-bold dark:text-white mb-4">Contact Us</h4>
          <div className="flex flex-col gap-2 text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2"><Phone size={18}/> +855 12 345 678</div>
            <div className="flex items-center gap-2"><Mail size={18}/> info@florastore.com</div>
          </div>
        </div>
        <div>
          <h4 className="font-bold dark:text-white mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <Facebook className="text-pink-600 cursor-pointer" />
            <Instagram className="text-pink-600 cursor-pointer" />
            <Twitter className="text-pink-600 cursor-pointer" />
          </div>
        </div>
      </div>
      <div className="text-center mt-12 text-sm text-slate-500 border-t pt-6">
        © 2026 FloraStore. All rights reserved.
      </div>
    </footer>
  );
}