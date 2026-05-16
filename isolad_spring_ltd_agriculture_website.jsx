export default function IsoladSpringWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* Desktop Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-green-800">
              Isolad Spring Ltd
            </h1>
            <p className="text-sm text-gray-500">RC: 7501130</p>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-gray-700 font-medium">
            <a href="#about" className="hover:text-green-700 transition-colors">
              About
            </a>
            <a href="#products" className="hover:text-green-700 transition-colors">
              Products
            </a>
            <a href="#services" className="hover:text-green-700 transition-colors">
              Services
            </a>
            <a href="#contact" className="hover:text-green-700 transition-colors">
              Contact
            </a>
          </nav>

          <button className="hidden lg:block px-6 py-3 rounded-2xl bg-green-700 text-white font-semibold shadow-lg hover:bg-green-800 transition-colors">
            Get In Touch
          </button>
        </div>
      </header>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-600 text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm tracking-wide mb-6">
              RC: 7501130 • Registered in Nigeria
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Premium Agricultural Products From Nigeria
            </h1>

            <p className="text-lg lg:text-xl text-green-100 leading-relaxed mb-8 max-w-2xl">
              Isolad Spring Ltd is a trusted agricultural company specializing in high-quality sesame seeds, guinea corn, ginger, tomatoes, and cucumber distribution across local and global markets.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-2xl bg-white text-green-900 font-semibold shadow-xl hover:scale-105 transition-transform">
                Explore Products
              </button>

              <button className="px-8 py-4 rounded-2xl border border-white/30 backdrop-blur bg-white/10 hover:bg-white/20 transition">
                Contact Us
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1502741338009-cac2772e18bc?q=80&w=1974&auto=format&fit=crop"
              alt="Sesame Seeds"
              className="rounded-3xl h-72 w-full object-cover shadow-2xl"
            />

            <img
              src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=1974&auto=format&fit=crop"
              alt="Fresh Tomatoes"
              className="rounded-3xl h-72 w-full object-cover shadow-2xl mt-12"
            />

            <img
              src="https://images.unsplash.com/photo-1582515073490-39981397c445?q=80&w=1974&auto=format&fit=crop"
              alt="Ginger"
              className="rounded-3xl h-72 w-full object-cover shadow-2xl -mt-10"
            />

            <img
              src="https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop"
              alt="Agricultural Farm"
              className="rounded-3xl h-72 w-full object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1974&auto=format&fit=crop"
              alt="Agriculture"
              className="rounded-[32px] shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

          <div>
            <span className="text-green-700 font-semibold uppercase tracking-widest">
              About Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-8 leading-tight">
              Delivering Quality Agricultural Produce With Excellence
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Isolad Spring Ltd is a registered private limited company in Nigeria owned by Sodiq Oladimeji Isiaq. Since our registration on 17th May 2024, we have continued to provide premium agricultural products to both local and international markets.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Our strength lies in sourcing the best agricultural products available in the market while maintaining competitive pricing and top nutritional quality.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              <div className="p-6 rounded-3xl bg-green-50 border border-green-100">
                <h3 className="font-bold text-2xl text-green-800 mb-2">High Quality</h3>
                <p className="text-gray-600">
                  Premium sesame seeds and carefully selected agricultural produce.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-green-50 border border-green-100">
                <h3 className="font-bold text-2xl text-green-800 mb-2">Global Vision</h3>
                <p className="text-gray-600">
                  Expanding beyond local markets to serve international buyers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-green-700 font-semibold uppercase tracking-widest">
              Our Products
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Agricultural Products We Supply
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              We specialize in sourcing, cultivating, and distributing premium agricultural produce across Nigeria and beyond.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Sesame Seeds',
                image:
                  'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=1974&auto=format&fit=crop',
                desc: 'Nutritional and export-quality sesame seeds at competitive prices.',
              },
              {
                title: 'Guinea Corn',
                image:
                  'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1974&auto=format&fit=crop',
                desc: 'Carefully sourced guinea corn for local and industrial use.',
              },
              {
                title: 'Ginger',
                image:
                  'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=1974&auto=format&fit=crop',
                desc: 'Fresh and healthy ginger supplied to trusted buyers and distributors.',
              },
              {
                title: 'Tomatoes & Cucumber',
                image:
                  'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=1974&auto=format&fit=crop',
                desc: 'Large-scale cultivation and distribution of fresh farm produce.',
              },
            ].map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-[28px] overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{product.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="services" className="py-24 bg-green-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="uppercase tracking-widest text-green-200 font-semibold">
              Why Choose Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-4">
              Trusted Agricultural Partner
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Reliable Supply',
                desc: 'We maintain consistent supply chains for all our agricultural products.',
              },
              {
                title: 'Affordable Pricing',
                desc: 'Top quality products offered at highly competitive market prices.',
              },
              {
                title: 'Large Scale Farming',
                desc: 'We cultivate tomatoes and cucumbers on large-scale farmland for distribution.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 rounded-[28px] bg-white/10 backdrop-blur border border-white/10"
              >
                <div className="text-5xl font-bold text-green-300 mb-6">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-green-100 leading-relaxed text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-green-700 font-semibold uppercase tracking-widest">
              Contact Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold mt-4 mb-8">
              Let's Build Strong Agricultural Partnerships
            </h2>

            <div className="space-y-6 text-lg">
              <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                <h3 className="font-bold text-xl mb-2">Company Name</h3>
                <p className="text-gray-600">Isolad Spring Ltd</p>
              </div>

              <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                <h3 className="font-bold text-xl mb-2">Business Address</h3>
                <p className="text-gray-600">
                  33 Iyaka Road, Kafur, Katsina State, Nigeria.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                <h3 className="font-bold text-xl mb-2">Registration Number</h3>
                <p className="text-gray-600">RC: 7501130</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-700 to-green-900 text-white rounded-[36px] p-10 shadow-2xl">
            <h3 className="text-3xl font-bold mb-6">
              Ready To Work With Us?
            </h3>

            <p className="text-green-100 text-lg leading-relaxed mb-8">
              We are committed to supplying quality agricultural produce to distributors, wholesalers, exporters, and buyers across different markets.
            </p>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 placeholder:text-green-100 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 placeholder:text-green-100 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 placeholder:text-green-100 outline-none"
              ></textarea>

              <button className="w-full py-4 rounded-2xl bg-white text-green-900 font-bold text-lg hover:scale-[1.02] transition-transform">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between gap-6 items-center">
          <div>
            <h2 className="text-2xl font-bold">Isolad Spring Ltd</h2>
            <p className="text-gray-400 mt-2">
              Premium Agricultural Produce Supplier in Nigeria.
            </p>
          </div>

          <div className="text-gray-400 text-center lg:text-right">
            <p>33 Iyaka Road, Kafur, Katsina State, Nigeria</p>
            <p className="mt-2">© 2026 Isolad Spring Ltd. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
