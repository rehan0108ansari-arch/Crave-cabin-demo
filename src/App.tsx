import {useEffect, useState} from 'react';
import {
  ArrowUpRight,
  Clock,
  IndianRupee,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Smile,
  Star,
  Utensils,
  X,
} from 'lucide-react';
import {DishIllustration} from './components/DishIllustration';
import {Reveal} from './components/Reveal';
import {
  BUSINESS,
  IMAGES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from './data/restaurant';

const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Menu', href: '#menu'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Location & Hours', href: '#location'},
  {label: 'Contact', href: '#contact'},
] as const;

const HIGHLIGHTS = [
  {
    title: 'All You Can Eat',
    detail: 'Generous spreads made for unhurried sharing.',
    icon: Utensils,
    accent: 'text-[#C4541C]',
    iconBg: 'bg-[#C4541C]/10',
  },
  {
    title: 'Vegetarian Options',
    detail: 'Freshly prepared veg starters, burgers, wraps, and mains.',
    icon: Leaf,
    accent: 'text-[#2F5233]',
    iconBg: 'bg-[#2F5233]/10',
  },
  {
    title: "Kids' Menu",
    detail: 'Approachable, mild favourites younger diners enjoy.',
    icon: Smile,
    accent: 'text-[#C4541C]',
    iconBg: 'bg-[#C4541C]/10',
  },
  {
    title: BUSINESS.priceRange,
    detail: 'Everyday comfort food without stretching your budget.',
    icon: IndianRupee,
    accent: 'text-[#2B211D]',
    iconBg: 'bg-[#2B211D]/8',
  },
] as const;

