import { HeartPulse, MapPin } from "lucide-react";
import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-white/10 bg-[#112A2E] text-white">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-4 py-9 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-base font-bold"><HeartPulse className="h-5 w-5 text-emerald-400" />NovaCare <span className="font-medium text-slate-300">Health</span></Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">Your health, our priority. Find trusted doctors and care that fits your life.</p>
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
          <h2 className="text-sm font-semibold">Contact</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
            <span className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />Clinic contact details are not configured yet.</span>
          </div>
        </address>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">© {new Date().getFullYear()} NovaCare Health. All rights reserved.</div>
    </footer>
  );
}
