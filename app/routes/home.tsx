import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      <style>{`
        .fade-up { animation: fadeUp .8s ease-out both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px);} to { opacity:1; transform: translateY(0);} }
        .float { animation: float 6s ease-in-out infinite; }
        @keyframes float { 0%, 100% { transform: translateY(0);} 50% { transform: translateY(-10px);} }
        .card-hover { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .card-hover:hover { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15); transform: translateY(-4px); }
        .gradient-text { background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .shine { position: relative; overflow: hidden; }
        .shine::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); animation: shine 3s infinite; }
        @keyframes shine { 0% { left: -100%; } 100% { left: 100%; } }
      `}</style>

      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center text-white fade-up">
            <div className="inline-block mb-4 px-4 py-1 bg-blue-500/20 backdrop-blur-sm rounded-full border border-blue-400/30">
              <span className="text-sm font-medium text-blue-200">22+ Years of Excellence</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="block">Hi-Tech Quality</span>
              <span className="block text-blue-400">Solutions</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Delivering true, transparent, and practical quality solutions with deep industry expertise across apparel, textiles, and manufacturing sectors.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#services" className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/40 transform hover:scale-105 transition-all duration-300">
                Explore Services
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              {/* <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 backdrop-blur-sm transition-all duration-300">
                Get in Touch
              </a> */}
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { stat: "22+", label: "Years Experience", desc: "Industry expertise" },
              { stat: "500+", label: "Projects Completed", desc: "Successful deliveries" },
              { stat: "100%", label: "Client Satisfaction", desc: "Trusted partnerships" },
            ].map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 card-hover shine">
                <div className="text-4xl font-bold text-blue-400 mb-2">{item.stat}</div>
                <div className="text-lg font-semibold text-white">{item.label}</div>
                <div className="text-sm text-gray-300 mt-1">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#f9fafb"/>
          </svg>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <section className="mb-20 fade-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-4 px-4 py-1 bg-blue-50 rounded-full">
                <span className="text-sm font-semibold text-blue-700">About Us</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Building Trust Through <span className="gradient-text">Quality Excellence</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>
                  With over 22 years of deep industry experience, we have closely observed the challenges
                  faced by companies and buyers in today's market. Many stakeholders are frustrated due to
                  false commitments in Production, Quality, and Delivery standards.
                </p>
                <p>
                  To address these gaps, we established Hi-Tech Quality Solutions as a one-window service
                  provider. Our mission: deliver true, transparent, and trusted solutions — Theoretically,
                  Logically & Practically.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100">
                  <div className="text-3xl font-bold text-blue-600 mb-2">22+</div>
                  <div className="text-sm font-medium text-gray-700">Years in Industry</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border border-blue-100">
                  <div className="text-3xl font-bold text-blue-600 mb-2">360°</div>
                  <div className="text-sm font-medium text-gray-700">Quality Solutions</div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur-2xl opacity-20"></div>
                <img src="https://www.compliancequest.com/wp-content/uploads/2024/10/quality-assurance-inspection-video.jpg" alt="Quality inspection" className="relative rounded-2xl shadow-2xl object-cover w-full h-96 float" />
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 md:p-14 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Assurance</h3>
              <p className="text-xl text-blue-100 leading-relaxed max-w-4xl">
                We ensure that buyers and companies receive genuine updates, accurate reports, and reliable quality
                assurance to build long-term trust and sustainable business growth.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-1 bg-blue-50 rounded-full">
              <span className="text-sm font-semibold text-blue-700">Industries We Serve</span>
            </div>
            <h3 className="text-4xl font-bold text-gray-900">Sector Expertise</h3>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive quality solutions across multiple manufacturing and textile sectors
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Apparel & Garments", desc: "Complete garment manufacturing quality control" },
              { name: "Textiles & Fabrics", desc: "Fabric quality and testing solutions" },
              { name: "Home Furnishings", desc: "Home textile quality management" },
              { name: "Fashion Accessories", desc: "Accessory manufacturing excellence" },
            ].map((it, idx) => (
              <article key={idx} className="group bg-white p-8 rounded-2xl shadow-lg border border-gray-100 card-hover">
                <div className="inline-flex p-4 bg-blue-50 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-blue-600" viewBox="0 0 24 24" fill="none">
                    <path d="M3 21h18M3 17V8l6-3 6 3v2l6-3v13H3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4 className="font-bold text-xl text-gray-900 mb-2">{it.name}</h4>
                <p className="text-gray-600 leading-relaxed">{it.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-1 bg-blue-50 rounded-full">
              <span className="text-sm font-semibold text-blue-700">Our Methodology</span>
            </div>
            <h3 className="text-4xl font-bold text-gray-900">Three Pillars of Excellence</h3>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Investigation, Verification & Justification — the foundation of our quality assurance process
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Investigation", desc: "Understanding root causes, analyzing operations, and identifying gaps through comprehensive audits and deep-dive analysis.", gradient: "from-blue-500 to-cyan-500" },
              { title: "Verification", desc: "Cross-checking processes, compliance, and efficiency with factual data using industry-standard methodologies.", gradient: "from-indigo-500 to-blue-500" },
              { title: "Justification", desc: "Providing practical, sustainable & cost-effective solutions backed with logical reasoning and proven results.", gradient: "from-purple-500 to-indigo-500" },
            ].map((p, i) => (
              <div key={i} className="group relative bg-white rounded-3xl shadow-xl p-8 card-hover border border-gray-100">
                <div className={`absolute top-0 left-0 w-2 h-24 bg-gradient-to-b ${p.gradient} rounded-tl-3xl rounded-bl-3xl`}></div>
                <div className={`inline-flex p-4 bg-gradient-to-br ${p.gradient} rounded-2xl mb-6 shadow-lg`}>
                  <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none">
                    <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <h4 className="font-bold text-2xl text-gray-900 mb-4">{p.title}</h4>
                <p className="text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-1 bg-blue-50 rounded-full">
              <span className="text-sm font-semibold text-blue-700">What We Offer</span>
            </div>
            <h3 className="text-4xl font-bold text-gray-900">Comprehensive Services</h3>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              End-to-end quality management solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                title: "Factory Assessment & Layout Planning",
                points: ["Complete factory layout review: from outside to inside", "Production & machine set-up layout for maximum efficiency", "Department layout with ergonomic design"],
                img: "https://www.vistable.com/wp-content/uploads/production-building-equipment-layout-planning.webp",
              },
              {
                title: "Productivity & Workforce Optimization",
                points: ["Work handling with less manpower through lean practices", "Four-band working system method", "Process efficiency improvement strategies"],
                img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80",
              },
              {
                title: "Quality & Cost Management",
                points: ["Establishing Quality Management System (QMS)", "Creating a quality & cost-effective working culture", "Continuous improvement programs"],
                img: "https://i.ytimg.com/vi/wi0d3aDsVfs/maxresdefault.jpg",
              },
              {
                title: "Business & Operational Support",
                points: ["Merchandising work culture & status tracking", "Inventory review system to reduce waste", "Supply chain optimization"],
                img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=80",
              },
            ].map((s, i) => (
              <div key={i} className="group bg-white rounded-3xl shadow-xl overflow-hidden card-hover border border-gray-100">
                <div className="relative h-48 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="p-8">
                  <h4 className="font-bold text-2xl text-gray-900 mb-4">{s.title}</h4>
                  <ul className="space-y-3">
                    {s.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-3 text-gray-600">
                        <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-1 bg-blue-50 rounded-full">
              <span className="text-sm font-semibold text-blue-700">Transparent Pricing</span>
            </div>
            <h3 className="text-4xl font-bold text-gray-900">Service Charges</h3>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Flexible man-days based pricing structure designed for your project requirements
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { duration: "1 Week", days: "7 Days", price: "₹15,000" },
              { duration: "2 Weeks", days: "14 Days", price: "₹28,000"},
              { duration: "3 Weeks", days: "21 Days", price: "₹39,000" },
              { duration: "4 Weeks", days: "30 Days", price: "₹48,000" },
            ].map((p, idx) => (
              <div key={idx} className={`bg-white rounded-2xl p-8 text-center shadow-lg card-hover border-2 border-blue-600 relative`}>
                <div className="text-blue-600 font-semibold text-sm mb-2">{p.duration}</div>
                <div className="text-gray-500 text-sm mb-4">{p.days}</div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{p.price}</div>
                <div className="text-sm text-gray-500">+ TA/DA</div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
            <p className="text-sm text-gray-700 text-center">
              <strong>Note:</strong> TA (Travel Allowance) & DA (Daily Allowance) will be charged on actuals as per submitted bills. Taxes (if applicable) will be extra.
            </p>
          </div>
        </section>

        {/* <section id="contact" className="bg-white rounded-3xl p-10 md:p-14 mb-24 shadow-2xl border border-gray-100 fade-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="inline-block mb-4 px-4 py-1 bg-blue-50 rounded-full">
                <span className="text-sm font-semibold text-blue-700">Get Started</span>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-4">Let's Work Together</h3>
              <p className="text-lg text-gray-600 mb-8">Interested in working together? Share a few details and we will get back to you.</p>

              <div className="space-y-4">
                <input className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors" placeholder="Your name" />
                <input className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors" placeholder="Email address" type="email" />
                <textarea className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-600 focus:outline-none transition-colors resize-none" rows={5} placeholder="Tell us about your project"></textarea>
                <button className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-blue-600/30">
                  Send Message
                </button>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <h4 className="font-bold text-xl text-gray-900 mb-6">Contact Information</h4>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-600 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Office Location</h5>
                    <p className="text-gray-600">(Add your address here)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-600 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Email</h5>
                    <p className="text-gray-600">contact@hitechquality.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-600 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-1">Phone</h5>
                    <p className="text-gray-600">+91 (Add number)</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-blue-200">
                <h5 className="font-semibold text-gray-900 mb-2">Important Notes</h5>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>TA & DA charged on actuals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Taxes applicable as per norms</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section> */}
      </main>

      <footer className="bg-gradient-to-br from-slate-900 to-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-2xl font-bold mb-3">Hi-Tech Quality Solutions</h4>
              <p className="text-gray-300">22+ years of excellence in quality management</p>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Quick Links</h5>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Industries</h5>
              <ul className="space-y-2 text-gray-300">
                <li>Apparel & Garments</li>
                <li>Textiles & Fabrics</li>
                <li>Home Furnishings</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Hi-Tech Quality Solutions. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}   