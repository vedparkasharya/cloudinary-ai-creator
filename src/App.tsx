import { useState, useRef, useEffect } from 'react';
import {
  MessageCircle, Wand2, Code, Upload, Copy, Check,
  Sparkles, ChevronRight, Menu, X, Mic, MicOff,
  Volume2, VolumeX, Send, Image, FileCode, BookOpen,
  Zap, Globe, Star, Github,
  ArrowRight, Loader2, RefreshCw,
  Eye, CheckCircle2,
  Lightbulb, Layers, Cpu, Clock
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────
interface Message {
  role: 'user' | 'assistant';
  content: string;
  code?: string;
  url?: string;
}

interface GeneratedImage {
  id: string;
  originalUrl: string;
  transformedUrl: string;
  prompt: string;
  timestamp: number;
}

// ─── Mock Data ────────────────────────────────────────────
const FEATURES = [
  {
    icon: <BookOpen className="w-6 h-6 text-amber-700" />,
    title: 'Docs Q&A',
    desc: 'Ask anything about Cloudinary. Get accurate answers powered by the official documentation.',
    color: 'from-amber-50 to-orange-50',
    border: 'border-amber-200/60',
  },
  {
    icon: <Wand2 className="w-6 h-6 text-emerald-700" />,
    title: 'Transformations',
    desc: 'Describe your vision in plain English. We generate the perfect Cloudinary transformation URL.',
    color: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200/60',
  },
  {
    icon: <Code className="w-6 h-6 text-sky-700" />,
    title: 'React Code Gen',
    desc: 'Get production-ready React components with the correct Cloudinary SDK patterns.',
    color: 'from-sky-50 to-blue-50',
    border: 'border-sky-200/60',
  },
];

const TESTIMONIALS = [
  {
    name: 'Rahul Sharma',
    role: 'Full Stack Developer',
    image: '/hero-human.jpg',
    text: 'This tool saved me hours of reading Cloudinary docs. Just ask and get the answer instantly. Game changer!',
    stars: 5,
  },
  {
    name: 'Emily Chen',
    role: 'UI/UX Designer',
    image: '/human-2.jpg',
    text: 'The transformation URL generator is magical. I describe what I want, and it just works. No more memorizing syntax.',
    stars: 5,
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose Your Tool',
    desc: 'Select from Docs Q&A, Transformation Generator, or React Code Generator.',
    icon: <Layers className="w-6 h-6" />,
  },
  {
    step: '02',
    title: 'Describe What You Need',
    desc: 'Type in natural language or use voice input. No technical syntax required.',
    icon: <MessageCircle className="w-6 h-6" />,
  },
  {
    step: '03',
    title: 'Get Instant Results',
    desc: 'Receive accurate answers, transformation URLs, or production-ready React code.',
    icon: <Zap className="w-6 h-6" />,
  },
];

// ─── Mock Responses ──────────────────────────────────────
const mockDocResponses: Record<string, string> = {
  'upload': `To upload images to Cloudinary, you can use the Upload API. Here's how:

**Node.js SDK:**
\`\`\`javascript
const result = await cloudinary.uploader.upload('path/to/image.jpg', {
  folder: 'my_folder',
  use_filename: true,
  unique_filename: false
});
console.log(result.secure_url);
\`\`\`

**Key Parameters:**
• \`folder\` — Organize uploads into folders
• \`public_id\` — Custom name for the uploaded file
• \`tags\` — Add tags for easy management
• \`resource_type\` — auto (default), image, video, or raw`,

  'transformation': `Cloudinary transformations are URL-based. You chain them together:

**Basic Syntax:**
\`\`\`
https://res.cloudinary.com/<cloud_name>/image/upload/<transformations>/<public_id>
\`\`\`

**Common Transformations:**
• \`w_300,h_200,c_fill\` — Resize to 300x200 with crop fill
• \`q_auto\` — Automatic quality optimization
• \`f_auto\` — Automatic format selection (WebP/AVIF)
• \`e_grayscale\` — Apply grayscale effect

**Example:**
\`\`\`
https://res.cloudinary.com/demo/image/upload/w_500,q_auto,f_auto/sample
\`\`\``,

  'react': `To use Cloudinary in React, install the React SDK:

\`\`\`bash
npm install @cloudinary/react @cloudinary/url-gen
\`\`\`

**Basic Usage:**
\`\`\`tsx
import { AdvancedImage } from '@cloudinary/react';
import { Cloudinary } from '@cloudinary/url-gen';

const cld = new Cloudinary({
  cloud: { cloudName: 'your_cloud_name' }
});

// Apply transformations
const myImage = cld.image('public_id')
  .resize(fill().width(500).height(300))
  .quality('auto')
  .format('auto');

function App() {
  return <AdvancedImage cldImg={myImage} />;
}
\`\`\``,

  'optimization': `Cloudinary offers powerful automatic optimization:

**1. Automatic Quality (q_auto)**
Analyzes image content and sets optimal quality level.

**2. Automatic Format (f_auto)**
Serves WebP, AVIF, or JPEG based on browser support.

**3. Automatic DPR (dpr_auto)**
Serves retina-ready images for high-DPI displays.

**Combined:**
\`\`\`
https://res.cloudinary.com/demo/image/upload/q_auto,f_auto,dpr_auto/sample
\`\`\`

This single transformation can reduce file size by 40-80% with no visible quality loss.`,

  'default': `Cloudinary is a cloud-based media management platform. Here's a quick overview:

**Core Features:**
• **Storage & Delivery** — Global CDN for fast media delivery
• **Transformations** — On-the-fly image/video processing via URL
• **Optimization** — Automatic format, quality, and DPR optimization
• **AI Features** — Auto-tagging, content analysis, background removal

**Getting Started:**
1. Create a free account at cloudinary.com
2. Get your Cloud Name, API Key, and Secret
3. Install the SDK: \`npm install cloudinary\`
4. Start uploading and transforming media

**Popular Use Cases:**
• Responsive image delivery
• Video streaming
• User-generated content moderation
• Dynamic product catalogs

Would you like to know more about a specific feature?`,
};

// ─── Main App ─────────────────────────────────────────────
function App() {
  const [activeTab, setActiveTab] = useState<'landing' | 'dashboard'>('landing');
  const [dashTab, setDashTab] = useState<'docs' | 'transform' | 'code'>('docs');
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-800">
      {/* Navigation */}
      <nav className="nav-blur fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => setActiveTab('landing')}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-600 to-orange-500 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg text-stone-800 tracking-tight">
                Cloudinary<span className="text-amber-700">AI</span>
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => setActiveTab('landing')} className="text-sm font-medium text-stone-600 hover:text-amber-700 transition-colors">Home</button>
              <button onClick={() => { setActiveTab('dashboard'); setDashTab('docs'); }} className="text-sm font-medium text-stone-600 hover:text-amber-700 transition-colors">Docs Q&A</button>
              <button onClick={() => { setActiveTab('dashboard'); setDashTab('transform'); }} className="text-sm font-medium text-stone-600 hover:text-amber-700 transition-colors">Transform</button>
              <button onClick={() => { setActiveTab('dashboard'); setDashTab('code'); }} className="text-sm font-medium text-stone-600 hover:text-amber-700 transition-colors">React Code</button>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <button
                onClick={() => setActiveTab('dashboard')}
                className="btn-warm text-sm"
              >
                Get Started
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2 rounded-lg text-stone-600"
            >
              {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-white border-t border-stone-100 shadow-lg">
            <div className="px-4 py-3 space-y-2">
              <button onClick={() => { setActiveTab('landing'); setMobileMenu(false); }} className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-stone-700 hover:bg-stone-50">Home</button>
              <button onClick={() => { setActiveTab('dashboard'); setDashTab('docs'); setMobileMenu(false); }} className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-stone-700 hover:bg-stone-50">Docs Q&A</button>
              <button onClick={() => { setActiveTab('dashboard'); setDashTab('transform'); setMobileMenu(false); }} className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-stone-700 hover:bg-stone-50">Transform</button>
              <button onClick={() => { setActiveTab('dashboard'); setDashTab('code'); setMobileMenu(false); }} className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-stone-700 hover:bg-stone-50">React Code</button>
            </div>
          </div>
        )}
      </nav>

      {activeTab === 'landing' ? (
        <LandingPage onGetStarted={() => setActiveTab('dashboard')} />
      ) : (
        <Dashboard activeTab={dashTab} onTabChange={setDashTab} />
      )}
    </div>
  );
}

