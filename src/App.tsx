/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  BookOpen, 
  Users, 
  Baby, 
  Brain, 
  Star, 
  ShieldCheck, 
  Zap, 
  MapPin, 
  Globe, 
  ChevronLeft, 
  ChevronRight, 
  Video, 
  Lock, 
  UserCheck, 
  CreditCard,
  ArrowRight,
  Store,
  Camera,
  Heart,
  PlusCircle,
  MessageSquare,
  Share2,
  Calendar,
  Filter,
  CheckCircle2,
  Fingerprint,
  Gavel,
  GraduationCap,
  Rocket
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Page = 'landing' | 'services' | 'community' | 'marketplace' | 'how-it-works';

// --- Components ---

const Header = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => (
  <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage('landing')}>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Baby className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">MAIKID</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => setPage('marketplace')}
              className={`text-sm font-semibold transition-colors ${currentPage === 'marketplace' ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}
            >
              Marketplace
            </button>
            <button 
              onClick={() => setPage('services')}
              className={`text-sm font-semibold transition-colors ${currentPage === 'services' ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}
            >
              Services
            </button>
            <button 
              onClick={() => setPage('community')}
              className={`text-sm font-semibold transition-colors ${currentPage === 'community' ? 'text-primary' : 'text-slate-600 hover:text-primary'}`}
            >
              Communautés
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              className="pl-9 pr-4 py-1.5 bg-slate-100 border-none rounded-xl text-xs focus:ring-2 focus:ring-primary w-48" 
              placeholder="Rechercher un objet" 
              type="text"
            />
          </div>
          <button className="text-xs font-bold text-slate-600 hover:text-primary transition-colors">
            Devenir prestataire
          </button>
          <button className="bg-primary text-white px-4 py-2 rounded-xl font-bold text-xs hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
            Installer MAIKID
          </button>
          <div className="w-8 h-8 rounded-full border border-slate-200 overflow-hidden">
            <img 
              alt="User" 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/sarah/100/100"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Baby className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">MAIKID</h1>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            L'écosystème familial de confiance pour une vie plus simple, plus sûre et plus solidaire. Rejoignez la révolution des familles sereines.
          </p>
          <div className="flex gap-3">
            {[Globe, Heart, Video].map((Icon, i) => (
              <button key={i} className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-all">
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-6 uppercase tracking-wider text-slate-400">Univers</h4>
          <ul className="space-y-3 text-sm font-medium text-slate-600">
            <li><a href="#" className="hover:text-primary">Marketplace</a></li>
            <li><a href="#" className="hover:text-primary">Services Pro</a></li>
            <li><a href="#" className="hover:text-primary">Communautés</a></li>
            <li><a href="#" className="hover:text-primary">Le Blog MAIKID</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-6 uppercase tracking-wider text-slate-400">Sécurité</h4>
          <ul className="space-y-3 text-sm font-medium text-slate-600">
            <li><a href="#" className="hover:text-primary">Comment ça marche</a></li>
            <li><a href="#" className="hover:text-primary">Vérification KYC</a></li>
            <li><a href="#" className="hover:text-primary">Paiements Escrow</a></li>
            <li><a href="#" className="hover:text-primary">Signaler un abus</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-6 uppercase tracking-wider text-slate-400">Support</h4>
          <ul className="space-y-3 text-sm font-medium text-slate-600">
            <li><a href="#" className="hover:text-primary">Centre d'aide</a></li>
            <li><a href="#" className="hover:text-primary">Contactez-nous</a></li>
            <li><a href="#" className="hover:text-primary">FAQ Prestataires</a></li>
            <li><a href="#" className="hover:text-primary">Presse</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        <p>© 2024 MAIKID. Tous droits réservés.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-900">Confidentialité</a>
          <a href="#" className="hover:text-slate-900">Conditions</a>
          <a href="#" className="hover:text-slate-900">Cookies</a>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded bg-slate-200"></span>
          <span>PCI COMPLIANT</span>
        </div>
      </div>
    </div>
  </footer>
);

// --- Page: Landing ---

const LandingPage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center py-12">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-primary rounded-full text-[10px] font-bold border border-blue-100 uppercase tracking-widest">
            <ShieldCheck className="w-3 h-3" /> Écosystème sécurisé par IA
          </div>
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-slate-900">
            MAIKID : la plateforme familiale sécurisée pour <span className="text-primary italic">acheter</span>, <span className="text-orange-500 italic">vendre</span> et <span className="text-blue-400 italic">réserver</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-lg leading-relaxed">
            Découvrez la première solution tout-en-un pour la famille : objets de seconde main, prestataires vérifiés et communautés locales, le tout sécurisé par notre IA de confiance.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-primary/20 transition-all flex items-center gap-2 group">
              Installer l'application
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setPage('services')}
              className="bg-white border-2 border-slate-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
            >
              Explorer les services
            </button>
          </div>
          <div className="flex gap-12 pt-4">
            <div>
              <p className="text-2xl font-black text-slate-900">150k+</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Familles actives</p>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">4.9/5</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Note app store</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl rotate-2">
            <img 
              src="https://picsum.photos/seed/family-hero/800/800" 
              alt="Family" 
              className="w-full aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20">
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Transactions 100% garanties</h4>
                  <p className="text-[10px] text-slate-500 italic">"Vendre les vêtements de mes enfants n'a jamais été aussi serein." — Sophie D.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        </div>
      </section>

      {/* Univers Section */}
      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tight">Nos 3 Univers</h2>
            <p className="text-slate-500 max-w-md">Tout ce dont votre famille a besoin, regroupé au même endroit pour plus de simplicité et de sécurité.</p>
          </div>
          <button 
            onClick={() => setPage('services')}
            className="text-sm font-bold text-primary flex items-center gap-2 group"
          >
            Voir tous les services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: 'Marketplace Seconde Main', 
              desc: 'Achetez et vendez des vêtements, jouets et matériel de puériculture...', 
              btn: 'Explorer la boutique', 
              page: 'marketplace',
              img: 'https://picsum.photos/seed/market/400/600',
              icon: Store
            },
            { 
              title: 'Services aux Familles', 
              desc: 'Trouvez des baby-sitters, professeurs particuliers et animateurs vérifiés av...', 
              btn: 'Réserver un service', 
              page: 'services',
              img: 'https://picsum.photos/seed/kids/400/600',
              icon: UserCheck
            },
            { 
              title: 'Communautés Locales', 
              desc: 'Rejoignez des groupes de parents dans votre quartier pour échanger...', 
              btn: 'Rejoindre ma ville', 
              page: 'community',
              img: 'https://picsum.photos/seed/community/400/600',
              icon: Users
            }
          ].map((u, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8 }}
              className="group relative h-[500px] rounded-[2rem] overflow-hidden shadow-xl cursor-pointer"
              onClick={() => setPage(u.page as Page)}
            >
              <img src={u.img} alt={u.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <u.icon className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{u.title}</h3>
                <p className="text-sm text-slate-200 mb-6 line-clamp-2 opacity-80">{u.desc}</p>
                <button className="w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl font-bold text-sm hover:bg-white hover:text-slate-900 transition-all">
                  {u.btn}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-6">
          {[
            { title: 'Badges KYC (L1/L2/L3)', desc: 'Niveaux de vérification d\'identité progressifs (ID, adresse, background check) pour une confiance totale entre membres.', icon: ShieldCheck },
            { title: 'Modération par IA', desc: 'Notre IA filtre 24h/24 les contenus inappropriés et les comportements suspects pour protéger vos enfants.', icon: Search },
            { title: 'Paiement Escrow', desc: 'L\'argent est bloqué de manière sécurisée et n\'est versé au vendeur qu\'une fois que vous avez reçu et validé le service.', icon: Lock }
          ].map((f, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-6 group hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                <f.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">{f.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl font-black tracking-tight leading-tight">Pourquoi les parents nous font confiance</h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            La sécurité n'est pas une option, c'est notre fondation. Nous avons conçu un écosystème où chaque interaction est protégée par la technologie et validée par la communauté.
          </p>
          <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100 relative">
            <p className="text-slate-700 italic leading-relaxed mb-6">
              "En tant que maman, savoir que chaque baby-sitter est passée par une vérification d'identité stricte me permet enfin de sortir l'esprit tranquille."
            </p>
            <div className="flex items-center gap-4">
              <img src="https://picsum.photos/seed/user-trust/100/100" alt="User" className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
              <p className="text-xs font-bold text-slate-900">Amélie, Utilisatrice MAIKID Or</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-white overflow-hidden relative">
        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-black tracking-tight">Un impact local et durable</h2>
              <p className="text-slate-400 leading-relaxed">
                MAIKID encourage l'économie circulaire et renforce le tissu social de votre quartier. En achetant local, vous réduisez votre empreinte carbone tout en créant des opportunités pour vos voisins.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <p className="text-4xl font-black text-primary mb-2">1,2M €</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Économisés par les familles</p>
              </div>
              <div>
                <p className="text-4xl font-black text-blue-400 mb-2">450 Tonnes</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">De CO2 évitées ce mois-ci</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs font-bold">
              <MapPin className="w-4 h-4 text-primary" />
              MAIKID est déjà présent dans <span className="text-primary">240 villes</span> en France
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 p-8 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">Activité dans votre zone</h3>
              <span className="px-2 py-0.5 bg-primary text-white text-[8px] font-black rounded uppercase">Live</span>
            </div>
            <div className="space-y-6">
              {[
                { text: 'Nouvel objet vendu à Lyon 06', time: 'Il y a 2 minutes', icon: Store },
                { text: 'Nouveau prestataire vérifié à Annecy', time: 'Il y a 14 minutes', icon: UserCheck },
                { text: '3 nouveaux conseils partagés à Bordeaux', time: 'Il y a 22 minutes', icon: MessageSquare }
              ].map((a, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-slate-400">
                    <a.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{a.text}</p>
                    <p className="text-[10px] text-slate-500">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold text-sm hover:bg-primary hover:text-white transition-all">
              Découvrir ma communauté
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Globe className="w-full h-full text-white" />
        </div>
      </section>
    </div>
  );
};

// --- Page: Services ---

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState('Tutoring');

  const categories = [
    { name: 'Tutoring', icon: BookOpen },
    { name: 'Workshops', icon: Users },
    { name: 'Babysitting', icon: Baby },
    { name: 'Parent Coaching', icon: Brain },
  ];

  const educators = [
    {
      name: 'Dr. Elena Rodriguez',
      subject: 'Mathematics & Physics Specialist',
      rating: 4.9,
      exp: '12+ Years Exp.',
      autoAccept: true,
      price: 45,
      image: 'https://picsum.photos/seed/elena/200/200',
      bio: 'Passionate educator with a PhD in Mathematics. Specializing in high school curriculum and exam preparation with creative methods.'
    },
    {
      name: 'James Wilson',
      subject: 'English & Literature Tutor',
      rating: 5.0,
      exp: '5 Years Exp.',
      autoAccept: false,
      price: 38,
      image: 'https://picsum.photos/seed/james/200/200',
      bio: 'Helping students find their voice through writing and literature analysis. I focus on building confidence and creative thinking.'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={`flex items-center gap-2 px-5 py-2.5 font-bold rounded-xl transition-all whitespace-nowrap ${
              activeCategory === cat.name 
                ? 'bg-primary text-white shadow-md' 
                : 'bg-white border border-slate-200 hover:border-primary'
            }`}
          >
            <cat.icon className="w-4 h-4" />
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary/50 text-sm" 
            placeholder="Search by subject, skill, or provider name" 
            type="text"
          />
        </div>
        <div className="flex items-center bg-slate-50 p-1.5 rounded-xl min-w-[200px]">
          <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-white shadow-sm text-sm font-bold">
            <Globe className="w-4 h-4" />
            Online
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-slate-500 text-sm font-medium hover:text-slate-700">
            <MapPin className="w-4 h-4" />
            Local
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Top Verified Educators <span className="text-slate-400 font-normal text-sm ml-2">(124 results)</span></h2>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <span>Sort by:</span>
              <select className="bg-transparent border-none focus:ring-0 font-bold text-slate-900 py-0 cursor-pointer">
                <option>Highest Rated</option>
                <option>Price: Low to High</option>
                <option>Most Experienced</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educators.map((edu) => (
              <motion.div 
                key={edu.name}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-2xl p-4 border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all cursor-pointer"
              >
                <div className="flex gap-4">
                  <div className="relative flex-shrink-0">
                    <img 
                      alt={edu.name} 
                      className="w-24 h-24 rounded-xl object-cover" 
                      src={edu.image}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-primary text-white px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 shadow-md">
                      <ShieldCheck className="w-3 h-3" /> L3 TRUST
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{edu.name}</h3>
                        <p className="text-xs text-slate-500 font-medium">{edu.subject}</p>
                      </div>
                      <div className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-700" /> {edu.rating}
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-slate-100 rounded-md text-[10px] font-semibold">{edu.exp}</span>
                      {edu.autoAccept && (
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded-md text-[10px] font-semibold flex items-center gap-1">
                          <Zap className="w-3 h-3" /> Auto-accept
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-600 line-clamp-2">{edu.bio}</p>
                <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-primary">${edu.price}</span>
                    <span className="text-xs text-slate-500">/ hour</span>
                  </div>
                  <button className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity">
                    View Profile
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Safety Banner */}
          <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full text-xs font-bold mb-4 border border-white/20">
                <ShieldCheck className="w-4 h-4" /> KYC VERIFIED SYSTEM
              </div>
              <h2 className="text-2xl font-bold mb-4">Your child's safety is our absolute priority.</h2>
              <p className="text-blue-100 text-sm leading-relaxed mb-6">
                Every provider on MAIKID undergoes a rigorous 3-tier background check, identity verification (L3 Trust), and professional certification review.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                  <Fingerprint className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-[10px] font-bold uppercase tracking-wider">Identity</p>
                </div>
                <div className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                  <Gavel className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-[10px] font-bold uppercase tracking-wider">Criminal</p>
                </div>
                <div className="text-center p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                  <GraduationCap className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-[10px] font-bold uppercase tracking-wider">Degrees</p>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 flex items-center justify-center">
              <ShieldCheck className="w-48 h-48 text-white" />
            </div>
          </div>
        </div>

        {/* Sidebar: Booking Widget */}
        <aside className="w-full lg:w-96 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 sticky top-24">
            <div className="flex items-center gap-4 mb-6">
              <img 
                alt="Elena" 
                className="w-12 h-12 rounded-full object-cover" 
                src="https://picsum.photos/seed/elena/100/100"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-sm">Booking with Elena</h4>
                <p className="text-xs text-primary font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 bg-primary rounded-full"></span> Online Now
                </p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h5 className="text-sm font-bold">Select Date</h5>
                <div className="flex gap-2">
                  <button className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={i} className="text-[10px] font-bold text-slate-400">{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {[12, 13, 14, 15, 16, 17, 18].map((day) => (
                  <button 
                    key={day}
                    className={`aspect-square flex items-center justify-center text-xs rounded-lg transition-colors ${
                      day === 14 
                        ? 'bg-primary text-white font-bold shadow-sm' 
                        : day > 16 
                          ? 'text-slate-300 cursor-not-allowed' 
                          : 'hover:bg-slate-50'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h5 className="text-sm font-bold mb-3">Available Slots</h5>
              <div className="grid grid-cols-2 gap-2">
                {['09:00 AM', '10:30 AM', '02:00 PM', '04:30 PM'].map((slot) => (
                  <button 
                    key={slot}
                    className={`py-2 px-3 border rounded-xl text-xs font-bold transition-all ${
                      slot === '02:00 PM' 
                        ? 'bg-blue-50 border-2 border-primary' 
                        : 'border-slate-200 hover:border-primary'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl mb-6">
              <div className="flex gap-2 items-start">
                <Video className="w-5 h-5 text-blue-500" />
                <div>
                  <h6 className="text-[11px] font-bold text-blue-700">Secure Online Meeting</h6>
                  <p className="text-[10px] text-blue-600">Integrated Jitsi HD video conferencing. No downloads required.</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button className="w-full py-3.5 bg-primary text-white font-bold rounded-2xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all">
                Book This Slot
              </button>
              <button className="w-full py-3.5 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all text-sm">
                Message Educator
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4 border-t border-slate-50 pt-6">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mb-1">
                  <Lock className="w-4 h-4 text-slate-400" />
                </div>
                <span className="text-[9px] font-bold text-slate-400">SECURE</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mb-1">
                  <UserCheck className="w-4 h-4 text-slate-400" />
                </div>
                <span className="text-[9px] font-bold text-slate-400">VETTED</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mb-1">
                  <CreditCard className="w-4 h-4 text-slate-400" />
                </div>
                <span className="text-[9px] font-bold text-slate-400">PAYMENT</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-3xl p-6">
            <h5 className="font-bold text-sm mb-2">Need bulk hours?</h5>
            <p className="text-xs text-slate-600 mb-4">Save up to 15% when you book 10+ hours of tutoring in advance.</p>
            <a className="text-xs font-bold text-primary flex items-center gap-1 group" href="#">
              Learn about MAIKID Packages 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
};

// --- Page: Community ---

const CommunityPage = () => {
  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="relative rounded-[2.5rem] overflow-hidden min-h-[450px] flex items-center p-8 lg:p-16 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent z-10"></div>
        <img 
          className="absolute inset-0 w-full h-full object-cover" 
          src="https://picsum.photos/seed/park/1200/600"
          referrerPolicy="no-referrer"
          alt="Park"
        />
        <div className="relative z-20 max-w-2xl">
          <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-6">Join your local <span className="text-primary">tribe</span></h1>
          <p className="text-xl text-slate-100 mb-8 font-medium max-w-lg">Connect with other parents near you to share, exchange and grow together in a safe environment.</p>
          <div className="flex flex-col sm:flex-row gap-2 bg-white/95 backdrop-blur-sm p-2 rounded-2xl shadow-2xl max-w-xl">
            <div className="flex-1 flex items-center px-4 gap-2">
              <MapPin className="text-primary w-5 h-5" />
              <input className="w-full border-none focus:ring-0 text-slate-900 text-sm font-semibold" placeholder="City or neighborhood (e.g. Lyon 6)" type="text"/>
            </div>
            <button className="bg-primary text-white font-bold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 text-base">
              Find a group
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Events */}
        <aside className="lg:col-span-3 space-y-8 order-2 lg:order-1">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Local Events</h3>
              <Calendar className="text-primary w-5 h-5" />
            </div>
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden mb-4 border border-slate-100">
                <img 
                  className="w-full h-32 object-cover opacity-80" 
                  src="https://picsum.photos/seed/map/400/200"
                  referrerPolicy="no-referrer"
                  alt="Map"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-xs font-bold">
                  <Globe className="w-3 h-3" /> View Map
                </div>
              </div>
              <div className="flex gap-3 items-start group cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex flex-col items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="text-[10px] font-bold uppercase">Sat</span>
                  <span className="text-lg font-black leading-none">24</span>
                </div>
                <div>
                  <p className="font-bold text-sm leading-tight">Montessori Workshop</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Search className="w-3 h-3" /> 10:00 • Central Park</p>
                </div>
              </div>
              <div className="flex gap-3 items-start group cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex flex-col items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="text-[10px] font-bold uppercase">Sun</span>
                  <span className="text-lg font-black leading-none">25</span>
                </div>
                <div>
                  <p className="font-bold text-sm leading-tight">Stroller Walk</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Search className="w-3 h-3" /> 14:30 • River Bank</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-2.5 bg-slate-100 rounded-xl text-sm font-bold text-slate-600 hover:bg-primary/10 hover:text-primary transition-colors">
              View full calendar
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Store className="text-primary w-5 h-5" />
              Parent Shops
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img className="w-10 h-10 rounded-full object-cover" src="https://picsum.photos/seed/vendor1/100/100" referrerPolicy="no-referrer" alt="Vendor" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-bold text-sm truncate">Julie's Mom</p>
                  <p className="text-[11px] text-primary font-bold flex items-center gap-1 uppercase">Online • 12 items</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img className="w-10 h-10 rounded-full object-cover" src="https://picsum.photos/seed/vendor2/100/100" referrerPolicy="no-referrer" alt="Vendor" />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-slate-300 border-2 border-white rounded-full"></div>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="font-bold text-sm truncate">Papa Pierre's Workshop</p>
                  <p className="text-[11px] text-slate-500 font-semibold flex items-center gap-1 uppercase">Offline</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Feed */}
        <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-8 flex items-center gap-4">
            <img className="w-12 h-12 rounded-full object-cover shrink-0 border-2 border-primary/20" src="https://picsum.photos/seed/user/100/100" referrerPolicy="no-referrer" alt="User" />
            <div className="flex-1 bg-slate-100 rounded-xl px-5 py-3.5 text-slate-500 font-medium text-sm cursor-text hover:bg-slate-200 transition-colors">
              Share something with your community...
            </div>
            <button className="bg-primary/10 p-3 rounded-xl text-primary hover:bg-primary hover:text-white transition-all">
              <Camera className="w-5 h-5" />
            </button>
          </div>

          {[
            {
              author: 'Sarah M.',
              time: '2 hours ago',
              group: 'Lyon Parents',
              content: "Has anyone tried the new playground at Parc Blandan? I heard it's great for 2-5 year olds! 🌿",
              image: 'https://picsum.photos/seed/playground/800/450',
              likes: 24,
              comments: 8
            },
            {
              author: 'Thomas L.',
              time: '5 hours ago',
              group: 'Montessori At Home',
              content: "Little DIY this morning: autumn-themed sensory bin. The kids loved handling the leaves and pine cones! 🍂🍎",
              images: ['https://picsum.photos/seed/diy1/400/400', 'https://picsum.photos/seed/diy2/400/400'],
              likes: 42,
              comments: 15
            }
          ].map((post, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img className="w-10 h-10 rounded-full object-cover border border-slate-100" src={`https://picsum.photos/seed/post${idx}/100/100`} referrerPolicy="no-referrer" alt="Author" />
                    <div>
                      <p className="font-bold text-slate-900">{post.author}</p>
                      <p className="text-xs text-slate-500">{post.time} • {post.group}</p>
                    </div>
                  </div>
                  <div className="bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-primary/20 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> AI-Moderated
                  </div>
                </div>
                <p className="text-slate-700 mb-4 leading-relaxed font-medium">{post.content}</p>
                {post.image && (
                  <img className="w-full aspect-video object-cover rounded-2xl mb-6 shadow-sm" src={post.image} referrerPolicy="no-referrer" alt="Post" />
                )}
                {post.images && (
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {post.images.map((img, i) => (
                      <img key={i} className="w-full h-48 object-cover rounded-2xl shadow-sm" src={img} referrerPolicy="no-referrer" alt="Post" />
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-8">
                    <button className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors group">
                      <Heart className="w-5 h-5 group-hover:fill-primary" />
                      <span className="text-sm font-bold">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                      <MessageSquare className="w-5 h-5" />
                      <span className="text-sm font-bold">{post.comments}</span>
                    </button>
                  </div>
                  <button className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Sidebar: Groups */}
        <aside className="lg:col-span-3 space-y-8 order-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg">Recommended Groups</h3>
            <button className="text-xs font-bold text-primary hover:underline">See all</button>
          </div>
          <div className="space-y-4">
            {[
              { name: 'Lyon Parents', members: '1.2k', events: '5', image: 'https://picsum.photos/seed/lyon/400/200' },
              { name: 'Montessori At Home', members: '850', events: '2', image: 'https://picsum.photos/seed/montessori/400/200' },
              { name: 'Family Hikes', members: '430', events: 'Next outing', image: 'https://picsum.photos/seed/hike/400/200' }
            ].map((group, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -4 }}
                className="bg-white rounded-[1.5rem] overflow-hidden border border-slate-200 shadow-sm transition-all hover:shadow-xl cursor-pointer"
              >
                <img className="w-full h-24 object-cover" src={group.image} referrerPolicy="no-referrer" alt={group.name} />
                <div className="p-5">
                  <h4 className="font-bold text-sm mb-1">{group.name}</h4>
                  <p className="text-[10px] text-slate-500 mb-4 flex items-center gap-1 uppercase font-bold tracking-wider">
                    <Users className="w-3 h-3" /> {group.members} members • {group.events} events
                  </p>
                  <button className={`w-full py-2.5 font-bold text-xs rounded-xl transition-all ${idx === 0 ? 'bg-primary text-white hover:shadow-lg hover:shadow-primary/30' : 'bg-slate-100 text-slate-600 hover:bg-primary hover:text-white'}`}>
                    Join
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

// --- Page: Marketplace ---

const MarketplacePage = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-xl bg-slate-900 text-white min-h-[340px] flex items-center">
        <div className="absolute inset-0 z-0 opacity-50 bg-center bg-cover" style={{ backgroundImage: "url('https://picsum.photos/seed/toys/1200/400')" }}></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
        <div className="relative z-10 p-10 lg:p-16 max-w-2xl">
          <span className="inline-block bg-primary text-white px-3 py-1 rounded-full text-xs font-bold mb-4 uppercase tracking-wider">New: AI Scan</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">Sell in 60 seconds with AI.</h2>
          <p className="text-lg text-slate-300 mb-8">Take a photo, our AI takes care of the description, price and category. Give toys a second life in one click.</p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white font-bold px-8 py-4 rounded-xl text-lg hover:scale-105 transition-transform flex items-center gap-2 shadow-xl shadow-primary/30">
              <Camera className="w-6 h-6" />
              Scan an item
            </button>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">100% Secure</span>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full lg:w-64 shrink-0 space-y-8">
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">Age</h4>
                <div className="grid grid-cols-2 gap-2">
                  {['0-3 yrs', '4-6 yrs', '7-10 yrs', '12+ yrs'].map((age, i) => (
                    <button key={i} className={`text-xs font-semibold py-2 px-3 rounded-lg border transition-colors ${i === 1 ? 'bg-primary/10 text-primary border-primary' : 'bg-white border-slate-200 hover:border-primary'}`}>
                      {age}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-500 mb-3 uppercase tracking-wider">Condition</h4>
                <div className="space-y-2">
                  {['New with tags', 'Very good condition', 'Good condition'].map((cond, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer">
                      <input checked={i === 1} className="rounded text-primary focus:ring-primary" type="checkbox" onChange={() => {}} />
                      <span className="text-sm">{cond}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="bg-primary/10 p-5 rounded-xl border border-primary/20">
            <Heart className="w-5 h-5 text-primary mb-2" />
            <h4 className="font-bold text-sm mb-1">MAIKID Protection</h4>
            <p className="text-xs text-slate-600 leading-relaxed">Your funds are safe until the package is received.</p>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Verified items nearby</h3>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              Sort by:
              <select className="bg-transparent border-none py-1 focus:ring-0 text-slate-900 font-bold cursor-pointer">
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Nearby</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[
              { name: 'Wooden Construction Set', price: 25, age: '3-5 yrs', location: 'Paris, FR', img: 'https://picsum.photos/seed/wood/400/400' },
              { name: 'Organic Cotton Overalls', price: 15, age: '12 months', location: 'Lyon, FR', img: 'https://picsum.photos/seed/clothes/400/400' },
              { name: 'Red Balance Bike', price: 45, age: '2-4 yrs', location: 'Bordeaux, FR', img: 'https://picsum.photos/seed/bike/400/400' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all"
              >
                <div className="relative aspect-square bg-slate-100 overflow-hidden">
                  <div className="absolute top-3 left-3 z-10 bg-primary/90 backdrop-blur-sm text-white text-[10px] font-black px-2 py-1 rounded flex items-center gap-1 uppercase">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </div>
                  <button className="absolute top-3 right-3 z-10 size-8 flex items-center justify-center bg-white/80 rounded-full hover:bg-white transition-colors">
                    <Heart className="w-4 h-4 text-slate-900" />
                  </button>
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform" src={item.img} referrerPolicy="no-referrer" alt={item.name} />
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-900">
                    {item.age}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-slate-900 truncate">{item.name}</h4>
                    <span className="text-primary font-extrabold text-lg">{item.price}€</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {item.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-6 rounded-full bg-slate-200"></div>
                      <span className="text-xs font-medium">User {idx + 1}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">2h ago</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-8 lg:p-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-extrabold mb-6">Secure Payment & Transaction Protection</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">MAIKID uses an escrow system. Your funds are only released to the seller when you confirm receipt.</p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Secure Funds</h4>
                  <p className="text-sm text-slate-500">The money is kept by MAIKID during the entire transport.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Search className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">QR Code Validation</h4>
                  <p className="text-sm text-slate-500">For hand deliveries, scan the code to release payment instantly.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6 lg:p-10 border border-slate-200 relative overflow-hidden">
            <div className="flex items-center justify-center">
              <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 w-full max-w-[280px]">
                <div className="text-center mb-6">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Confirm transaction</p>
                  <h5 className="font-extrabold text-slate-900">Red Balance Bike</h5>
                </div>
                <div className="bg-slate-100 aspect-square rounded-2xl flex items-center justify-center mb-6">
                  <Search className="w-16 h-16 text-slate-900" />
                </div>
                <button className="w-full bg-primary text-white font-bold py-3 rounded-xl text-sm shadow-lg shadow-primary/20">Scan to confirm</button>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 size-40 bg-primary/20 blur-3xl rounded-full"></div>
            <div className="absolute -top-10 -left-10 size-40 bg-primary/10 blur-3xl rounded-full"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Page: How It Works ---

const HowItWorksPage = () => {
  return (
    <div className="space-y-24">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">How it works?</h2>
        <p className="text-lg text-slate-600">
          Discover how MAIKID simplifies the lives of families, sellers and providers through a simple and secure process.
        </p>
      </div>

      <div className="flex justify-center">
        <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl">
          <button className="px-8 py-3 rounded-xl font-bold text-sm bg-white shadow-sm text-slate-900 transition-all">
            For Parents
          </button>
          <button className="px-8 py-3 rounded-xl font-bold text-sm text-slate-500 hover:text-slate-900 transition-all">
            For Sellers
          </button>
          <button className="px-8 py-3 rounded-xl font-bold text-sm text-slate-500 hover:text-slate-900 transition-all">
            For Providers
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        {[
          { step: 1, title: 'Search', desc: 'Explore thousands of verified items and services for your children according to your needs.', icon: Search },
          { step: 2, title: 'Book', desc: 'Select the items or slots that suit you in a few clicks.', icon: Calendar },
          { step: 3, title: 'Pay', desc: 'Make a 100% secure payment via our trusted platform.', icon: CreditCard },
          { step: 4, title: 'Review', desc: 'Share your experience to help other parents in the community.', icon: Star }
        ].map((item, idx) => (
          <div key={idx} className="relative flex flex-col items-center text-center group">
            <div className="z-10 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mb-8 shadow-lg shadow-primary/20 ring-8 ring-background-light">
              <span className="text-2xl font-black">{item.step}</span>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-transform group-hover:-translate-y-2">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <item.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-white p-12 rounded-3xl border border-slate-100 overflow-hidden relative">
        <div className="relative z-10">
          <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary font-bold text-xs rounded-full mb-6 uppercase tracking-wider">The adventure starts here</span>
          <h3 className="text-4xl font-black mb-6 leading-tight">Ready to simplify your daily life as a parent?</h3>
          <p className="text-lg text-slate-500 mb-10 leading-relaxed">
            Join thousands of families who already use MAIKID to find the best for their children, while saving money and supporting the local economy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-primary text-white px-10 py-4 rounded-xl font-black text-lg hover:shadow-xl hover:shadow-primary/20 transition-all">
              Get started now
            </button>
            <button className="border-2 border-slate-200 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
              Watch demo
            </button>
          </div>
        </div>
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full aspect-square max-w-md rounded-2xl overflow-hidden shadow-2xl rotate-3">
            <img 
              alt="Parent and child" 
              className="object-cover w-full h-full" 
              src="https://picsum.photos/seed/family/600/600"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent mix-blend-overlay"></div>
          </div>
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('landing');

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={page} setPage={setPage} />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {page === 'landing' && <LandingPage setPage={setPage} />}
            {page === 'services' && <ServicesPage />}
            {page === 'community' && <CommunityPage />}
            {page === 'marketplace' && <MarketplacePage />}
            {page === 'how-it-works' && <HowItWorksPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
