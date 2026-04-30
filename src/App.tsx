/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  MapPin, 
  Clock, 
  Award, 
  ShieldCheck, 
  Users, 
  Globe, 
  Star, 
  ArrowRight, 
  Smartphone, 
  Mail, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Youtube,
  Search
} from 'lucide-react';
import { cn } from './lib/utils';
import { useCountdown } from './hooks/useCountdown';

// --- Types & Data ---

type Difficulty = 'Easy' | 'Moderate' | 'Hard' | 'Easy-Moderate' | 'Moderate-Hard';

interface TrekPackage {
  id: string;
  name: string;
  duration: string;
  difficulty: Difficulty;
  price: string;
  bestTime: string;
  image: string;
  tag?: string;
  category: 'Easy' | 'Moderate' | 'Hard';
}

const packages: TrekPackage[] = [
  {
    id: 'ebc',
    name: 'Everest Base Camp Trek',
    duration: '14 days',
    difficulty: 'Moderate-Hard',
    price: '$1,450',
    bestTime: 'Mar–May, Sep–Nov',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop',
    tag: 'Best Seller',
    category: 'Moderate'
  },
  {
    id: 'annapurna',
    name: 'Annapurna Circuit',
    duration: '18 days',
    difficulty: 'Moderate',
    price: '$1,200',
    bestTime: 'Mar–May, Oct–Nov',
    image: 'https://images.unsplash.com/photo-1582234052327-024345388db4?q=80&w=800&auto=format&fit=crop',
    tag: 'Most Iconic',
    category: 'Moderate'
  },
  {
    id: 'langtang',
    name: 'Langtang Valley Trek',
    duration: '10 days',
    difficulty: 'Moderate',
    price: '$850',
    bestTime: 'Mar–May, Sep–Nov',
    image: 'https://images.unsplash.com/photo-1627962458428-11bc91da0111?q=80&w=800&auto=format&fit=crop',
    category: 'Moderate'
  },
  {
    id: 'manaslu',
    name: 'Manaslu Circuit Trek',
    duration: '16 days',
    difficulty: 'Hard',
    price: '$1,600',
    bestTime: 'Mar–May, Sep–Nov',
    image: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?q=80&w=800&auto=format&fit=crop',
    tag: 'Wild Adventure',
    category: 'Hard'
  },
  {
    id: 'mustang',
    name: 'Upper Mustang Trek',
    duration: '12 days',
    difficulty: 'Moderate',
    price: '$1,800',
    bestTime: 'Mar–Nov',
    image: 'https://images.unsplash.com/photo-1627962458112-8e364687edb7?q=80&w=800&auto=format&fit=crop',
    category: 'Moderate'
  },
  {
    id: 'mardi',
    name: 'Mardi Himal Trek',
    duration: '7 days',
    difficulty: 'Easy-Moderate',
    price: '$650',
    bestTime: 'Year-round',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop',
    category: 'Easy'
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    location: 'London, UK',
    text: "Bodhisatva made our Everest Base Camp dream come true. The guides were incredible and the planning was flawless.",
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 2,
    name: 'James K.',
    location: 'Sydney, Australia',
    text: "I've trekked in Patagonia and the Alps, but nothing compares to trekking the Annapurna Circuit with this team.",
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=james'
  },
  {
    id: 3,
    name: 'Priya S.',
    location: 'Mumbai, India',
    text: "As a solo female traveler, safety was my top concern. Bodhisatva exceeded every expectation.",
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=priya'
  },
  {
    id: 4,
    name: 'Marco R.',
    location: 'Milan, Italy',
    text: "The cultural immersion was the highlight. Staying with local families and learning about Sherpa traditions was life-changing.",
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=marco'
  }
];

const galleryImages = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1527661591475-527312dd65f5?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1533130061792-64b345e4a833?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1454496522485-0a69e32a81f3?q=80&w=800&auto=format&fit=crop'
];

