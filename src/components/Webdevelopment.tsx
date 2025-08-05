// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import Footer from './Footer';
import Navigation from './Navigation';
const App: React.FC = () => {
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  setIsVisible(true);
}, []);
 const portfolio = [
    {
    title: 'E-commerce Platform',
    category: 'Web Design',
    image: 'https://...', // Main image
 
  },
    {
      title: 'Banking Mobile App',
      category: 'Mobile UI/UX',
      image: 'https://readdy.ai/api/search-image?query=Sophisticated%20mobile%20banking%20app%20interface%20design%2C%20clean%20modern%20smartphone%20screen%2C%20financial%20dashboard%2C%20elegant%20typography%2C%20red%20and%20black%20color%20scheme%2C%20professional%20fintech%20design%2C%20minimal%20background&width=400&height=280&seq=banking1&orientation=landscape'
    },
    {
      title: 'Healthcare Dashboard',
      category: 'Web Application',
      image: 'https://readdy.ai/api/search-image?query=Professional%20healthcare%20dashboard%20interface%20design%2C%20medical%20data%20visualization%2C%20clean%20charts%20and%20graphs%2C%20modern%20medical%20UI%2C%20red%20accent%20colors%2C%20white%20clean%20background%2C%20hospital%20management%20system&width=400&height=280&seq=healthcare1&orientation=landscape'
    },
    {
      title: 'Food Delivery App',
      category: 'Mobile Design',
      image: 'https://readdy.ai/api/search-image?query=Elegant%20food%20delivery%20mobile%20app%20interface%2C%20restaurant%20menu%20design%2C%20modern%20food%20ordering%20system%2C%20clean%20white%20background%2C%20red%20brand%20colors%2C%20professional%20mobile%20UI%20design&width=400&height=280&seq=food1&orientation=landscape'
    },
    {
      title: 'SaaS Platform',
      category: 'Web Design',
      image: 'https://readdy.ai/api/search-image?query=Modern%20SaaS%20platform%20dashboard%20design%2C%20business%20analytics%20interface%2C%20clean%20professional%20layout%2C%20red%20and%20black%20gradient%20elements%2C%20minimal%20white%20background%2C%20enterprise%20software%20design&width=400&height=280&seq=saas1&orientation=landscape'
    },
    {
      title: 'Travel Booking',
      category: 'Mobile App',
      image: 'https://readdy.ai/api/search-image?query=Luxury%20travel%20booking%20app%20interface%20design%2C%20vacation%20planning%20mobile%20UI%2C%20elegant%20hotel%20booking%20system%2C%20red%20accent%20colors%2C%20clean%20white%20background%2C%20premium%20travel%20experience&width=400&height=280&seq=travel1&orientation=landscape'
    }
  ];


