import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp, BarChart3, Wallet, PieChart, Shield, Bell,
  ArrowRight, CheckCircle, Star, Zap, Target, Sparkles, IndianRupee
} from 'lucide-react';
import { ToastContainer } from '../components/ui/Toast';

const features = [
  { icon: Wallet, title: 'Expense Tracking', desc: 'Log every transaction instantly with smart categories', color: 'from-primary-500 to-primary-700' },
  { icon: Target, title: 'Budget Manager', desc: 'Set limits per category and get alerts before you overspend', color: 'from-accent-500 to-teal-600' },
  { icon: BarChart3, title: 'Visual Analytics', desc: 'Understand your spending with beautiful interactive charts', color: 'from-purple-500 to-pink-600' },
  { icon: Sparkles, title: 'Smart Insights', desc: 'AI-ready rule-based financial tips tailored to your habits', color: 'from-warning-500 to-orange-600' },
  { icon: IndianRupee, title: 'Multi-Currency', desc: 'Support for INR, USD, EUR and more currencies', color: 'from-pink-500 to-rose-600' },
  { icon: Shield, title: 'Bank-Level Security', desc: 'JWT auth, bcrypt hashing, and encrypted data at rest', color: 'from-blue-500 to-cyan-600' },
];

const stats = [
  { value: '₹0', label: 'Cost to start' },
  { value: '8+', label: 'Expense categories' },
  { value: '100%', label: 'Data privacy' },
  { value: '∞', label: 'Transactions' },
];

const FadeUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-dark-900 text-white overflow-x-hidden">
      <ToastContainer />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-dark-900/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg animated-gradient-border flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">SpendSmart</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-ghost text-sm px-4 py-2">Sign In</Link>
            <Link to="/register" className="btn-primary text-sm px-5 py-2">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Glowing orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/30 rounded-full px-4 py-2 text-sm text-primary-400 font-medium mb-8">
              <Zap className="w-4 h-4" />
              Built for college students in India 🇮🇳
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6"
          >
            Take Control of{' '}
            <span className="gradient-text">Your Money</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            SpendSmart is the ultimate finance tracker for college students. Budget smarter,
            spend wiser, and save more — all for free.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/register" className="btn-primary text-base px-8 py-3.5 inline-flex items-center gap-2 justify-center">
              Start for Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-3.5 inline-flex items-center gap-2 justify-center">
              Sign In
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center gap-6 mt-12 text-sm text-gray-400"
          >
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-accent-400" /> Free forever
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-accent-400" /> No credit card
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-accent-400" /> Private & secure
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mock Dashboard Preview */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="glass-card p-6 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-primary-900/10 to-transparent" />
              {/* Mini dashboard preview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                {[
                  { label: 'Balance', amount: '₹12,450', color: 'from-primary-500 to-primary-700', icon: '💰' },
                  { label: 'Income', amount: '₹18,000', color: 'from-accent-500 to-teal-600', icon: '📈' },
                  { label: 'Expenses', amount: '₹5,550', color: 'from-danger-500 to-rose-700', icon: '📉' },
                  { label: 'Saved', amount: '₹12,450', color: 'from-warning-500 to-orange-600', icon: '🐖' },
                ].map((card) => (
                  <div key={card.label} className="glass-card p-3 border border-white/5">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center text-sm mb-2`}>
                      {card.icon}
                    </div>
                    <p className="text-white font-bold text-sm">{card.amount}</p>
                    <p className="text-gray-500 text-xs">{card.label}</p>
                  </div>
                ))}
              </div>
              {/* Fake chart bars */}
              <div className="flex items-end gap-2 h-20 px-2">
                {[40, 65, 45, 80, 55, 70, 35, 90, 60, 75, 50, 85].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col gap-1 items-center">
                    <div className="w-full rounded-t-sm bg-primary-500/40" style={{ height: `${h * 0.6}%` }} />
                    <div className="w-full rounded-t-sm bg-accent-500/40" style={{ height: `${(100 - h) * 0.4}%` }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 text-center">
                <p className="text-xs text-gray-500">Monthly spending overview — Jan to Dec</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p className="text-4xl font-black gradient-text mb-2">{stat.value}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <FadeUp>
            <div className="text-center mb-14">
              <h2 className="text-4xl font-black mb-4">Everything you need to <span className="gradient-text">spend smarter</span></h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">Powerful tools built specifically for the financial realities of student life in India</p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <FadeUp key={feature.title} delay={i * 0.1}>
                <div className="glass-card p-6 card-hover border border-white/5 group">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <FadeUp>
            <div className="glass-card p-12 border border-primary-500/20 bg-gradient-to-br from-primary-600/10 to-purple-600/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-purple-600/5" />
              <div className="relative z-10">
                <Sparkles className="w-10 h-10 text-primary-400 mx-auto mb-4" />
                <h2 className="text-4xl font-black mb-4">Ready to take control?</h2>
                <p className="text-gray-400 mb-8 text-lg">Join thousands of students who track smarter with SpendSmart</p>
                <Link to="/register" className="btn-primary text-base px-10 py-4 inline-flex items-center gap-2">
                  Create Your Free Account <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg animated-gradient-border flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold gradient-text">SpendSmart</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 SpendSmart. Built with ❤️ for students.</p>
          <div className="flex gap-4 text-sm text-gray-400">
            <Link to="/login" className="hover:text-white transition-colors">Login</Link>
            <Link to="/register" className="hover:text-white transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
