import { HeartPulse, Mail, MapPin, PhoneCall } from "lucide-react";
import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-white/10 bg-[#112A2E] text-white">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_.7fr_.8fr_.8fr_1.2fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-base font-bold"><HeartPulse className="h-5 w-5 text-emerald-400" />NovaCare <span className="font-medium text-slate-300">Health</span></Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">Your health, our priority. Find trusted doctors, book appointments and manage follow-up care in one connected experience.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Explore</h2>
          <nav className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
            <Link href="/#specialists" className="hover:text-white">Specialists</Link>
            <Link href="/#services" className="hover:text-white">Services</Link>
            <Link href="/#telehealth" className="hover:text-white">Telehealth</Link>
          </nav>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Quick links</h2>
          <nav className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
            <Link href="/login" className="hover:text-white">Login</Link>
            <Link href="/consultation" className="hover:text-white">Book an appointment</Link>
            <Link href="/#about" className="hover:text-white">About NovaCare</Link>
          </nav>
        </div>
        <address className="not-italic">
          <h2 className="text-sm font-semibold">Support hours</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">Saturday-Friday<br />8:00 AM - 10:00 PM</p>
        </address>
        <address className="not-italic">
          <h2 className="text-sm font-semibold">Contact</h2>
          <div className="mt-3 flex flex-col gap-3 text-sm text-slate-300">
            <span className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />Healthcare support center</span>
            <a href="tel:+8801000000000" className="flex items-center gap-2 hover:text-white"><PhoneCall className="h-4 w-4 shrink-0 text-emerald-400" />+880 1000-000000</a>
            <a href="mailto:support@novacare.health" className="flex items-center gap-2 hover:text-white"><Mail className="h-4 w-4 shrink-0 text-emerald-400" />support@novacare.health</a>
          </div>
        </address>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">© {new Date().getFullYear()} NovaCare Health. All rights reserved.</div>
    </footer>
  );
}