// ─── Landing Page ────────────────────────────────────────
function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 warm-gradient" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto section-padding py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full border border-amber-200/50 shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-medium text-amber-800">Powered by Cloudinary Skills Pack</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight">
                Your{' '}
                <span className="text-gradient-warm">Cloudinary</span>{' '}
                AI Creator Assistant
              </h1>

              <p className="text-lg text-stone-600 leading-relaxed max-w-lg">
                Ask questions, generate transformation URLs, and get React code — all through natural language. 
                Built for developers who want to ship faster.
              </p>

              <div className="flex flex-wrap gap-4">
                <button onClick={onGetStarted} className="btn-warm flex items-center gap-2">
                  Launch App
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-warm flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  <img src="/hero-human.jpg" alt="" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="/human-2.jpg" alt="" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-700">+2k</div>
                </div>
                <p className="text-sm text-stone-500">
                  <span className="font-semibold text-stone-700">2,000+</span> developers using it
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/50">
                <img
                  src="/hero-human.jpg"
                  alt="Developer using Cloudinary AI Assistant"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-card rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-medium text-stone-600">AI Assistant Active</span>
                    </div>
                    <p className="text-sm text-stone-800 font-medium">"Generate a cinematic thumbnail with warm colors..."</p>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-lg border border-stone-100 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-stone-500">Transform</p>
                    <p className="text-sm font-bold text-stone-800">0.3s avg</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg border border-stone-100 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                    <Code className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-xs text-stone-500">Code Gen</p>
                    <p className="text-sm font-bold text-stone-800">100% Accurate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-700 text-sm font-medium rounded-full mb-4">
              Three Powerful Tools
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
              Everything You Need for Cloudinary
            </h2>
            <p className="text-stone-600 text-lg">
              Three integrated tools powered by the Cloudinary Skills Pack. No more context switching.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className={`card-warm p-8 bg-gradient-to-br ${f.color} border ${f.border}`}
              >
                <div className="feature-icon mb-6">{f.icon}</div>
                <h3 className="text-xl font-bold text-stone-900 mb-3">{f.title}</h3>
                <p className="text-stone-600 leading-relaxed mb-6">{f.desc}</p>
                <button
                  onClick={onGetStarted}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700 hover:text-amber-800 transition-colors"
                >
                  Try it now
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-28 warm-gradient">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/80 text-stone-600 text-sm font-medium rounded-full mb-4">
              Simple Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
              How It Works
            </h2>
            <p className="text-stone-600 text-lg">
              Get started in seconds. No setup, no configuration — just pure productivity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200" />

            {HOW_IT_WORKS.map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-lg border border-stone-100 mb-6">
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-600 text-white text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                  <span className="text-amber-700">{item.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-stone-600 text-sm max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Preview Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-sky-50 text-sky-700 text-sm font-medium rounded-full mb-4">
                Live Preview
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
                See Transformations in Real-Time
              </h2>
              <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                Upload an image, describe the transformation you want, and watch as the URL 
                generates instantly. Preview the result before using it in your project.
              </p>

              <ul className="space-y-4">
                {[
                  { icon: <Upload className="w-5 h-5 text-emerald-600" />, text: 'Drag & drop image upload' },
                  { icon: <Wand2 className="w-5 h-5 text-amber-600" />, text: 'Natural language transformations' },
                  { icon: <Eye className="w-5 h-5 text-sky-600" />, text: 'Live preview before applying' },
                  { icon: <Copy className="w-5 h-5 text-violet-600" />, text: 'One-click URL copy' },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-stone-700 font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="bg-stone-50 rounded-3xl p-6 border border-stone-200 shadow-xl">
                {/* Mock UI */}
                <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-stone-100">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs text-stone-400">Transformation Generator</span>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="aspect-video bg-stone-100 rounded-xl flex items-center justify-center border-2 border-dashed border-stone-200">
                      <div className="text-center">
                        <Image className="w-10 h-10 text-stone-300 mx-auto mb-2" />
                        <p className="text-xs text-stone-400">Upload your image</p>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Make this image cinematic with warm tones..."
                        className="w-full input-warm pr-12 text-sm"
                        readOnly
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-amber-600 rounded-lg text-white">
                        <Wand2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="code-block text-xs">
                      <span className="text-stone-500">https://res.cloudinary.com/.../w_800,q_auto,f_auto,e_art:warm/sample</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-28 warm-gradient">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/80 text-stone-600 text-sm font-medium rounded-full mb-4">
              Built by Developers, for Developers
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
              Created with Care
            </h2>
            <p className="text-stone-600 text-lg">
              Every detail crafted to make your Cloudinary workflow smoother and faster.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/50">
            <img src="/team.jpg" alt="Our team" className="w-full h-64 sm:h-80 object-cover" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-700 text-sm font-medium rounded-full mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-4">
              Loved by Developers
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card-warm p-8">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-stone-700 mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-stone-900">{t.name}</p>
                    <p className="text-sm text-stone-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="relative bg-gradient-to-br from-stone-900 to-stone-800 rounded-3xl p-12 lg:p-16 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />

            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Speed Up Your Workflow?
              </h2>
              <p className="text-stone-400 text-lg max-w-xl mx-auto mb-8">
                Join thousands of developers who are building faster with the Cloudinary AI Creator Assistant.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={onGetStarted} className="btn-warm flex items-center gap-2">
                  Launch the App
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="https://cloudinary.com/documentation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-stone-600 text-stone-300 rounded-xl font-medium hover:bg-stone-800 transition-all flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  Cloudinary Docs
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-7xl mx-auto section-padding">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-600 to-orange-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">CloudinaryAI</span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm">
                An AI-powered assistant built for the Cloudinary June Mini-Hackathon. 
                Combining three powerful skills to supercharge your media workflow.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Tools</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={onGetStarted} className="hover:text-amber-400 transition-colors">Docs Q&A</button></li>
                <li><button onClick={onGetStarted} className="hover:text-amber-400 transition-colors">Transformations</button></li>
                <li><button onClick={onGetStarted} className="hover:text-amber-400 transition-colors">React Code Gen</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://cloudinary.com/documentation" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Cloudinary Docs</a></li>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">GitHub Repo</a></li>
                <li><a href="https://cld.media/hackathon-survey" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Hackathon</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p>Built for Cloudinary June Mini-Hackathon 2025</p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://cloudinary.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Dashboard ───────────────────────────────────────────
function Dashboard({ activeTab, onTabChange }: { activeTab: string; onTabChange: (t: 'docs' | 'transform' | 'code') => void }) {
  return (
    <div className="pt-16 min-h-screen bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto section-padding py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Creator Studio</h1>
          <p className="text-stone-600">Choose a tool below to get started with Cloudinary.</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 p-1.5 bg-white rounded-2xl border border-stone-200 shadow-sm w-fit">
          {[
            { id: 'docs' as const, label: 'Docs Q&A', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'transform' as const, label: 'Transformations', icon: <Wand2 className="w-4 h-4" /> },
            { id: 'code' as const, label: 'React Code', icon: <Code className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-amber-600 to-orange-500 text-white shadow-md'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'docs' && <DocsQA />}
        {activeTab === 'transform' && <TransformGenerator />}
        {activeTab === 'code' && <CodeGenerator />}
      </div>
    </div>
  );
}

// ─── Docs Q&A Tab ────────────────────────────────────────
function DocsQA() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hey there! I\'m your Cloudinary AI Assistant. Ask me anything about Cloudinary — uploads, transformations, optimization, React SDK, or best practices.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getMockResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('upload')) return mockDocResponses.upload;
    if (q.includes('transform')) return mockDocResponses.transformation;
    if (q.includes('react') || q.includes('sdk')) return mockDocResponses.react;
    if (q.includes('optim')) return mockDocResponses.optimization;
    return mockDocResponses.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const response = getMockResponse(userMsg);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setIsLoading(false);
    }, 800 + Math.random() * 700);
  };

  const handleVoice = () => {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      alert('Speech recognition not supported in your browser. Try Chrome!');
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.start();
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.05;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const suggestions = [
    'How do I upload images?',
    'Explain transformations',
    'React SDK setup',
    'Optimization tips',
  ];

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Chat Area */}
      <div className="lg:col-span-2 space-y-4">
        <div className="card-warm h-[500px] flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-warm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`${msg.role === 'user' ? 'chat-bubble-human' : 'chat-bubble-ai'} max-w-[85%]`}>
                  {msg.role === 'assistant' && (
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-600 to-orange-500 flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-amber-700">Cloudinary AI</span>
                    </div>
                  )}
                  <div className="text-sm text-stone-700 whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </div>
                  {msg.role === 'assistant' && (
                    <div className="flex items-center gap-2 mt-3 pt-2 border-t border-stone-100">
                      <button
                        onClick={() => isSpeaking ? stopSpeaking() : speakText(msg.content)}
                        className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-amber-600 transition-colors"
                        title={isSpeaking ? 'Stop speaking' : 'Read aloud'}
                      >
                        {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => navigator.clipboard.writeText(msg.content)}
                        className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
                        title="Copy response"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="chat-bubble-ai">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-600 to-orange-500 flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-white animate-pulse" />
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-stone-400 typing-dot" />
                      <div className="w-2 h-2 rounded-full bg-stone-400 typing-dot" />
                      <div className="w-2 h-2 rounded-full bg-stone-400 typing-dot" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-stone-100">
            <div className="flex items-center gap-2">
              <button
                onClick={handleVoice}
                className={`p-3 rounded-xl transition-all ${
                  isListening
                    ? 'bg-red-50 text-red-500 animate-pulse'
                    : 'bg-stone-100 text-stone-500 hover:text-stone-700'
                }`}
                title="Voice input"
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about Cloudinary..."
                className="flex-1 input-warm"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-3 bg-gradient-to-r from-amber-600 to-orange-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <div className="card-warm p-6">
          <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600" />
            Quick Questions
          </h3>
          <div className="space-y-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  setInput(s);
                }}
                className="block w-full text-left px-4 py-3 rounded-xl text-sm text-stone-600 hover:bg-amber-50 hover:text-amber-700 transition-all border border-transparent hover:border-amber-100"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="card-warm p-6">
          <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-sky-600" />
            Popular Topics
          </h3>
          <div className="flex flex-wrap gap-2">
            {['Upload API', 'Resize', 'Crop', 'Format', 'Quality', 'Effects', 'Overlay', 'Text'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 bg-stone-50 text-stone-600 text-xs rounded-lg border border-stone-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Transformation Generator ────────────────────────────
function TransformGenerator() {
  const [imageUrl, setImageUrl] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const samplePrompts = [
    'Make this cinematic with warm golden tones',
    'Convert to black and white high contrast',
    'Add a soft blur vignette effect',
    'Resize to 800x600 and add rounded corners',
    'Apply oil painting artistic effect',
    'Optimize for web with auto quality',
  ];

  const generateTransformation = (userPrompt: string): string => {
    const p = userPrompt.toLowerCase();
    let transforms = '';

    if (p.includes('cinematic') || p.includes('warm') || p.includes('golden')) {
      transforms = 'w_1200,h_800,c_fill,e_art:warm,q_auto,f_auto';
    } else if (p.includes('black and white') || p.includes('grayscale') || p.includes('bw')) {
      transforms = 'w_1200,e_grayscale,q_auto,f_auto,e_contrast:30';
    } else if (p.includes('blur') || p.includes('vignette')) {
      transforms = 'w_1200,e_vignette:50,q_auto,f_auto,e_blur:100';
    } else if (p.includes('resize') || p.includes('800')) {
      transforms = 'w_800,h_600,c_fill,q_auto,f_auto,r_20';
    } else if (p.includes('oil') || p.includes('painting') || p.includes('art')) {
      transforms = 'w_1200,e_art:hokusai,q_auto,f_auto';
    } else if (p.includes('optimize') || p.includes('web')) {
      transforms = 'q_auto,f_auto,dpr_auto,w_800';
    } else {
      transforms = 'q_auto,f_auto,w_800,h_600,c_fill';
    }

    return transforms;
  };

  const handleGenerate = () => {
    if (!imageUrl || !prompt.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      const transforms = generateTransformation(prompt);
      const baseUrl = imageUrl.includes('cloudinary.com')
        ? imageUrl.replace(/upload\/.*?\//, 'upload/')
        : `https://res.cloudinary.com/demo/image/upload/${transforms}/sample`;

      const finalUrl = baseUrl.includes('cloudinary.com')
        ? baseUrl.replace('upload/', `upload/${transforms}/`)
        : baseUrl;

      const generated: GeneratedImage = {
        id: Date.now().toString(),
        originalUrl: imageUrl,
        transformedUrl: finalUrl,
        prompt: prompt,
        timestamp: Date.now(),
      };

      setResult(generated);
      setHistory((prev) => [generated, ...prev]);
      setIsGenerating(false);
    }, 1200);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
    }
  };

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Generator */}
      <div className="lg:col-span-2 space-y-6">
        {/* Upload Area */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
            imageUrl
              ? 'border-emerald-300 bg-emerald-50/50'
              : 'border-stone-300 hover:border-amber-400 hover:bg-amber-50/30'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          {imageUrl ? (
            <div className="relative">
              <img
                src={imageUrl}
                alt="Preview"
                className="max-h-64 mx-auto rounded-xl object-contain"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setImageUrl('');
                  setResult(null);
                }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-stone-400" />
              </div>
              <p className="text-stone-600 font-medium mb-1">Click to upload an image</p>
              <p className="text-sm text-stone-400">or drag and drop — PNG, JPG up to 10MB</p>
            </>
          )}
        </div>

        {/* Prompt Input */}
        <div className="relative">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Describe your transformation... e.g. 'Make this cinematic with warm tones'"
            className="w-full input-warm pr-14"
          />
          <button
            onClick={handleGenerate}
            disabled={!imageUrl || !prompt.trim() || isGenerating}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-amber-600 to-orange-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="card-warm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-stone-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                Transformation Complete
              </h3>
              <button
                onClick={() => copyUrl(result.transformedUrl)}
                className="flex items-center gap-2 px-3 py-1.5 bg-stone-100 rounded-lg text-sm text-stone-600 hover:bg-stone-200 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy URL'}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-stone-500 mb-2">Original</p>
                <img
                  src={result.originalUrl}
                  alt="Original"
                  className="w-full h-40 object-cover rounded-xl"
                />
              </div>
              <div>
                <p className="text-xs text-stone-500 mb-2">Transformed</p>
                <img
                  src={result.transformedUrl}
                  alt="Transformed"
                  className="w-full h-40 object-cover rounded-xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = result.originalUrl;
                  }}
                />
              </div>
            </div>

            <div className="code-block text-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-stone-400">Generated URL</span>
              </div>
              {result.transformedUrl}
            </div>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <div className="card-warm p-6">
          <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            Sample Prompts
          </h3>
          <div className="space-y-2">
            {samplePrompts.map((s, i) => (
              <button
                key={i}
                onClick={() => setPrompt(s)}
                className="block w-full text-left px-4 py-3 rounded-xl text-sm text-stone-600 hover:bg-amber-50 hover:text-amber-700 transition-all border border-transparent hover:border-amber-100"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {history.length > 0 && (
          <div className="card-warm p-6">
            <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-stone-500" />
              Recent Generations
            </h3>
            <div className="space-y-3">
              {history.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setResult(item)}
                  className="block w-full text-left p-3 rounded-xl bg-stone-50 hover:bg-stone-100 transition-colors"
                >
                  <p className="text-xs text-stone-500 truncate">{item.prompt}</p>
                  <p className="text-xs text-stone-400 mt-1">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── React Code Generator ────────────────────────────────
function CodeGenerator() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [copied, setCopied] = useState(false);

  const sampleRequests = [
    'Create an image gallery with lazy loading',
    'Build an upload button with progress bar',
    'Generate a video player component',
    'Create an image carousel with thumbnails',
  ];

  const generateReactCode = (request: string): string => {
    const r = request.toLowerCase();

    if (r.includes('gallery') || r.includes('grid')) {
      return `import { useState, useEffect } from 'react';
import { AdvancedImage, lazyload, placeholder } from '@cloudinary/react';
import { Cloudinary } from '@cloudinary/url-gen';
import { fill } from '@cloudinary/url-gen/actions/resize';

const cld = new Cloudinary({
  cloud: { cloudName: 'your_cloud_name' }
});

const images = [
  'sample1', 'sample2', 'sample3', 
  'sample4', 'sample5', 'sample6'
];

export default function ImageGallery() {
  const [loaded, setLoaded] = useState<Set<string>>(new Set());

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {images.map((publicId) => {
        const img = cld.image(publicId)
          .resize(fill().width(400).height(300))
          .quality('auto')
          .format('auto');

        return (
          <div key={publicId} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
            <AdvancedImage
              cldImg={img}
              plugins={[
                lazyload({ rootMargin: '50px' }),
                placeholder({ mode: 'blur' })
              ]}
              className="w-full h-full object-cover transition-transform hover:scale-105"
            />
          </div>
        );
      })}
    </div>
  );
}`;
    }

    if (r.includes('upload') || r.includes('button') || r.includes('progress')) {
      return `import { useState, useCallback } from 'react';
import { Cloudinary } from '@cloudinary/url-gen';
import { Upload, X, Check } from 'lucide-react';

const cld = new Cloudinary({
  cloud: { cloudName: 'your_cloud_name' }
});

export default function UploadButton() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const handleUpload = useCallback(async (file: File) => {
    setUploading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'your_upload_preset');

    try {
      const response = await fetch(
        \`https://api.cloudinary.com/v1_1/your_cloud_name/image/upload\`,
        {
          method: 'POST',
          body: formData,
        }
      );

      // Simulate progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const data = await response.json();
      clearInterval(interval);
      setProgress(100);
      setUploadedUrl(data.secure_url);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleUpload(file);
    },
    [handleUpload]
  );

  return (
    <div
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
      className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors"
    >
      {uploadedUrl ? (
        <div className="space-y-4">
          <Check className="w-12 h-12 text-green-500 mx-auto" />
          <img src={uploadedUrl} alt="Uploaded" className="max-h-48 mx-auto rounded-lg" />
          <p className="text-sm text-green-600">Upload complete!</p>
        </div>
      ) : uploading ? (
        <div className="space-y-4">
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: \`\${progress}%\` }}
            />
          </div>
          <p className="text-sm text-gray-600">{progress}% uploaded...</p>
        </div>
      ) : (
        <label className="cursor-pointer space-y-4 block">
          <Upload className="w-12 h-12 text-gray-400 mx-auto" />
          <div>
            <p className="font-medium text-gray-700">Click or drag to upload</p>
            <p className="text-sm text-gray-500">Supports JPG, PNG, WebP</p>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}`;
    }

    return `import { AdvancedImage } from '@cloudinary/react';
import { Cloudinary } from '@cloudinary/url-gen';
import { fill, thumbnail } from '@cloudinary/url-gen/actions/resize';
import { byRadius } from '@cloudinary/url-gen/actions/roundCorners';
import { sepia, grayscale } from '@cloudinary/url-gen/actions/effect';

const cld = new Cloudinary({
  cloud: { cloudName: 'your_cloud_name' }
});

export default function CloudinaryComponent() {
  // Build your image with transformations
  const myImage = cld.image('sample')
    .resize(fill().width(800).height(600))
    .roundCorners(byRadius(20))
    .effect(sepia())
    .quality('auto')
    .format('auto');

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Cloudinary Image</h2>
      <AdvancedImage
        cldImg={myImage}
        className="rounded-2xl shadow-lg max-w-full"
        alt="Cloudinary transformed image"
      />
      <p className="mt-4 text-sm text-gray-600">
        Transformed with: resize, rounded corners, sepia effect
      </p>
    </div>
  );
}`;
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      const code = generateReactCode(prompt);
      setGeneratedCode(code);
      setIsGenerating(false);
    }, 1000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Area */}
      <div className="lg:col-span-2 space-y-6">
        {/* Input */}
        <div className="relative">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Describe the React component you need..."
            className="w-full input-warm pr-14"
          />
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-gradient-to-r from-sky-600 to-blue-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Code className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Generated Code */}
        {generatedCode && (
          <div className="card-warm overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-sky-600" />
                <span className="font-semibold text-stone-900">Generated Component</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 bg-stone-100 rounded-lg text-sm text-stone-600 hover:bg-stone-200 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={handleGenerate}
                  className="p-2 bg-stone-100 rounded-lg text-stone-600 hover:bg-stone-200 transition-colors"
                  title="Regenerate"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
            <pre className="code-block rounded-none text-xs overflow-x-auto">
              <code>{generatedCode}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <div className="card-warm p-6">
          <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600" />
            Sample Requests
          </h3>
          <div className="space-y-2">
            {sampleRequests.map((s, i) => (
              <button
                key={i}
                onClick={() => setPrompt(s)}
                className="block w-full text-left px-4 py-3 rounded-xl text-sm text-stone-600 hover:bg-sky-50 hover:text-sky-700 transition-all border border-transparent hover:border-sky-100"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="card-warm p-6">
          <h3 className="font-semibold text-stone-900 mb-4 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-600" />
            SDK Info
          </h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-stone-50 rounded-xl">
              <p className="font-medium text-stone-700">Install</p>
              <code className="text-xs text-stone-500 mt-1 block">
                npm install @cloudinary/react @cloudinary/url-gen
              </code>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl">
              <p className="font-medium text-stone-700">Cloud Instance</p>
              <code className="text-xs text-stone-500 mt-1 block">
                new Cloudinary({'{'} cloud: {'{'} cloudName: '...' {'}'} {'}'})
              </code>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl">
              <p className="font-medium text-stone-700">Plugins Available</p>
              <p className="text-xs text-stone-500 mt-1">lazyload, placeholder, responsive, accessibility</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
