"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  Zap,
  Users,
  CheckCircle,
  X,
  Menu,
  Rocket,
  Target,
  Brain,
  TrendingUp,
  Check,
  Star,
  ChevronDown
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const features = [
    {
      icon: <Brain className="w-12 h-12 text-purple-500" />,
      title: "AI-Powered Generation",
      description: "Advanced GPT models create human-like content that resonates with your audience."
    },
    {
      icon: <Target className="w-12 h-12 text-pink-500" />,
      title: "Perfect Targeting",
      description: "Tailor content for specific audiences, platforms, and marketing goals."
    },
    {
      icon: <Rocket className="w-12 h-12 text-blue-500" />,
      title: "Lightning Fast",
      description: "Generate complete campaigns in seconds, not days or weeks."
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$29",
      description: "Perfect for solo marketers and freelancers",
      features: [
        "10,000 words/month",
        "5 projects",
        "Basic templates",
        "Email support",
        "Web dashboard"
      ]
    },
    {
      name: "Pro",
      price: "$79",
      description: "Best for growing marketing teams",
      features: [
        "50,000 words/month",
        "Unlimited projects",
        "Premium templates",
        "Priority support",
        "API access",
        "Team collaboration"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with specific needs",
      features: [
        "Unlimited words",
        "Unlimited projects",
        "Custom templates",
        "Dedicated support",
        "Advanced API",
        "SLA guarantee",
        "Custom integrations"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Marketing Director at TechFlow",
      content: "NexusAI transformed our content creation process. We're producing 3x more content in half the time.",
      avatar: "SM"
    },
    {
      name: "David Chen",
      role: "Founder of GrowthLab",
      content: "The quality of AI-generated copy is incredible. It's like having a senior copywriter on demand.",
      avatar: "DC"
    },
    {
      name: "Emma Rodriguez",
      role: "Social Media Manager",
      content: "Game changer for social media. I can now focus on strategy instead of writing every single post.",
      avatar: "ER"
    }
  ];

  const faqs = [
    {
      question: "How does NexusAI generate content?",
      answer: "NexusAI uses advanced GPT models trained on billions of marketing examples to create high-quality, human-like content tailored to your specific needs."
    },
    {
      question: "Can I customize the tone and style?",
      answer: "Absolutely! You can customize tone, style, length, and target audience for every piece of content you generate."
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! We offer a 14-day free trial with full access to all Pro features. No credit card required."
    },
    {
      question: "What languages are supported?",
      answer: "NexusAI currently supports 25+ languages including English, Spanish, French, German, Chinese, and more."
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? 'glass' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <Sparkles className="w-6 h-6 text-purple-500" />
              <span className="text-xl font-bold gradient-text">NexusAI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-300 hover:text-white transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-300 hover:text-white transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-gray-300 hover:text-white transition-colors">
                Testimonials
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-300 hover:text-white transition-colors">
                FAQ
              </button>
              <button className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all hover:scale-[1.02] transform hover:-translate-y-0.5">
                Login
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="glass-card rounded-xl mx-4 mb-4 p-4 space-y-4">
            <button onClick={() => scrollToSection('features')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-2">
              Features
            </button>
            <button onClick={() => scrollToSection('pricing')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-2">
              Pricing
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-2">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left text-gray-300 hover:text-white transition-colors py-2">
              FAQ
            </button>
            <button className="w-full px-6 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        {/* Purple Glow Orb - Behind the content */}
        <div className="glow-orb top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card mb-8 animate-pulse">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-300">AI-Powered Content Generation</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Generate Marketing Copy{" "}
            <span className="gradient-text">10x Faster</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Transform your marketing with AI automation. Create compelling copy, ads, and social media posts in seconds, not hours.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="group px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all font-semibold text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] transform hover:-translate-y-1 flex items-center space-x-2">
              <span>Start Free Trial</span>
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-lg border-2 border-purple-500/50 hover:border-purple-500 hover:bg-purple-500/10 transition-all font-semibold flex items-center space-x-2 hover:scale-[1.02] transform hover:-translate-y-1 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/30">
              <span>View Demo</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Trusted By */}
          <p className="text-center text-gray-500 text-sm uppercase tracking-wider mb-12">
            Trusted by Modern Marketing Teams
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Stat 1 */}
            <div className="w-full text-center glass-card rounded-2xl p-8 hover:translate-x-2 transform transition-all">
              <Users className="w-10 h-10 text-purple-500 mx-auto mb-4" />
              <div className="text-4xl font-bold gradient-text mb-2">10,000+</div>
              <p className="text-gray-400">Active Users</p>
            </div>

            {/* Stat 2 */}
            <div className="w-full text-center glass-card rounded-2xl p-8 hover:translate-x-2 transform transition-all">
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-4" />
              <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
              <p className="text-gray-400">Uptime</p>
            </div>

            {/* Stat 3 */}
            <div className="w-full text-center glass-card rounded-2xl p-8 hover:translate-x-2 transform transition-all">
              <Zap className="w-10 h-10 text-yellow-500 mx-auto mb-4" />
              <div className="text-4xl font-bold gradient-text mb-2">50M+</div>
              <p className="text-gray-400">Words Generated</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="glow-orb top-1/2 right-0 translate-x-1/2"></div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Powerful <span className="gradient-text">Features</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to supercharge your content marketing
            </p>
          </div>

          {/* Grid Layout - No rows or table structure */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="w-full glass-card p-6 rounded-2xl hover:translate-x-2 transform transition-all"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Simple <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Choose the perfect plan for your needs
            </p>
          </div>

          {/* Pricing Cards - No list structure */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className="w-full glass-card p-6 rounded-2xl hover:translate-x-2 transform transition-all relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-gray-400">/month</span>}
                </div>
                <p className="text-gray-400 mb-8">{plan.description}</p>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all hover:scale-[1.02] transform hover:-translate-y-1 ${plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50'
                    : 'bg-white/5 hover:bg-white/10 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/30'
                    }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="glow-orb top-1/2 left-0 -translate-x-1/2"></div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Loved by <span className="gradient-text">Marketers</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              See what our customers have to say
            </p>
          </div>

          {/* Grid of Cards with Avatar Circles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="w-full glass-card p-6 rounded-2xl hover:translate-x-2 transform transition-all"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-400 mb-6 italic">&quot;{testimonial.content}&quot;</p>
                <div className="flex items-center space-x-3">
                  {/* Placeholder Avatar Circle with Gradient */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need to know
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                  />
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                  <p className="px-6 pb-6 text-gray-400">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="glow-orb top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to <span className="gradient-text">Transform</span> Your Marketing?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of marketers already using NexusAI
          </p>
          <button className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all font-semibold text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] transform hover:-translate-y-1">
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-purple-500" />
            <span className="text-xl font-bold gradient-text">NexusAI</span>
          </div>
          <p className="text-gray-400 mb-4">
            © 2026 NexusAI. All rights reserved.
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