function getMapsEmbedSrc(): string {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const query = `${BUSINESS.name}, ${BUSINESS.address}`;
  if (apiKey && apiKey.trim().length > 0) {
    const params = new URLSearchParams({
      key: apiKey.trim(),
      q: query,
      zoom: '16',
      language: 'en',
      region: 'IN',
      solution_id: 'gmp_mcp_codeassist_v1_aistudio',
    });
    return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}

export default function App() {
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Starters');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    if (!menuDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuDrawerOpen]);

  const handleNavClick = (href: string) => {
    setMenuDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);
  const mapSrc = getMapsEmbedSrc();

  return (
    <div id="top" className="min-h-screen bg-[#FAF6F0] text-[#2B211D] flex flex-col">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* 1. Sticky Header */}
      <header className="sticky top-0 z-30 h-14 sm:h-16 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#2B211D]/10">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#2B211D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C] rounded-md"
          >
            {BUSINESS.name}
          </a>

          <button
            type="button"
            onClick={() => setMenuDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuDrawerOpen}
            className="min-h-[48px] min-w-[48px] px-3 -mr-2 inline-flex items-center justify-center gap-2 rounded-full text-[#2B211D] hover:bg-[#2B211D]/5 active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C]"
          >
            <span className="hidden sm:inline text-sm font-medium tracking-wide">Menu</span>
            <Menu className="w-6 h-6" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* Full-Screen Navigation Menu */}
      {menuDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#FAF6F0] text-[#2B211D] flex flex-col justify-between overflow-y-auto"
        >
          <div className="h-14 sm:h-16 px-4 sm:px-6 lg:px-8 border-b border-[#2B211D]/10 flex items-center justify-between max-w-6xl w-full mx-auto shrink-0">
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
              {BUSINESS.name}
            </span>
            <button
              type="button"
              onClick={() => setMenuDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="min-h-[48px] min-w-[48px] px-3 -mr-2 inline-flex items-center justify-center gap-2 rounded-full text-[#2B211D] hover:bg-[#2B211D]/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C]"
            >
              <span className="hidden sm:inline text-sm font-medium">Close</span>
              <X className="w-6 h-6" strokeWidth={1.8} />
            </button>
          </div>

          <nav
            aria-label="Full screen navigation"
            className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-center gap-2"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="min-h-[52px] py-2 border-b border-[#2B211D]/10 flex items-center justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C] rounded-md"
              >
                <span className="font-display text-2xl sm:text-4xl font-medium text-[#2B211D] group-hover:text-[#C4541C] transition-colors">
                  {link.label}
                </span>
                <span className="text-xs font-medium tabular-nums text-[#5C4D46]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-4 border-t border-[#2B211D]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#5C4D46] max-w-md leading-relaxed">
              {BUSINESS.address}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="min-h-[48px] px-5 rounded-full border border-[#2B211D]/20 text-sm font-semibold text-[#2B211D] inline-flex items-center gap-2 hover:bg-[#2B211D]/5 transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 rounded-full bg-[#C4541C] text-[#FAF6F0] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#A84414] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* 2. Hero */}
        <section aria-label="Introduction" className="relative bg-[#2B211D] overflow-hidden">
          <img
            src={IMAGES.hero}
            alt="Wooden dining table at Crave Cabin laid out with burgers, loaded fries, grilled wraps, and citrus mocktails"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E1613]/92 via-[#1E1613]/60 to-[#1E1613]/35"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] py-14 sm:py-20 flex flex-col justify-end">
            <div className="max-w-2xl">
              <p className="text-sm sm:text-base font-medium tracking-wide text-[#F3D5BE] mb-3">
                Mumbra, Thane
              </p>
              <h1 className="font-display text-[clamp(2.35rem,5.4vw,4.15rem)] font-semibold leading-[1.08] tracking-tight text-[#FAF6F0] text-balance">
                Good food. Good company. All you can eat.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#FAF6F0]/90 leading-relaxed max-w-xl">
                Warm burgers, loaded fries, wraps, and chilled mocktails on Moulana Azad Road — casual dining built for sharing at {BUSINESS.priceRange}.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href="#menu"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#menu');
                  }}
                  className="min-h-[48px] px-7 py-3 rounded-full bg-[#C4541C] hover:bg-[#A84414] text-[#FAF6F0] text-sm sm:text-base font-semibold inline-flex items-center justify-center transition-all shadow-[0_8px_24px_rgba(196,84,28,0.3)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6F0]"
                >
                  View Menu
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-7 py-3 rounded-full border border-[#FAF6F0]/45 bg-[#2B211D]/55 hover:bg-[#2B211D]/80 backdrop-blur-sm text-[#FAF6F0] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6F0]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Highlights Strip */}
        <section aria-label="Restaurant highlights" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <div className="h-full rounded-[20px] border border-[#2B211D]/10 bg-white p-5 sm:p-6 shadow-[0_6px_24px_rgba(43,33,29,0.04)] flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-[14px] ${item.iconBg} ${item.accent} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.9} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-sans text-base font-semibold text-[#2B211D] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm text-[#5C4D46] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 4. About */}
        <section id="about" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#2B211D]/10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#C4541C] mb-2">About Crave Cabin</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#2B211D] text-balance">
                  Your neighbourhood table for unhurried meals.
                </h2>
                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5C4D46]">
                  <span>{BUSINESS.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{BUSINESS.hoursStatus}, closes {BUSINESS.closesAt}</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#5C4D46] leading-[1.7] max-w-2xl">
                <p>
                  Crave Cabin is built around a simple idea: good food tastes even better when there is plenty to pass around the table. From crisp starters and stacked burgers to comforting mains and chilled coolers, every plate is made to bring families and friends together without a heavy bill.
                </p>
                <p>
                  Whether you are dropping by after work, bringing the kids for an easy weekend dinner, or ordering late-evening favourites with friends in Mumbra, our dining room stays warm, relaxed, and welcoming until 11:30 PM.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 5. Menu */}
        <section id="menu" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#2B211D]/10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-medium text-[#C4541C] mb-2">Sample Menu</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#2B211D] text-balance">
                  Fresh off the grill and kitchen counter.
                </h2>
              </div>
              <p className="text-sm text-[#5C4D46] tabular-nums">
                {BUSINESS.priceRange}
              </p>
            </div>

            {/* Pill-style category tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 mb-8"
            >
              {MENU_CATEGORIES.map((category) => {
                const selected = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[48px] px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C] ${
                      selected
                        ? 'bg-[#C4541C] text-[#FAF6F0] shadow-[0_6px_18px_rgba(196,84,28,0.22)]'
                        : 'bg-white border border-[#2B211D]/12 text-[#2B211D] hover:border-[#C4541C]/50 hover:text-[#C4541C]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Menu Item Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[20px] overflow-hidden border border-[#2B211D]/10 bg-white shadow-[0_6px_24px_rgba(43,33,29,0.05)] flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full bg-[#EFE3D3] overflow-hidden relative">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : item.artType ? (
                      <DishIllustration artType={item.artType} />
                    ) : null}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold text-[#2B211D] leading-snug">
                          {item.name}
                        </h3>
                        {item.isVeg && (
                          <span
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#2F5233] shrink-0 pt-1"
                            title="Vegetarian option"
                          >
                            <Leaf className="w-3.5 h-3.5" strokeWidth={2} />
                            <span>Veg</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-[#5C4D46] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#2B211D]/8 flex items-center justify-between">
                      <span className="text-xs text-[#5C4D46]">{item.category}</span>
                      <span className="text-base font-semibold tabular-nums text-[#C4541C]">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 text-xs sm:text-sm text-[#5C4D46]">
              Sample menu. Final menu and prices to be confirmed.
            </p>
          </Reveal>
        </section>

        {/* 6. Gallery */}
        <section id="gallery" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#2B211D]/10">
          <Reveal>
            <div className="max-w-xl mb-8">
              <p className="text-sm font-medium text-[#C4541C] mb-2">Inside Crave Cabin</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#2B211D] text-balance">
                Warm lighting, wooden tables, and plates made to share.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {/* Large Image */}
              <div className="md:col-span-7 md:row-span-2 rounded-[22px] overflow-hidden border border-[#2B211D]/10 bg-[#EFE3D3] shadow-[0_8px_28px_rgba(43,33,29,0.06)] min-h-[260px] sm:min-h-[340px]">
                <img
                  src={IMAGES.galleryInterior}
                  alt="Warm oak wooden tables, booth seating, pendant lights, and indoor plants inside Crave Cabin"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>

              {/* Smaller Image 1 */}
              <div className="md:col-span-5 aspect-[4/3] rounded-[22px] overflow-hidden border border-[#2B211D]/10 bg-[#EFE3D3] shadow-[0_8px_28px_rgba(43,33,29,0.06)]">
                <img
                  src={IMAGES.galleryFriends}
                  alt="Friends sharing sliders, appetizers, dips, and chilled fruit coolers across a wooden table"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>

              {/* Smaller Image 2 */}
              <div className="md:col-span-5 aspect-[4/3] rounded-[22px] overflow-hidden border border-[#2B211D]/10 bg-[#EFE3D3] shadow-[0_8px_28px_rgba(43,33,29,0.06)]">
                <img
                  src={IMAGES.galleryDessert}
                  alt="Warm chocolate skillet brownie topped with melting vanilla ice cream and roasted hazelnuts"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>
          </Reveal>
        </section>

        {/* 7. Reviews */}
        <section id="reviews" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#2B211D]/10">
          <Reveal>
            <div className="rounded-[24px] border border-[#2B211D]/10 bg-white p-6 sm:p-10 shadow-[0_8px_30px_rgba(43,33,29,0.05)] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-1.5 text-[#C4541C]" aria-label="4.4 out of 5 stars">
                  {[0, 1, 2, 3].map((idx) => (
                    <Star key={idx} className="w-5 h-5 fill-[#C4541C] text-[#C4541C]" />
                  ))}
                  <Star className="w-5 h-5 fill-[#C4541C]/45 text-[#C4541C]" />
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2B211D] tabular-nums">
                  {BUSINESS.rating} on Google — {BUSINESS.reviewCount} reviews
                </h2>
                <p className="text-sm sm:text-base text-[#5C4D46] leading-relaxed">
                  See honest feedback and photos shared by guests who have dined with us in Mumbra.
                </p>
              </div>

              <a
                href={BUSINESS.googleReviewsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3 rounded-full border border-[#2B211D]/20 bg-[#FAF6F0] hover:bg-[#2B211D] hover:text-[#FAF6F0] text-sm sm:text-base font-semibold text-[#2B211D] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C]"
              >
                <span>Read reviews on Google</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </section>

        {/* 8. Location and Hours */}
        <section id="location" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#2B211D]/10">
          <Reveal>
            <div className="mb-8">
              <p className="text-sm font-medium text-[#C4541C] mb-2">Visit Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#2B211D] text-balance">
                Location &amp; Hours
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-[24px] border border-[#2B211D]/10 bg-white p-6 sm:p-8 shadow-[0_8px_30px_rgba(43,33,29,0.05)] flex flex-col justify-between gap-6">
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#2F5233] shrink-0 mt-0.5" strokeWidth={1.9} />
                    <div>
                      <p className="text-xs font-medium text-[#5C4D46]">Hours</p>
                      <p className="mt-1 text-base sm:text-lg font-semibold text-[#2F5233]">
                        {BUSINESS.hoursStatus}, closes {BUSINESS.closesAt}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#2B211D]/10 flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#C4541C] shrink-0 mt-0.5" strokeWidth={1.9} />
                    <div>
                      <p className="text-xs font-medium text-[#5C4D46]">Address</p>
                      <p className="mt-1 text-sm sm:text-base text-[#2B211D] leading-relaxed">
                        {BUSINESS.address}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={BUSINESS.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-full bg-[#C4541C] hover:bg-[#A84414] text-[#FAF6F0] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C]"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>

              <div className="lg:col-span-7 rounded-[24px] overflow-hidden border border-[#2B211D]/10 bg-[#EFE3D3] shadow-[0_8px_30px_rgba(43,33,29,0.05)] min-h-[300px] sm:min-h-[360px]">
                <iframe
                  title="Google Map showing Crave Cabin in Mumbra, Thane"
                  src={mapSrc}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full min-h-[300px] sm:min-h-[360px] border-0"
                />
              </div>
            </div>
          </Reveal>
        </section>

        {/* 9. Contact */}
        <section id="contact" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-[#2B211D]/10">
          <Reveal>
            <div className="rounded-[24px] border border-[#2B211D]/10 bg-[#F4EDE3] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[#C4541C] mb-2">Get in Touch</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#2B211D] text-balance">
                  Hungry now or planning a table?
                </h2>
                <p className="mt-3 text-base text-[#5C4D46] leading-relaxed">
                  Call us directly or message on WhatsApp at{' '}
                  <span className="font-semibold text-[#2B211D] tabular-nums">
                    {BUSINESS.phoneDisplay}
                  </span>{' '}
                  for quick orders, group tables, or directions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
                <a
                  href={BUSINESS.phoneHref}
                  className="min-h-[52px] px-7 py-3.5 rounded-full border border-[#2B211D]/20 bg-white hover:bg-[#2B211D] hover:text-[#FAF6F0] text-[#2B211D] text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4541C]"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] px-7 py-3.5 rounded-full bg-[#2F5233] hover:bg-[#244127] text-[#FAF6F0] text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors shadow-[0_8px_22px_rgba(47,82,51,0.22)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5233]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className="bg-[#2B211D] text-[#FAF6F0] pt-14 pb-28 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FAF6F0]/15">
            <div className="md:col-span-5 space-y-3">
              <a href="#top" className="font-display text-2xl font-semibold tracking-tight text-[#FAF6F0]">
                {BUSINESS.name}
              </a>
              <p className="text-sm text-[#FAF6F0]/75 leading-relaxed max-w-sm">
                {BUSINESS.address}
              </p>
              <p className="text-sm text-[#FAF6F0]/85 tabular-nums">
                {BUSINESS.phoneDisplay} · {BUSINESS.hoursStatus}, closes {BUSINESS.closesAt}
              </p>
            </div>

            <div className="md:col-span-7 flex flex-col sm:flex-row sm:justify-end gap-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FAF6F0]/60 mb-3">
                  Explore
                </p>
                <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-[#FAF6F0]/80 hover:text-[#FAF6F0] transition-colors inline-flex items-center min-h-[36px]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF6F0]/65">
            <p>© 2026 {BUSINESS.name}. All rights reserved.</p>
            <p>{BUSINESS.type} · Mumbra, Thane</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={BUSINESS.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order or chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 min-h-[48px] px-4 sm:px-5 rounded-full bg-[#2F5233] hover:bg-[#244127] text-[#FAF6F0] text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(43,33,29,0.28)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6F0]"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
