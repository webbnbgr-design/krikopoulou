import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { 
  Scale, 
  ShieldCheck, 
  Briefcase, 
  MapPin, 
  Phone, 
  Mail, 
  Smartphone,
  ExternalLink,
  ChevronRight,
  Award,
  BookOpen,
  Newspaper
} from 'lucide-react';
import { cn } from './lib/utils';

const SectionHeading = ({ children, subtitle, className }: { children: ReactNode, subtitle?: string, className?: string }) => (
  <div className={cn("mb-12 text-center", className)}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-display text-burgundy mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-warm-grey font-serif italic text-lg max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="h-1 bg-gold mx-auto mt-6"
    />
  </div>
);

const ExpertiseCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="p-8 bg-white/40 backdrop-blur-sm border border-burgundy/5 hover:border-burgundy/20 transition-all duration-500 group"
  >
    <div className="w-12 h-12 bg-burgundy/5 flex items-center justify-center mb-6 group-hover:bg-burgundy group-hover:text-white transition-colors duration-500">
      <Icon className="w-6 h-6" />
    </div>
    <h3 className="text-xl font-display mb-4 text-ink">{title}</h3>
    <p className="text-warm-grey leading-relaxed font-serif">
      {description}
    </p>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-burgundy selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-paper/90 backdrop-blur-sm border-bottom border-burgundy/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-display text-xl tracking-widest text-burgundy">ΜΑΡΙΑ Μ. ΚΡΙΚΟΠΟΥΛΟΥ</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-warm-grey font-sans">Δικηγόρος παρ' Αρείω Πάγω</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 font-sans text-xs uppercase tracking-widest">
            <a href="#expertise" className="hover:text-burgundy transition-colors">Υπηρεσίες</a>
            <a href="#profile" className="hover:text-burgundy transition-colors">Προφίλ</a>
            <a href="#press" className="hover:text-burgundy transition-colors">Media</a>
            <a href="#contact" className="px-5 py-2 border border-burgundy text-burgundy hover:bg-burgundy hover:text-white transition-all duration-300">
              Επικοινωνια
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center overflow-hidden bg-burgundy-dark">
          {/* Background Overlay */}
          <div className="absolute inset-0 opacity-50">
            <img 
              src="https://images.unsplash.com/photo-1621274403997-37aae184f494?q=80&w=2070&auto=format&fit=crop" 
              alt="Rhodes Mandraki" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy-dark via-burgundy-dark/80 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-7xl font-display text-white mb-6 leading-[1.1] text-balance">
                  Υψηλού Επιπέδου Νομικές Υπηρεσίες
                </h1>
                <p className="text-xl md:text-2xl text-paper/80 font-serif italic mb-10 leading-relaxed">
                  Με επαγγελματισμό, εχεμύθεια και δυναμισμό. <br className="hidden md:block" />
                  Εξειδίκευση στο Ποινικό, Αστικό και Εμπορικό Δίκαιο.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="#contact" 
                    className="inline-flex items-center justify-center px-8 py-4 bg-gold text-white font-sans text-sm uppercase tracking-widest hover:bg-white hover:text-burgundy transition-all duration-300 group"
                  >
                    Αμεση Επικοινωνια
                    <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <div className="flex items-center space-x-4 px-6 py-4 border border-white/20 text-white/90 font-sans text-xs uppercase tracking-widest">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Μανδράκι, Ρόδος</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Vertical Text */}
          <div className="absolute right-10 bottom-20 hidden lg:block">
            <span className="[writing-mode:vertical-rl] rotate-180 text-white/20 font-display text-6xl tracking-tighter select-none">
              DIGNITY & STRENGTH
            </span>
          </div>
        </section>

        {/* Expertise Section */}
        <section id="expertise" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading subtitle="Εξειδικευμένη νομική υποστήριξη σε κάθε στάδιο της δικαστικής διαδικασίας.">
              Τομείς Εξειδίκευσης
            </SectionHeading>
            
            <div className="grid md:grid-cols-3 gap-8">
              <ExpertiseCard 
                icon={ShieldCheck}
                title="Ποινικό Δίκαιο"
                description="Δυναμική εκπροσώπηση και υπεράσπιση σε ποινικές υποθέσεις υψηλού ενδιαφέροντος. Εξειδίκευση σε εγκλήματα κατά της ζωής, της ιδιοκτησίας και οικονομικά εγκλήματα."
                delay={0.1}
              />
              <ExpertiseCard 
                icon={Scale}
                title="Αστικό & Εμπορικό"
                description="Στρατηγικές λύσεις για ιδιώτες και επιχειρήσεις. Οικογενειακό, Κληρονομικό, Ενοχικό δίκαιο και εξειδικευμένες εμπορικές συμβάσεις."
                delay={0.2}
              />
              <ExpertiseCard 
                icon={Briefcase}
                title="Διοικητικό Δίκαιο"
                description="Διαμεσολάβηση και δικαστική προστασία έναντι του Δημοσίου. Χειρισμός υποθέσεων ενώπιον των Διοικητικών Δικαστηρίων και του Συμβουλίου της Επικρατείας."
                delay={0.3}
              />
            </div>
          </div>
        </section>

        {/* Profile Section */}
        <section id="profile" className="py-24 border-y border-burgundy/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative aspect-[4/5] bg-burgundy/5 overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1453723490680-8b012842964e?q=80&w=2070&auto=format&fit=crop" 
                  alt="Modern Legal Architecture" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 border-[20px] border-white/10" />
              </motion.div>
              
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.3em] text-gold mb-4 block">Η Ταυτότητά μας</span>
                <h2 className="text-4xl font-display text-burgundy mb-8">Μαρία Μ. Κρικοπούλου</h2>
                <div className="space-y-6 text-warm-grey font-serif text-lg leading-relaxed">
                  <p>
                    Με πολυετή παρουσία στη Ρόδο από το 1994, η Μαρία Μ. Κρικοπούλου αποτελεί μια από τις πλέον έμπειρες και μάχιμες νομικές προσωπικότητες του νησιού. 
                  </p>
                  <p>
                    Ως Δικηγόρος παρ' Αρείω Πάγω, συνδυάζει την ακαδημαϊκή κατάρτιση (Νομική Σχολή & ΤΕΦΑΑ) με την πρακτική εμπειρία σε σύνθετες νομικές υποθέσεις που απαιτούν στρατηγική σκέψη και αποφασιστικότητα.
                  </p>
                  <div className="grid grid-cols-2 gap-8 pt-8 border-t border-burgundy/10">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <Award className="w-5 h-5 text-gold" />
                        <span className="font-display text-ink">Εμπειρία</span>
                      </div>
                      <p className="text-sm">30+ Έτη Μάχιμης Δικηγορίας</p>
                    </div>
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <BookOpen className="w-5 h-5 text-gold" />
                        <span className="font-display text-ink">Κατάρτιση</span>
                      </div>
                      <p className="text-sm">Νομική & ΤΕΦΑΑ</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Press Section */}
        <section id="press" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading subtitle="Χειρισμός υποθέσεων που απασχόλησαν την επικαιρότητα και παρουσία στα ΜΜΕ.">
              Press & Media
            </SectionHeading>
            
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex space-x-6 p-8 bg-white/40 backdrop-blur-sm border-l-4 border-burgundy"
              >
                <Newspaper className="w-12 h-12 text-burgundy flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-display mb-3">Κοινωνική Αναγνώριση</h3>
                  <p className="text-warm-grey font-serif">
                    Εξειδικευμένη ενότητα για την παρουσία στα ΜΜΕ και τον χειρισμό υποθέσεων υψηλού προφίλ που απασχόλησαν την τοπική και εθνική επικαιρότητα.
                  </p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex space-x-6 p-8 bg-white/40 backdrop-blur-sm border-l-4 border-gold"
              >
                <ExternalLink className="w-12 h-12 text-gold flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-display mb-3">Νομική Αρθρογραφία</h3>
                  <p className="text-warm-grey font-serif">
                    Συμμετοχή σε νομικά συνέδρια και δημοσιεύσεις σε επιστημονικά περιοδικά, ενισχύοντας τη συνεχή ενημέρωση στις εξελίξεις της νομολογίας.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 border-t border-burgundy/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1">
                <h2 className="text-4xl font-display text-burgundy mb-6">Επικοινωνία</h2>
                <p className="text-warm-grey font-serif text-lg mb-8">
                  Το γραφείο μας βρίσκεται στην καρδιά της Ρόδου, στο Μανδράκι. Είμαστε στη διάθεσή σας για οποιαδήποτε νομική συμβουλή.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <span className="block font-display text-ink">Διεύθυνση</span>
                      <span className="text-warm-grey font-serif">Νικολάου Πλαστήρα 15, Μανδράκι, 85100, Ρόδος</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <span className="block font-display text-ink">Τηλέφωνο Γραφείου</span>
                      <a href="tel:2241023108" className="text-warm-grey font-serif hover:text-burgundy transition-colors">22410 23108</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Smartphone className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <span className="block font-display text-ink">Κινητό Τηλέφωνο</span>
                      <a href="tel:6944795695" className="text-warm-grey font-serif hover:text-burgundy transition-colors">6944 795695</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <span className="block font-display text-ink">Email</span>
                      <a href="mailto:mariakrikopulu@yahoo.gr" className="text-warm-grey font-serif hover:text-burgundy transition-colors">mariakrikopulu@yahoo.gr</a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2 h-[500px] bg-paper border border-burgundy/10 overflow-hidden relative group">
                {/* Map Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center bg-paper">
                  <div className="text-center p-8">
                    <MapPin className="w-12 h-12 text-burgundy mx-auto mb-4 opacity-50" />
                    <p className="font-display text-xl text-ink mb-2">Νικολάου Πλαστήρα 15, Ρόδος</p>
                    <p className="text-warm-grey font-serif mb-6">Το γραφείο μας βρίσκεται στο Μανδράκι, έναντι των Δικαστηρίων.</p>
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=Νικολάου+Πλαστήρα+15+Μανδράκι+Ρόδος" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 bg-burgundy text-white font-sans text-xs uppercase tracking-widest hover:bg-burgundy-dark transition-colors"
                    >
                      Ανοιγμα στους Χαρτες
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ink text-paper py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-end">
            <div>
              <div className="flex flex-col mb-8">
                <span className="font-display text-2xl tracking-widest text-white">ΜΑΡΙΑ Μ. ΚΡΙΚΟΠΟΥΛΟΥ</span>
                <span className="text-xs uppercase tracking-[0.2em] text-gold font-sans">Δικηγόρος παρ' Αρείω Πάγω</span>
              </div>
              <p className="text-paper/60 font-serif max-w-md leading-relaxed">
                Παροχή νομικών υπηρεσιών υψηλού επιπέδου με έμφαση στην προστασία των δικαιωμάτων του πολίτη και την αποτελεσματική εκπροσώπηση ενώπιον των δικαστικών αρχών.
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-xs uppercase tracking-widest text-paper/40 font-sans mb-4">
                © {new Date().getFullYear()} Maria M. Krikopoulou. All rights reserved.
              </p>
              <div className="flex md:justify-end space-x-6 text-xs uppercase tracking-widest font-sans text-paper/60">
                <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-gold transition-colors">Legal Notice</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
