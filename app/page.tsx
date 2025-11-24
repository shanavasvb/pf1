
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { 
  FaInstagram, 
  FaLinkedin, 
  FaYoutube, 
  FaBars, 
  FaTimes, 
  FaArrowUp,
  FaPinterest,
  FaGlobe
} from 'react-icons/fa';
import Lightbox from 'yet-another-react-lightbox';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'yet-another-react-lightbox/styles.css';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onSubmit = (data: any) => {
    console.log('Form data:', data);
    alert('Thank you for reaching out! I will get back to you soon.');
    reset();
  };

  const navItems = ['Home', 'About', 'Experience', 'Collaborations', 'Portfolio', 'Films', 'Contact'];

  const portfolioImages = [
    { src: 'app/assets/2.jpeg', alt: 'Model shot 1' },
    { src: 'app/assets/3.jpeg', alt: 'Model shot 2' },
    { src: 'app/assets/4.jpeg', alt: 'Model shot 3' },
    { src: 'app/assets/1.jpeg', alt: 'Model shot 4' },
    { src: 'app/assets/5.jpeg', alt: 'Model shot 5' },
    { src: 'app/assets/6.jpeg', alt: 'Model shot 6' },
  ];

  const collaborations = [
    {
      name: 'Lulu Wedding Utsav',
      description: 'Partnered with Lulu for their grand Wedding Utsav celebration.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600'
    },
    {
      name: 'Naturals Salon',
      description: 'Worked with Naturals Salon to deliver impactful content in the beauty and grooming space.',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600'
    },
    {
      name: 'Instax India',
      description: 'Created a festive collaboration with Instax on the theme "Messy Onam Sadhya".',
      image: 'https://images.unsplash.com/photo-1526413232644-8a40f03cc03b?w=600'
    },
    {
      name: 'Lapinoz Pizza India',
      description: 'Associated with La Pino\'z India to bring their chessy delights alive on social media.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600'
    },
    {
      name: 'Iha Designs',
      description: 'Teamed up with IHA designs to craft visuals that celebrate fashion and individuality.',
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea0f50e5?w=600'
    },
    {
      name: 'Goloco BLR',
      description: 'Created engaging digital content for Goloco.blr celebrating food and lifestyle moments.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600'
    },
  ];

  const films = [
    {
      title: 'Love at First Date',
      description: 'Lead role in short film with over 5 lakh+ views',
      thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600',
      type: 'Short Film'
    },
    {
      title: 'Bhool - Music Video',
      description: 'Featured in this emotional music video',
      thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600',
      type: 'Music Video'
    },
    {
      title: 'Movieman Studios Interview',
      description: 'Film interviews and discussions',
      thumbnail: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600',
      type: 'Interview'
    },
    {
      title: 'Bali Vlog',
      description: 'Travel vlog showcasing the beauty of Bali',
      thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600',
      type: 'YouTube Vlog'
    },
  ];

  return (
    <div className="bg-background text-text-primary font-sans">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-background/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 sm:py-6">
            <button
              onClick={() => scrollToSection('home')}
              className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-text-primary hover:text-accent transition-colors"
            >
              Shyama
            </button>

            <div className="hidden lg:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm uppercase tracking-widest text-text-secondary hover:text-accent transition-colors relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                </button>
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-2xl text-text-primary"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-background border-t border-accent-light"
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block w-full text-left text-lg uppercase tracking-widest text-text-secondary hover:text-accent transition-colors py-2"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center py-20 sm:py-28 md:py-32 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="text-xs sm:text-sm uppercase tracking-[0.3em] text-text-secondary mb-4 sm:mb-6">
                Social Media Manager · Content Creator · Model
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
                Shyama
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-text-secondary mb-8 sm:mb-10 font-light">
                Creative Digital Storyteller & Influencer
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="px-8 py-4 bg-accent text-white uppercase text-sm tracking-widest hover:bg-accent/90 transition-colors"
                >
                  View Portfolio
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 border-2 border-accent text-accent uppercase text-sm tracking-widest hover:bg-accent hover:text-white transition-all"
                >
                  Work With Me
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none">
                <div className="absolute inset-0 bg-accent-light/30 translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6" />
                <img
                  src="app/assets/1.jpeg"
                  alt="Shyama"
                  className="relative w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-10 sm:py-14 md:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
          >
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8">
                About Me
              </h2>
              <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-lg text-text-secondary">
                <p>
                  Hi, I'm Shyama — a model, content creator, and social media manager passionate about creating 
                  visuals that connect. I've worked on campaigns, collaborations, and short films, always aiming 
                  to bring creativity and authenticity into every project.
                </p>
                <p>
                  My journey spans diverse shoots with multiple brands and photographers, from traditional to 
                  contemporary attire. I've explored a wide range of looks and aesthetics, bringing versatility, 
                  creativity, and professionalism to every frame.
                </p>
                <div className="border-l-4 border-accent pl-6 py-4 my-8 italic text-base sm:text-lg md:text-xl">
                  "Blending creativity, strategy, and storytelling to shape digital experiences."
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="aspect-[3/4]"
              >
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400"
                  alt="About Shyama 1"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="aspect-[3/4] mt-8"
              >
                <img
                  src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400"
                  alt="About Shyama 2"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-10 sm:py-14 md:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12 lg:mb-16 text-center"
          >
            Work Experience
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-accent-light p-6 sm:p-8 hover:shadow-xl hover:border-accent transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2">Angross Gifts</h3>
                  <p className="text-sm uppercase tracking-wider text-accent">Social Media Manager</p>
                </div>
                <div className="flex gap-2 text-accent">
                  <FaInstagram />
                  <FaYoutube />
                  <FaPinterest />
                  <FaGlobe />
                </div>
              </div>
              <ul className="space-y-3 text-sm sm:text-base text-text-secondary">
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Managed and optimized social media platforms including YouTube, Pinterest, Instagram, and the brand's website to enhance online presence and engagement</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Created and curated compelling content, including videos, graphics, and written posts, tailored to the brand's audience and objectives</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Produced high-quality video presentations and ASMR videos to elevate brand storytelling and engagement</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-accent-light p-6 sm:p-8 hover:shadow-xl hover:border-accent transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2">Denzo Fashion</h3>
                  <p className="text-sm uppercase tracking-wider text-accent">Social Media Manager</p>
                </div>
                <div className="flex gap-2 text-accent">
                  <FaInstagram />
                </div>
              </div>
              <ul className="space-y-3 text-sm sm:text-base text-text-secondary">
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Create and manage original, engaging content tailored to each platform's audience and format</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Collaborate with marketing, sales, and product development teams to align social media efforts with overall business objectives</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Stay updated with the latest trends, tools, and algorithm changes in social media</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Develop and implement effective social media strategies across all platforms</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Collaborations Section */}
      <section id="collaborations" className="py-10 sm:py-14 md:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12 lg:mb-16 text-center"
          >
            Brand Collaborations
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {collaborations.map((collab, index) => (
              <motion.div
                key={collab.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden mb-4">
                  <img
                    src={collab.image}
                    alt={collab.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <div className="text-center text-white">
                      <h3 className="font-serif text-lg sm:text-xl mb-2">{collab.name}</h3>
                      <p className="text-xs sm:text-sm">{collab.description}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-center">{collab.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modeling Portfolio Section */}
      <section id="portfolio" className="py-10 sm:py-14 md:py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Modeling Portfolio
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-text-secondary max-w-3xl mx-auto">
              My modeling journey spans diverse shoots with multiple brands and photographers, from traditional 
              to contemporary attire. I've explored a wide range of looks and aesthetics, bringing versatility, 
              creativity, and professionalism to every frame.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {portfolioImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="aspect-[3/4] cursor-pointer group overflow-hidden"
                onClick={() => {
                  setLightboxIndex(index);
                  setLightboxOpen(true);
                }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Films & Digital Media Section */}
      <section id="films" className="py-10 sm:py-14 md:py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Films & Digital Media
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-text-secondary max-w-3xl mx-auto">
              I have worked across diverse on-screen projects, including playing the lead in the short film 
              Love at First Date, which garnered over 5 lakh+ views, featuring in the music video Bhool, 
              and conducting multiple interviews with Movieman Studios. In addition, I run my own YouTube 
              channel, where I manage the complete content pipeline—from ideation and scripting to production 
              and promotion.
            </p>
          </motion.div>

          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1.1}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3.5 },
              1536: { slidesPerView: 4 },
            }}
            className="!pb-12"
          >
            {films.map((film, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-video overflow-hidden mb-4">
                    <img
                      src={film.thumbnail}
                      alt={film.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="text-xs uppercase tracking-wider text-accent mb-2">{film.type}</div>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold mb-2">{film.title}</h3>
                  <p className="text-sm text-text-secondary">{film.description}</p>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-10 sm:py-14 md:py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Let's Create Together
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-text-secondary">
              I'm always excited to collaborate with brands and creators on campaigns, social media projects, 
              and creative ventures. Let's bring your vision to life!
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <input
                  {...register('name', { required: 'Name is required' })}
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-accent-light focus:border-accent outline-none transition-colors text-sm sm:text-base"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message as string}</p>
                )}
              </div>
              <div>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-accent-light focus:border-accent outline-none transition-colors text-sm sm:text-base"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message as string}</p>
                )}
              </div>
            </div>

            <div>
              <input
                {...register('company')}
                type="text"
                placeholder="Brand / Company (Optional)"
                className="w-full px-4 py-3 border border-accent-light focus:border-accent outline-none transition-colors text-sm sm:text-base"
              />
            </div>

            <div>
              <textarea
                {...register('message', { required: 'Message is required' })}
                rows={6}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 border border-accent-light focus:border-accent outline-none transition-colors resize-none text-sm sm:text-base"
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message.message as string}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-accent text-white uppercase text-sm tracking-widest hover:bg-accent/90 transition-colors"
            >
              Send Message
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-6 mt-12"
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center border-2 border-accent text-accent hover:bg-accent hover:text-white transition-all text-xl"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center border-2 border-accent text-accent hover:bg-accent hover:text-white transition-all text-xl"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center border-2 border-accent text-accent hover:bg-accent hover:text-white transition-all text-xl"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-primary text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm sm:text-base">© 2024 Shyama. All rights reserved.</p>
          <p className="text-xs sm:text-sm text-gray-400 mt-2">
            Social Media Manager · Content Creator · Model · Digital Influencer
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:bg-accent/90 transition-colors z-40"
            aria-label="Scroll to top"
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={portfolioImages}
      />
    </div>
  );
}