// --- Components ---

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Treks', href: '#treks' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300",
      isScrolled ? "bg-primary shadow-lg py-3" : "bg-transparent py-6"
    )}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center space-x-2 group">
          <div className="relative">
            <span className="text-2xl font-serif font-bold text-white tracking-widest uppercase">
              Bodhisatva
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-white hover:text-accent transition-colors font-medium text-sm tracking-wide uppercase"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-accent text-white px-6 py-2 rounded-full font-bold hover:bg-opacity-90 transition-all transform hover:scale-105"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-primary border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white text-lg font-medium hover:text-accent"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsMenuOpen(false)}
                className="bg-accent text-white py-3 rounded-md font-bold text-center"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TopBanner = () => {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 30);
  const timeLeft = useCountdown(targetDate);

  if (!timeLeft.days && !timeLeft.hours && !timeLeft.minutes && !timeLeft.seconds) return null;

  return (
    <div className="bg-accent text-white py-2 text-center text-sm font-bold z-[60] relative">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center md:space-x-4">
        <span>🏔️ Early Bird Offer: 15% off all treks booked before next month!</span>
        <div className="flex space-x-2 mt-1 md:mt-0 font-mono">
          <span>{timeLeft.days}d</span>:
          <span>{timeLeft.hours}h</span>:
          <span>{timeLeft.minutes}m</span>:
          <span>{timeLeft.seconds}s</span>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-white text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-8xl font-black mb-4 leading-tight uppercase tracking-tighter">
            Awaken Your <br />
            <span className="text-accent underline decoration-4 underline-offset-8">Journey</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl font-light text-white/90">
            Premium guided treks through the heart of the Himalayas since 2012. 
            Experience the spirit of the mountains.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center md:justify-start">
            <a 
              href="#treks" 
              className="bg-accent text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl hover:bg-opacity-90 transition-all transform hover:scale-105"
            >
              Explore Treks
            </a>
            <a 
              href="#contact" 
              className="border-2 border-white text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-white hover:text-primary transition-all"
            >
              Plan Your Trip
            </a>
          </div>
        </motion.div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-10 left-0 w-full z-10 hidden md:block">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center py-6 border-t border-white/20 text-white/80">
            <div className="flex items-center space-x-3">
              <Clock className="text-accent" />
              <span className="font-medium">12+ Years Experience</span>
            </div>
            <div className="flex items-center space-x-3">
              <Users className="text-accent" />
              <span className="font-medium">5,000+ Happy Trekkers</span>
            </div>
            <div className="flex items-center space-x-3">
              <Globe className="text-accent" />
              <span className="font-medium">50+ Routes</span>
            </div>
            <div className="flex items-center space-x-3">
              <Star className="text-accent fill-accent" />
              <span className="font-medium">4.9★ Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white z-10 cursor-pointer"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const Features = () => {
  const cards = [
    {
      title: "Expert Local Guides",
      desc: "Born and raised in the mountains. Our guides are certified NNMGA members with decades of experience.",
      icon: Award
    },
    {
      title: "Small Group Sizes",
      desc: "Maximum 12 trekkers per group for a personal, immersive experience.",
      icon: Users
    },
    {
      title: "Safety First",
      desc: "Satellite phones, first-aid trained staff, emergency evacuation plans, and altitude acclimatization protocols.",
      icon: ShieldCheck
    },
    {
      title: "Responsible Tourism",
      desc: "We give back 5% of every booking to local communities and follow Leave No Trace principles.",
      icon: Globe
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Trek With Us</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-bg-off-white border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <card.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Treks = () => {
  const [filter, setFilter] = useState<'All' | 'Easy' | 'Moderate' | 'Hard'>('All');
  
  const filteredPackages = filter === 'All' 
    ? packages 
    : packages.filter(p => p.category === filter);

  return (
    <section id="treks" className="py-24 bg-bg-off-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Signature Treks</h2>
            <div className="w-20 h-1.5 bg-accent"></div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Easy', 'Moderate', 'Hard'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full font-bold transition-all border-2",
                  filter === cat 
                    ? "bg-primary border-primary text-white" 
                    : "bg-white border-gray-200 text-charcoal hover:border-primary"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredPackages.map((trek) => (
              <motion.div
                key={trek.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all flex flex-col h-full"
              >
                {/* Image */}
                <div className="h-64 relative overflow-hidden">
                  <img 
                    src={trek.image} 
                    alt={trek.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  {trek.tag && (
                    <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                      {trek.tag}
                    </div>
                  )}
                  {/* Urgency Trigger */}
                  {trek.id === 'ebc' && (
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                      Only 4 spots left!
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold flex-1 leading-tight">{trek.name}</h3>
                    <div className={cn(
                      "px-3 py-1 rounded-md text-[10px] font-bold uppercase",
                      trek.category === 'Easy' ? "bg-green-100 text-green-700" :
                      trek.category === 'Moderate' ? "bg-yellow-100 text-yellow-700" :
                      "bg-red-100 text-red-700"
                    )}>
                      {trek.difficulty}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock size={16} />
                      <span>{trek.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <MapPin size={16} />
                      <span>Best: {trek.bestTime.split(',')[0]}</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-gray-100 flex justify-between items-center">
                    <div>
                      <span className="text-gray-400 text-xs block mb-1">Starting from</span>
                      <span className="text-primary text-2xl font-black">{trek.price}</span>
                    </div>
                    <button className="bg-primary text-white p-3 rounded-xl hover:bg-black transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const BookingSteps = () => {
  const steps = [
    { title: "Choose Your Trek", desc: "Browse our routes and pick your dream adventure.", icon: Search },
    { title: "Customize & Book", desc: "Tell us your dates, group size, and preferences. We'll handle the rest.", icon: Smartphone },
    { title: "Trek With Confidence", desc: "Arrive in Kathmandu. We take care of permits, logistics, accommodation, and guides.", icon: CheckCircle2 },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Book Your Trek in 3 Simple Steps</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto"></div>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 hidden lg:block z-0" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-gray-50 shadow-xl flex items-center justify-center mb-8 relative group-hover:border-accent transition-all duration-300">
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <step.icon size={40} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-600 max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">What Our Trekkers Say</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode='wait'>
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-white/10 backdrop-blur-md p-10 md:p-16 rounded-[40px] border border-white/20 text-center"
            >
              <div className="flex justify-center mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-accent fill-accent" size={24} />
                ))}
              </div>
              <p className="text-2xl md:text-3xl font-serif italic mb-10 leading-relaxed">
                "{testimonials[active].text}"
              </p>
              <div className="flex flex-col items-center">
                <img 
                  src={testimonials[active].avatar} 
                  alt={testimonials[active].name}
                  className="w-20 h-20 rounded-full border-4 border-accent mb-4 object-cover"
                />
                <h4 className="text-xl font-bold uppercase">{testimonials[active].name}</h4>
                <p className="text-accent font-medium">{testimonials[active].location}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center mt-10 space-x-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all",
                  active === i ? "bg-accent w-10" : "bg-white/30"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Moments from the Mountains</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto"></div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-3xl"
              onClick={() => setSelectedImg(img)}
            >
              <img 
                src={img} 
                alt={`Himalayas ${idx}`} 
                className="w-full h-auto rounded-3xl shadow-xl transition-all group-hover:brightness-75"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white p-4 rounded-full text-primary">
                  <Search size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6"
          >
            <button className="absolute top-10 right-10 text-white hover:text-accent">
              <X size={40} />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src={selectedImg} 
              className="max-w-full max-h-[80vh] rounded-xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const About = () => {
  return (
    <section className="py-24 bg-bg-off-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent rounded-full opacity-20 blur-3xl animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop" 
              alt="Bodhisatva Team" 
              className="rounded-[60px] shadow-2xl relative z-10 w-full"
            />
            <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[30px] shadow-xl z-20 hidden md:block">
              <p className="text-4xl font-black text-primary leading-none">12+</p>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-2">Years on the trails</p>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none uppercase">The Bodhisatva Story</h2>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                Founded in 2012 by a team of passionate mountaineers and cultural enthusiasts, Bodhisatva was born from a simple belief — that trekking in the Himalayas should be <strong>transformative, not transactional.</strong>
              </p>
              <p>
                We are a Nepal Tourism Board licensed operator (License #8271), members of TAAN, and NMA certified. Every trek we design balances adventure with mindfulness, pushing your limits while honoring the mountains and the communities that call them home.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-all">
                Meet Our Team
              </button>
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-2 border-white object-cover" />
                ))}
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold text-xs border-2 border-white">+14</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { 
      q: "Do I need prior trekking experience?", 
      a: "While helpful, it depends on the trek. Easy-Moderate treks like Mardi Himal are perfect for beginners with reasonable fitness. Harder treks like Everest Base Camp or Manaslu require better stamina and some experience at high altitudes." 
    },
    { 
      q: "What's included in the trek price?", 
      a: "Our packages typically include all airport transfers, domestic flights (where applicable), luxury or teahouse accommodation, 3 meals a day during the trek, licensed guides and porters, trekking permits, and a welcome/farewell dinner in Kathmandu." 
    },
    { 
      q: "How do I prepare physically for a trek?", 
      a: "We recommend starting cardio training at least 3 months prior. Focus on hiking with a loaded backpack, stair climbing, and strength training for legs. Consistency is key to building the endurance needed for 5-8 hours of daily walking." 
    },
    { 
      q: "What about altitude sickness?", 
      a: "Safety is our priority. We design itineraries with built-in acclimatization days. Our guides are trained to recognize AMS symptoms and carry pulse oximeters and first-aid kits. We also provide emergency satellite communication if needed." 
    },
    { 
      q: "Can I customize the itinerary?", 
      a: "Absolutely. We specialize in custom-tailored adventures. Whether you want to extend your stay, add a cultural tour in Kathmandu, or include a helicopter return from Base Camp, we can modify any itinerary to suit your preferences." 
    },
    { 
      q: "What's your cancellation policy?", 
      a: "We offer flexible booking options. Cancellations made 30 days or more before the start date receive a full refund minus an administrative fee. For shorter notice, we offer future trip credits. Full details are in our Terms & Conditions." 
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-bold">{faq.q}</span>
                <ChevronDown className={cn("transition-transform duration-300", openIdx === idx && "rotate-180")} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-gray-50/50"
                  >
                    <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info Side */}
          <div className="w-full lg:w-1/2 text-white">
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase">Ready to Answer the <span className="text-accent">Call</span> of the Mountains?</h2>
            <p className="text-xl text-white/80 mb-12 max-w-lg">
              Let's plan your perfect Himalayan adventure together. Our experts are standing by to handle everything.
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-white/60 text-sm uppercase font-bold tracking-widest">Email Us</p>
                  <p className="text-xl font-bold">info@bodhisatva.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-white/60 text-sm uppercase font-bold tracking-widest">Call or WhatsApp</p>
                  <p className="text-xl font-bold">+977-9801XXXXXX</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-white/60 text-sm uppercase font-bold tracking-widest">Global HQ</p>
                  <p className="text-xl font-bold">Thamel, Kathmandu, Nepal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white p-8 md:p-12 rounded-[50px] shadow-2xl"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Full Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent transition-all" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Trek Interest</label>
                    <select className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent transition-all">
                      <option>Select a Trek</option>
                      {packages.map(p => <option key={p.id}>{p.name}</option>)}
                      <option>Custom Itinerary</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Group Size</label>
                    <input type="number" min="1" placeholder="1" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Message</label>
                  <textarea rows={4} placeholder="I'm interested in..." className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-accent transition-all resize-none" />
                </div>

                <button className="w-full bg-accent text-white py-6 rounded-2xl font-black text-xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
                  Start My Adventure
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div>
            <span className="text-3xl font-serif font-bold text-white tracking-widest uppercase mb-6 block">Bodhisatva</span>
            <p className="text-gray-400 leading-relaxed mb-8">
              Transformative Himalayan experiences since 2012. We believe every mountain has a lesson and every summit a story.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <div className="flex flex-col space-y-4 text-gray-400">
              <a href="#home" className="hover:text-accent transition-colors">Home</a>
              <a href="#treks" className="hover:text-accent transition-colors">Treks</a>
              <a href="#about" className="hover:text-accent transition-colors">About Us</a>
              <a href="#gallery" className="hover:text-accent transition-colors">Gallery</a>
              <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Popular Treks</h4>
            <div className="flex flex-col space-y-4 text-gray-400">
              {packages.slice(0, 5).map(p => (
                <a key={p.id} href="#treks" className="hover:text-accent transition-colors">{p.name}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Contact Info</h4>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-accent shrink-0" />
                <span>JP Road 43, Thamel, Kathmandu, Nepal</span>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={20} className="text-accent shrink-0" />
                <span>adventures@bodhisatva.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <Phone size={20} className="text-accent shrink-0" />
                <span>+977 1 441XXXX</span>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5 text-xs text-white/40">
                <p>License: #8271-NTB</p>
                <p>TAAN MEMBER: 1290-A</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© 2026 Bodhisatva Adventures Pvt. Ltd. | All Rights Reserved</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !localStorage.getItem('exit_intent_shown')) {
        setShow(true);
        localStorage.setItem('exit_intent_shown', 'true');
      }
    };
    document.addEventListener('mouseleave', handleMouseOut);
    return () => document.removeEventListener('mouseleave', handleMouseOut);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-white rounded-[40px] max-w-xl w-full p-10 md:p-16 relative overflow-hidden text-center"
          >
            <button 
              onClick={() => setShow(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-black"
            >
              <X size={24} />
            </button>
            
            <div className="absolute top-0 left-0 w-full h-2 bg-accent" />
            
            <span className="text-secondary font-black text-6xl block mb-6 leading-none">Wait!</span>
            <h3 className="text-2xl font-bold mb-4">Get 10% off your first trek.</h3>
            <p className="text-gray-600 mb-10">
              Enter your email and we'll send you an exclusive discount code for your first booking.
            </p>
            
            <div className="flex flex-col space-y-4">
              <input 
                type="email" 
                placeholder="your@email.com" 
                className="w-full px-6 py-4 bg-gray-100 rounded-xl focus:outline-none focus:border-accent border border-transparent"
              />
              <button className="bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-black transition-all">
                Send My Discount
              </button>
            </div>
            
            <p className="mt-8 text-xs text-gray-400">
              *Limited time offer. Can be used for any trek in 2026.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/9779801XXXXXX" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-10 right-10 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce"
    >
      <MessageCircle size={32} />
    </a>
  );
};

export default function App() {
  return (
    <div className="relative">
      <TopBanner />
      <Nav />
      <main>
        <Hero />
        <Features />
        <Treks />
        <BookingSteps />
        <Testimonials />
        <Gallery />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      
      {/* Conversion Overlays */}
      <ExitIntentPopup />
      <WhatsAppButton />
      
      {/* Back to top if needed, using the nav structure */}
    </div>
  );
}