// Add these styles to your existing styles
const styles = document.createElement('style');
styles.innerHTML = `
  @keyframes fadeInLeft {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes fadeInRight {
    from {
      opacity: 0;
      transform: translateX(20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fadeInLeft {
    animation: fadeInLeft 1s ease-out forwards;
  }

  .animate-fadeInRight {
    animation: fadeInRight 1s ease-out forwards;
  }

  .animate-fadeInUp {
    animation: fadeInUp 1s ease-out forwards;
  }
`;
document.head.appendChild(styles);
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
return (
<div className="min-h-screen  bg-gradient-to-r from-red-600/10 to-black" style={{ minHeight: '1024px' }}>
{/* Hero Section with Animated Gradient */}
<div className="relative overflow-hidden">
<div className="absolute inset-0  to-black animate-pulse"></div>
<div className={`max-w-7xl mx-auto px-6 pt-32 pb-20 relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
<h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
Web <span className="text-red-500">Development</span>
</h1>
<p className="text-xl text-gray-300 max-w-2xl">
Creating powerful, scalable, and innovative web solutions that drive business growth and user engagement.
</p>
</div>
</div>
{/* Features Section */}
<section className="py-20 px-6 bg-gradient-to- from-black to-red-600/10">
<div className="max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
<div className={` p-8 rounded-lg border border-red-500/20 transition-all duration-500 hover:border-red-500/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
<i className="fas fa-code text-red-500 text-3xl mb-4"></i>
<h3 className="text-xl font-bold text-white mb-4">Custom Development</h3>
<p className="text-gray-300">Tailored solutions built with cutting-edge technologies to meet your specific business needs.</p>
</div>
<div className={`bg-gradient-to-br from-black to-red-900/30 p-8 rounded-lg border border-red-500/20 transition-all duration-500 hover:border-red-500/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
<i className="fas fa-mobile-alt text-red-500 text-3xl mb-4"></i>
<h3 className="text-xl font-bold text-white mb-4">Responsive Design</h3>
<p className="text-gray-300">Mobile-first approach ensuring your website looks perfect on all devices.</p>
</div>
<div className={`bg-gradient-to-br from-black to-red-900/30 p-8 rounded-lg border border-red-500/20 transition-all duration-500 hover:border-red-500/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
<i className="fas fa-rocket text-red-500 text-3xl mb-4"></i>
<h3 className="text-xl font-bold text-white mb-4">Performance Optimization</h3>
<p className="text-gray-300">Lightning-fast loading speeds and optimized performance for better user experience.</p>
</div>
</div>
</div>
</section>
{/* Technologies Section */}

 <section className="py-20 px-6bg-gradient-to-r from-black to-red-600/10 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-red-300 bg-clip-text text-transparent">
              <span className="inline-block hover:animate-pulse hover:scale-110 transition-all duration-300 cursor-default">FEATURED PORTFOLIO</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto hover:text-red-200 transition-colors duration-500 cursor-default">
              Showcase of our most impactful UI/UX design projects
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((project, index) => (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl overflow-hidden border border-gray-800 hover:border-red-600/50 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/30 cursor-pointer  'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Animated Border Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600/0 via-red-500/0 to-red-400/0 group-hover:from-red-600/50 group-hover:via-red-500/50 group-hover:to-red-400/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                
                <div className="relative">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}

                      alt={project.title}
                      className="w-full h-48 object-cover object-top group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Animated Overlay Elements */}
                    <div className="absolute top-4 right-4 w-8 h-8 border-2 border-white/0 group-hover:border-white/60 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-spin transition-all duration-500 delay-200"></div>
                    <div className="absolute bottom-4 left-4 w-4 h-4 bg-red-500/0 group-hover:bg-red-500/80 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500 delay-300"></div>
                  </div>

                  <div className="p-6 relative">
                    <span className="text-red-400 text-sm font-semibold mb-2 block group-hover:text-red-300 group-hover:animate-pulse transition-all duration-300">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-red-300 transition-colors duration-300 group-hover:animate-pulse">
                      {project.title}
                    </h3>
                    
                    {/* Animated Underline */}
                    <div className="absolute bottom-6 left-6 right-6 h-0.5 bg-gradient-to-r from-red-500/0 via-red-500/0 to-red-500/0 group-hover:from-red-500/60 group-hover:via-red-400/80 group-hover:to-red-500/60 transition-all duration-500"></div>
                  </div>
                </div>

                {/* Corner Animation Elements */}
                <div className="absolute top-2 left-2 w-3 h-3 bg-red-500/0 group-hover:bg-red-500/60 transform rotate-45 transition-all duration-500 delay-100"></div>
                <div className="absolute bottom-2 right-2 w-2 h-2 bg-red-400/0 group-hover:bg-red-400/70 rounded-full transition-all duration-500 delay-200 group-hover:animate-ping"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:rotate-1 whitespace-nowrap cursor-pointer overflow-hidden">
              <span className="relative z-10">View All Projects</span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
              <div className="absolute top-0 -left-full w-full h-full bg-white/20 transform skew-x-12 group-hover:left-full transition-all duration-700"></div>
            </button>
          </div>
        </div>

        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-10 w-6 h-6 bg-red-500/10 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute bottom-1/3 right-10 w-4 h-4 bg-red-400/15 rounded-full animate-pulse delay-1500"></div>
          <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-red-600/20 rounded-full animate-ping delay-2000"></div>
        </div>
      </section>
{/* Process Section */}
<section className="py-20 px-6">
<div className="max-w-7xl mx-auto">
<h2 className="text-3xl font-bold text-white mb-12 text-center">Our Development Process</h2>
<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
<div className="relative">
<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-6 mx-auto">
<span className="text-white text-xl font-bold">1</span>
</div>
<h3 className="text-xl font-bold text-white mb-4 text-center">Planning</h3>
<p className="text-gray-300 text-center">Detailed project analysis and strategy development</p>
</div>
<div className="relative">
<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-6 mx-auto">
<span className="text-white text-xl font-bold">2</span>
</div>
<h3 className="text-xl font-bold text-white mb-4 text-center">Design</h3>
<p className="text-gray-300 text-center">Creating intuitive and engaging user interfaces</p>
</div>
<div className="relative">
<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-6 mx-auto">
<span className="text-white text-xl font-bold">3</span>
</div>
<h3 className="text-xl font-bold text-white mb-4 text-center">Development</h3>
<p className="text-gray-300 text-center">Clean, efficient code implementation</p>
</div>
<div className="relative">
<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mb-6 mx-auto">
<span className="text-white text-xl font-bold">4</span>
</div>
<h3 className="text-xl font-bold text-white mb-4 text-center">Launch</h3>
<p className="text-gray-300 text-center">Testing and deployment to production</p>
</div>
</div>
</div>
</section>
{/* Navigation */}
<Navigation />
{/* Hero Section */}
<section className="pt-20 pb-16 px-6">
<div className="max-w-7xl mx-auto">
<div className="text-center">
<h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
Transforming Ideas Into
<span className="text-red-500"> Digital Excellence</span>
</h1>
<p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
We deliver cutting-edge digital solutions that drive growth and innovation in the digital landscape.
Our expert team combines creativity with technology to bring your vision to life.
</p>
</div>
</div>
</section>
{/* About Section */}
<section className="py-16 px-6 bg-gradient-to- from-black to-red-600/10 relative">
<div className="max-w-7xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
<div className={`space-y-6 ${isVisible ? 'animate-fadeInLeft' : 'opacity-0'}`}>
<h2 className="text-4xl font-bold text-white">About Our Web Development</h2>
<p className="text-gray-300 text-lg">
We are passionate about creating exceptional web experiences that drive business growth. Our team of expert developers combines creativity with technical expertise to deliver innovative solutions that exceed expectations.
</p>
<div className="space-y-4">
<div className="flex items-center">
<i className="fas fa-check-circle text-red-500 mr-3"></i>
<span className="text-gray-300">Custom-built solutions tailored to your needs</span>
</div>
<div className="flex items-center">
<i className="fas fa-check-circle text-red-500 mr-3"></i>
<span className="text-gray-300">Cutting-edge technologies and best practices</span>
</div>
<div className="flex items-center">
<i className="fas fa-check-circle text-red-500 mr-3"></i>
<span className="text-gray-300">Scalable and future-proof architecture</span>
</div>
</div>
</div>
<div className={`bg-gradient-to-r from-red-500/20 to-black p-8 rounded-lg ${isVisible ? 'animate-fadeInRight' : 'opacity-0'}`}>
<div className="grid grid-cols-2 gap-6">
<div className="text-center">
<div className="text-4xl font-bold text-red-500 mb-2">10+</div>
<div className="text-gray-300">Years Experience</div>
</div>
<div className="text-center">
<div className="text-4xl font-bold text-red-500 mb-2">200+</div>
<div className="text-gray-300">Projects Completed</div>
</div>
<div className="text-center">
<div className="text-4xl font-bold text-red-500 mb-2">50+</div>
<div className="text-gray-300">Team Members</div>
</div>
<div className="text-center">
<div className="text-4xl font-bold text-red-500 mb-2">24/7</div>
<div className="text-gray-300">Support</div>
</div>
</div>
</div>
</div>
</div>
</section>

{/* Happy Clients Section */}
<section className="py-16 px-6 bg-gradient-to-nr from-black to-red-600/10">
<div className="max-w-7xl mx-auto">
<h2 className="text-3xl font-bold text-white text-center mb-12">Happy Clients</h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/* Client Card 1 */}
<div className={`bg-gradient-to-br from-black to-red-900/30 p-8 rounded-lg border border-red-500/20 transform hover:-translate-y-2 transition-all duration-300 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
<div className="flex items-center mb-6">
<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
<i className="fas fa-user text-white text-2xl"></i>
</div>
<div className="ml-4">
<h4 className="text-white font-bold">John Smith</h4>
<p className="text-gray-400">CEO, Tech Solutions</p>
</div>
</div>
<p className="text-gray-300">
"Outstanding web development service! They transformed our vision into a stunning reality. The team's expertise and dedication were exceptional."
</p>
</div>

{/* Client Card 2 */}
<div className={`bg-gradient-to-br from-black to-red-900/30 p-8 rounded-lg border border-red-500/20 transform hover:-translate-y-2 transition-all duration-300 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
<div className="flex items-center mb-6">
<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
<i className="fas fa-user text-white text-2xl"></i>
</div>
<div className="ml-4">
<h4 className="text-white font-bold">Sarah Johnson</h4>
<p className="text-gray-400">Marketing Director</p>
</div>
</div>
<p className="text-gray-300">
"The attention to detail and technical expertise displayed by the team was impressive. Our new website has significantly improved our online presence."
</p>
</div>

{/* Client Card 3 */}
<div className={`bg-gradient-to-br from-black to-red-900/30 p-8 rounded-lg border border-red-500/20 transform hover:-translate-y-2 transition-all duration-300 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
<div className="flex items-center mb-6">
<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
<i className="fas fa-user text-white text-2xl"></i>
</div>
<div className="ml-4">
<h4 className="text-white font-bold">Michael Chen</h4>
<p className="text-gray-400">Startup Founder</p>
</div>
</div>
<p className="text-gray-300">
"Exceptional service from start to finish. They delivered a modern, responsive website that perfectly represents our brand and drives results."
</p>
</div>
</div>
</div>
</section>
{/* Footer */}
<Footer />
</div>
);
};
export default App