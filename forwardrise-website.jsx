import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Star, Menu, X } from 'lucide-react';

export default function ForwardRiseWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const projects = [
    {
      title: "TechVenture Capital",
      category: "Finance",
      type: "Platform Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
    },
    {
      title: "HealthPlus Network",
      category: "Healthcare",
      type: "Digital Strategy",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
    },
    {
      title: "GreenFuture Initiative",
      category: "Sustainability",
      type: "Brand Identity",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop"
    },
    {
      title: "EduConnect Platform",
      category: "Education",
      type: "Web Application",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
    }
  ];

  const services = [
    "Digital Strategy",
    "Brand Development",
    "Web & Mobile Apps",
    "Data Analytics",
    "Growth Marketing",
    "Innovation Consulting",
    "UX/UI Design",
    "Cloud Solutions"
  ];

  const testimonials = [
    {
      company: "TechCorp",
      text: "ForwardRise transformed our digital presence completely. Their strategic approach and creative execution exceeded all expectations.",
      logo: "TC"
    },
    {
      company: "InnovateLabs",
      text: "Working with ForwardRise was a game-changer. They brought fresh perspectives and delivered outstanding results.",
      logo: "IL"
    },
    {
      company: "GlobalVentures",
      text: "The team at ForwardRise combines technical excellence with creative vision. Truly a partnership built on trust.",
      logo: "GV"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@300;400;600;700;800&family=Inter:wght@300;400;500&display=swap');
        
        * {
          font-family: 'Bricolage Grotesque', sans-serif;
        }
        
        .body-text {
          font-family: 'Inter', sans-serif;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .marquee {
          animation: marquee 30s linear infinite;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .hover-lift {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .hover-lift:hover {
          transform: translateY(-8px);
        }

        .grain {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          opacity: 0.03;
          background-image: url('data:image/svg+xml,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noise)"/></svg>');
          z-index: 9999;
        }

        .glow-text {
          text-shadow: 0 0 40px rgba(16, 185, 129, 0.3);
        }

        .project-card {
          position: relative;
          overflow: hidden;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(6, 78, 59, 0.1) 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .project-card:hover::before {
          opacity: 1;
        }

        .service-tag {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .service-tag:hover {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          transform: scale(1.05);
        }
      `}</style>

      {/* Grain texture overlay */}
      <div className="grain" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            Forward<span className="text-[#10b981]">Rise</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#work" className="text-sm hover:text-[#10b981] transition-colors">Our Work</a>
            <a href="#services" className="text-sm hover:text-[#10b981] transition-colors">Services</a>
            <a href="#approach" className="text-sm hover:text-[#10b981] transition-colors">Approach</a>
            <a href="#contact" className="text-sm hover:text-[#10b981] transition-colors">Contact</a>
            <button className="bg-[#10b981] text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#059669] transition-all hover:scale-105">
              Start a Project
            </button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#0A0A0A] border-t border-white/5 px-6 py-8">
            <div className="flex flex-col gap-6">
              <a href="#work" className="text-lg">Our Work</a>
              <a href="#services" className="text-lg">Services</a>
              <a href="#approach" className="text-lg">Approach</a>
              <a href="#contact" className="text-lg">Contact</a>
              <button className="bg-[#10b981] text-black px-6 py-3 rounded-full font-semibold mt-4">
                Start a Project
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-10"
            style={{
              background: 'radial-gradient(circle, #10b981 0%, transparent 70%)',
              filter: 'blur(100px)',
              transform: `translateY(${scrollY * 0.3}px)`
            }}
          />
          <div 
            className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full opacity-10"
            style={{
              background: 'radial-gradient(circle, #059669 0%, transparent 70%)',
              filter: 'blur(100px)',
              transform: `translateY(${scrollY * -0.2}px)`
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-[#10b981]/10 border border-[#10b981]/20 rounded-full text-[#10b981] text-sm font-medium fade-in-up">
            ✦ Welcome to the Future
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight fade-in-up" style={{animationDelay: '0.1s'}}>
            We Build<br />
            <span className="glow-text">Digital Excellence</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto body-text fade-in-up" style={{animationDelay: '0.2s'}}>
            ForwardRise creates innovative digital solutions that blend cutting-edge technology, 
            creative design, and strategic thinking to propel businesses forward.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-up" style={{animationDelay: '0.3s'}}>
            <button className="group bg-[#10b981] text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-[#059669] transition-all flex items-center gap-2 hover:gap-4">
              Explore Our Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            
            <button className="flex items-center gap-3 px-8 py-4 border border-white/20 rounded-full hover:border-[#10b981] transition-all group">
              <div className="w-12 h-12 rounded-full bg-[#10b981] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={20} className="text-black fill-black ml-0.5" />
              </div>
              <span className="font-semibold">Watch Showreel</span>
            </button>
          </div>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <div className="border-y border-white/10 py-6 overflow-hidden bg-[#10b981]/5">
        <div className="flex gap-12 marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              {services.map((service, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-2xl font-bold tracking-wide">{service}</span>
                  <span className="text-[#10b981] text-2xl">✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section className="py-32 px-6" id="approach">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                20 Years of Digital Innovation
              </h2>
              <p className="text-xl text-gray-400 mb-6 body-text">
                Since 2004, ForwardRise has been at the forefront of digital transformation, 
                helping businesses navigate the ever-evolving landscape of technology and design.
              </p>
              <p className="text-xl text-gray-400 body-text">
                Our methodology combines strategic insight, creative excellence, and technical 
                mastery to deliver solutions that don't just meet expectations—they exceed them.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { title: "Discovery", desc: "Deep-dive into your ecosystem" },
                { title: "Strategy", desc: "Craft the perfect roadmap" },
                { title: "Design", desc: "Create stunning experiences" },
                { title: "Development", desc: "Build with precision" },
                { title: "Launch", desc: "Deploy and optimize" },
                { title: "Growth", desc: "Continuous evolution" }
              ].map((phase, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/5 hover:border-[#10b981]/30 bg-white/[0.02] hover:bg-[#10b981]/5 transition-all cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 flex items-center justify-center font-bold text-[#10b981] group-hover:scale-110 transition-transform">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{phase.title}</h3>
                    <p className="text-gray-500 text-sm body-text">{phase.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent to-[#10b981]/5" id="services">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Our Expertise</h2>
            <p className="text-xl text-gray-400 body-text">
              Comprehensive services to elevate your business
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="service-tag p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#10b981]/50 text-center cursor-pointer"
                style={{animationDelay: `${idx * 0.05}s`}}
              >
                <p className="font-semibold text-lg">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-32 px-6" id="work">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Featured Work</h2>
            <p className="text-xl text-gray-400 body-text">
              Projects that pushed boundaries and delivered results
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="project-card group cursor-pointer rounded-2xl overflow-hidden border border-white/10 hover-lift"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-sm text-gray-500 body-text">{project.category}</span>
                    <span className="text-[#10b981]">✦</span>
                    <span className="text-sm text-gray-500 body-text">{project.type}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-[#10b981] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[#10b981] font-semibold mt-4">
                    View Project
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 border border-white/20 rounded-full hover:border-[#10b981] hover:bg-[#10b981]/10 transition-all font-semibold">
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-[#10b981]/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "300+", label: "Projects Delivered" },
              { number: "30+", label: "Awards Won" },
              { number: "20", label: "Years Experience" },
              { number: "98%", label: "Client Satisfaction" }
            ].map((stat, idx) => (
              <div key={idx} className="p-8">
                <div className="text-6xl font-bold text-[#10b981] mb-4">{stat.number}</div>
                <div className="text-gray-400 body-text">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">Trusted by Industry Leaders</h2>
          
          <div className="relative min-h-[300px] flex items-center justify-center">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-all duration-500 ${
                  idx === activeTestimonial ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full bg-[#10b981]/20 border-2 border-[#10b981] flex items-center justify-center text-2xl font-bold mb-8">
                    {testimonial.logo}
                  </div>
                  <p className="text-2xl md:text-3xl mb-8 leading-relaxed body-text">
                    "{testimonial.text}"
                  </p>
                  <p className="text-[#10b981] font-semibold text-lg">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === activeTestimonial ? 'bg-[#10b981] w-8' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6" id="contact">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Ready to Build<br />
            Something <span className="text-[#10b981]">Amazing?</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 body-text">
            Let's discuss your project and create something extraordinary together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#10b981] text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-[#059669] transition-all hover:scale-105">
              Start Your Project
            </button>
            <button className="px-10 py-5 border border-white/20 rounded-full hover:border-[#10b981] transition-all font-semibold">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="text-3xl font-bold mb-4">
                Forward<span className="text-[#10b981]">Rise</span>
              </div>
              <p className="text-gray-500 body-text mb-6">
                Creating digital solutions that blend creativity, technology, and strategic excellence.
              </p>
              <div className="flex gap-4">
                {['LinkedIn', 'Twitter', 'Instagram', 'Behance'].map((social, idx) => (
                  <a 
                    key={idx}
                    href="#" 
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#10b981] hover:bg-[#10b981]/10 transition-all"
                  >
                    <span className="text-xs font-semibold">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-3 text-gray-500 body-text">
                <li><a href="#" className="hover:text-[#10b981] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#10b981] transition-colors">Our Team</a></li>
                <li><a href="#" className="hover:text-[#10b981] transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-[#10b981] transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="space-y-3 text-gray-500 body-text">
                <li><a href="#" className="hover:text-[#10b981] transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-[#10b981] transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-[#10b981] transition-colors">Insights</a></li>
                <li><a href="#" className="hover:text-[#10b981] transition-colors">Newsletter</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 body-text">
            <p>© 2026 ForwardRise. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#10b981] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#10b981] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#10b981] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
