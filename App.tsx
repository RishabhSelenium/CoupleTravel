
import React, { useState } from 'react';
import { BackgroundVisuals } from './components/BackgroundVisuals';
import { GlowButton } from './components/GlowButton';
import { AnimatedSection } from './components/AnimatedSection';
import { DESTINATIONS, GOOD_STUFF, BAD_STUFF } from './constants';
import { Instagram, MessageCircle, ChevronRight, X, Check, Users } from 'lucide-react';

const App: React.FC = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    partnerName: '',
    whatsapp: '',
    whereTo: '',
    ageGroup: '',
  });

  const handleScrollToForm = () => {
    document.getElementById('interest-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const encode = (data: any) => {
    return Object.keys(data)
      .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
      .join("&");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({ "form-name": "contact", ...formData })
    })
      .then(() => {
        setFormData({
          name: '',
          partnerName: '',
          whatsapp: '',
          whereTo: '',
          ageGroup: '',
        });
        setShowSuccess(true);
      })
      .catch(error => alert(error));
  };

  const updatedGoodStuff = [
    "small groups of couples",
    "100% curated vibe",
    "real comfort & luxury",
    "food + vibes + views"
  ];

  return (
    <main className="relative min-h-screen">
      <BackgroundVisuals />

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowSuccess(false)}></div>
          <div className="relative bg-[#050505] border border-[#C6FF00] p-8 rounded-[2rem] max-w-md w-full text-center shadow-[0_0_50px_rgba(198,255,0,0.3)] animate-blob">
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#C6FF00]/10 mb-6">
              <Check className="w-8 h-8 text-[#C6FF00]" />
            </div>

            <h3 className="font-heading text-3xl mb-2 text-white uppercase tracking-tighter">
              Energy <span className="text-[#C6FF00]">Received!</span>
            </h3>

            <p className="text-zinc-400 mb-8">
              Thanks for signing up. We'll add you to our curated list and hit you up on WhatsApp soon.
            </p>

            <GlowButton onClick={() => setShowSuccess(false)} className="w-full">
              awesome, can't wait
            </GlowButton>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="z-10 max-w-5xl">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-[#C6FF00] text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4">
              <Users className="w-3 h-3" /> couple group trips only
            </div>
            <h1 className="font-heading text-6xl md:text-9xl leading-none tracking-tighter mb-6">
              <span className="block text-white">weekends</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-[#FF0080] via-[#FF8C00] to-[#7928CA] filter drop-shadow-[0_10px_10px_rgba(255,0,128,0.3)]">
                deserve more energy.
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-3xl mx-auto font-light leading-relaxed">
              we’re <span className="text-white font-bold">rishabh & divya</span> — hosting the ultimate community for <span className="text-white underline decoration-[#C6FF00] decoration-4 underline-offset-8">couples who travel together.</span>
            </p>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="flex flex-col items-center gap-2">
              <GlowButton onClick={handleScrollToForm}>
                join a couple group trip
                <ChevronRight className="w-6 h-6" />
              </GlowButton>
              <p className="text-xs uppercase tracking-[0.4em] text-[#C6FF00] font-black mt-2 drop-shadow-[0_0_8px_rgba(198,255,0,0.5)]">
                couples only • strictly no solo travelers
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Section: Destinations (The Escapes) */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-12">
            <h2 className="font-heading text-5xl md:text-8xl tracking-tighter text-center md:text-left uppercase">the escapes.</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DESTINATIONS.map((dest, i) => (
              <AnimatedSection key={dest.id} delay={i * 200} className="relative aspect-[16/10] group overflow-hidden rounded-[2rem]">
                <img src={dest.imageUrl} alt={dest.name} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-t ${dest.gradient} opacity-80 group-hover:opacity-40 transition-opacity duration-500`}></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="font-heading text-5xl md:text-7xl text-white tracking-tighter mb-2 group-hover:-translate-y-2 transition-transform uppercase">
                    {dest.name}
                  </h3>
                  <p className="text-[#C6FF00] text-lg font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                    {dest.vibe.replace('biker heaven', 'hidden gem')}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Section: What Makes This Different (The Couple Vibe) */}
      <section className="py-20 px-4 bg-zinc-950/50">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12 text-center">
            <h2 className="font-heading text-5xl md:text-8xl mb-2 tracking-tighter uppercase">the couple vibe</h2>
            <div className="h-1.5 w-32 bg-gradient-to-r from-[#C6FF00] to-[#00F5FF] mx-auto rounded-full"></div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Our Weekends */}
            <AnimatedSection className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6">
                <Check className="w-16 h-16 text-[#C6FF00] opacity-20 rotate-[-15deg] group-hover:scale-125 transition-transform" />
              </div>
              <h3 className="font-heading text-2xl mb-8 text-[#C6FF00] uppercase italic">why us:</h3>
              <ul className="space-y-4">
                {updatedGoodStuff.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-xl md:text-2xl font-bold group-hover:translate-x-2 transition-transform uppercase">
                    <div className="w-2.5 h-2.5 bg-[#C6FF00] rounded-full shadow-[0_0_8px_#C6FF00]"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            {/* Not Our Weekends */}
            <AnimatedSection className="bg-gradient-to-br from-zinc-900 to-black p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6">
                <X className="w-16 h-16 text-[#FF0080] opacity-20 rotate-[15deg] group-hover:scale-125 transition-transform" />
              </div>
              <h3 className="font-heading text-2xl mb-8 text-zinc-500 uppercase italic">not us:</h3>
              <ul className="space-y-4">
                {BAD_STUFF.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-xl md:text-2xl font-bold text-zinc-600 line-through uppercase">
                    <X className="w-5 h-5 text-[#FF0080]" />
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Section: Interest Form */}
      <section id="interest-form" className="py-20 px-4 overflow-hidden relative">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="relative bg-gradient-to-br from-[#0c0c0c] to-[#020202] p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden">

            <div className="absolute inset-0 pointer-events-none opacity-20">
              <div className="absolute top-0 -left-10 w-96 h-96 bg-[#FF0080]/30 rounded-full blur-[100px] animate-slow-orbit"></div>
              <div className="absolute bottom-0 -right-10 w-96 h-96 bg-[#7928CA]/30 rounded-full blur-[100px] animate-slow-orbit animation-delay-4000" style={{ direction: 'reverse' }}></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00F5FF]/5 rounded-full blur-[120px] animate-pulse"></div>
            </div>

            <div className="relative z-10">
              <div className="flex justify-center mb-4">
                <span className="bg-white/10 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.3em]">
                  🔒 couples exclusive entry
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-5xl mb-8 text-center tracking-tighter uppercase">
                join our next <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF0080] to-[#FF8C00]">couple trip.</span>
              </h2>

              <form
                name="contact"
                method="post"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />
                <div hidden>
                  <label>
                    Don’t fill this out if you’re human: <input name="bot-field" />
                  </label>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-zinc-500 font-bold uppercase text-xs tracking-widest">your name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      className="w-full bg-white/5 border-b-2 border-white/10 p-3 focus:border-[#C6FF00] outline-none transition-all rounded-t-lg text-lg placeholder-zinc-700"
                      placeholder="e.g. Rahul"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-zinc-500 font-bold uppercase text-xs tracking-widest">partner’s name</label>
                    <input
                      required
                      type="text"
                      name="partnerName"
                      className="w-full bg-white/5 border-b-2 border-white/10 p-3 focus:border-[#00F5FF] outline-none transition-all rounded-t-lg text-lg placeholder-zinc-700"
                      placeholder="e.g. Simran"
                      value={formData.partnerName}
                      onChange={e => setFormData({ ...formData, partnerName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-1 space-y-1">
                    <label className="text-zinc-500 font-bold uppercase text-xs tracking-widest">whatsapp number</label>
                    <input
                      required
                      type="tel"
                      name="whatsapp"
                      className="w-full bg-white/5 border-b-2 border-white/10 p-3 focus:border-[#FF00FF] outline-none transition-all rounded-t-lg text-lg placeholder-zinc-700"
                      placeholder="+91..."
                      value={formData.whatsapp}
                      onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-1 space-y-1">
                    <label className="text-zinc-500 font-bold uppercase text-xs tracking-widest">your age group</label>
                    <select
                      required
                      name="ageGroup"
                      className="w-full bg-white/5 border-b-2 border-white/10 p-3 focus:border-[#7928CA] outline-none transition-all rounded-t-lg text-lg appearance-none cursor-pointer"
                      value={formData.ageGroup}
                      onChange={e => setFormData({ ...formData, ageGroup: e.target.value })}
                    >
                      <option value="" disabled className="bg-zinc-900">select age</option>
                      <option value="20-25" className="bg-zinc-900">20-25</option>
                      <option value="26-30" className="bg-zinc-900">26-30</option>
                      <option value="31-35" className="bg-zinc-900">31-35</option>
                      <option value="36+" className="bg-zinc-900">36+</option>
                    </select>
                  </div>
                  <div className="md:col-span-1 space-y-1">
                    <label className="text-zinc-500 font-bold uppercase text-xs tracking-widest">where should we go?</label>
                    <select
                      required
                      name="whereTo"
                      className="w-full bg-white/5 border-b-2 border-white/10 p-3 focus:border-[#C6FF00] outline-none transition-all rounded-t-lg text-lg appearance-none cursor-pointer"
                      value={formData.whereTo}
                      onChange={e => setFormData({ ...formData, whereTo: e.target.value })}
                    >
                      <option value="" disabled className="bg-zinc-900">pick a destination</option>
                      {DESTINATIONS.map(dest => (
                        <option key={dest.id} value={dest.name.toLowerCase()} className="bg-zinc-900">
                          {dest.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex flex-col items-center gap-3">
                  <GlowButton type="submit" className="w-full md:w-auto">
                    reserve our spot
                  </GlowButton>
                  <p className="text-zinc-500 text-xs font-medium italic">
                    strictly couples only. no spam. no pressure.
                  </p>
                </div>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Section: About Us */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <AnimatedSection className="w-full md:w-1/2 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF0080] to-[#7928CA] rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative border-4 border-[#C6FF00] rounded-[2.5rem] overflow-hidden p-1.5 bg-black">
              <img
                src="/rishabh-divya.jpg"
                alt="Rishabh & Divya"
                className="w-full h-full object-cover rounded-[2rem] grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </AnimatedSection>

          <div className="w-full md:w-1/2 space-y-6">
            <AnimatedSection>
              <h2 className="font-heading text-5xl md:text-7xl tracking-tighter uppercase">we are rishabh & divya.</h2>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed">
                married. bikers. food lovers. <br />
                we travel almost every weekend — now we’re building a <span className="text-white font-bold">community for couples</span> who want better weekend stories.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={400}>
              <div className="flex gap-4">
                <button className="p-3 bg-white/5 hover:bg-[#FF0080] rounded-xl transition-all group">
                  <Instagram className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </button>
                <button className="p-3 bg-white/5 hover:bg-[#25D366] rounded-xl transition-all group">
                  <MessageCircle className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-4 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <AnimatedSection>
            <h2 className="font-heading text-5xl md:text-8xl leading-none tracking-tighter mb-10 uppercase">
              couple <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00F5FF] to-[#7928CA]">trips.</span> <br />
              real <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF0080] to-[#FF8C00]">energy.</span>
            </h2>
            <div className="h-3 w-full bg-gradient-to-r from-[#FF0080] via-[#FF8C00] via-[#C6FF00] via-[#00F5FF] to-[#7928CA] animate-pulse"></div>
          </AnimatedSection>

          <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 font-bold uppercase tracking-widest text-xs">
            <p>© {new Date().getFullYear()} COUPLETRAVEL</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">WhatsApp</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
            <p>DESIGNED FOR COUPLES</p>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default App;
