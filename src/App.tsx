import { motion } from 'framer-motion';

// SVG Icons
const Github = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path></svg>;
const Linkedin = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const Mail = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const Terminal = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>;
const Code2 = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>;
const Smartphone = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>;
const Database = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>;
const Server = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>;
const Settings = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;
const ChevronRight = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="9 18 15 12 9 6"></polyline></svg>;
const Activity = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>;


const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function App() {
  return (
    <div className="min-h-screen bg-[#080808] selection:bg-[#00B9F5] selection:text-white pb-20">
      
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#00B9F5]/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass-panel border-b border-white/5 py-4">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <span className="text-[#00B9F5]">~/</span>vyom
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-32">
        
        {/* Hero Section */}
        <motion.section 
          initial="hidden" animate="visible" variants={fadeIn}
          className="py-20 flex flex-col md:flex-row gap-12 items-center justify-between"
        >
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
              <span className="w-2 h-2 rounded-full bg-[#00B9F5] animate-pulse"></span>
              QA Engineer @ Paytm
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              I build platforms that make quality <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B9F5] to-blue-500">invisible.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
              Started in quality engineering and stayed because the hardest problems live here. I architect AI-driven test automation systems that scale across devices, APIs, and pipelines.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#contact" className="px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                Get in touch
              </a>
              <a href="#projects" className="px-6 py-3 rounded-lg glass-panel hover:bg-white/10 transition-colors font-medium flex items-center gap-2">
                View Work <ChevronRight size={18} />
              </a>
            </div>
          </div>
          
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00B9F5] to-blue-600 rounded-full blur-[60px] opacity-30 animate-pulse"></div>
            <img 
              src="https://avatars.githubusercontent.com/u/87528915?v=4" 
              alt="Vyom Krishna Gupta" 
              className="relative z-10 w-full h-full object-cover rounded-3xl border-2 border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </motion.section>

        {/* Philosophy Section */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          id="about" className="py-20 border-t border-white/5"
        >
          <motion.div variants={fadeIn} className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <Terminal className="text-[#00B9F5]" /> Engineering Philosophy
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div variants={fadeIn} className="glass-panel p-8 rounded-2xl">
              <Settings className="text-[#00B9F5] mb-4" size={32} />
              <h3 className="text-xl font-bold mb-3">Systems, Not Scripts</h3>
              <p className="text-gray-400 leading-relaxed">
                Most tools treat testing as an afterthought. I build full-stack platforms where tests write themselves, bugs get routed automatically, and the QA loop closes without manual intervention.
              </p>
            </motion.div>
            
            <motion.div variants={fadeIn} className="glass-panel p-8 rounded-2xl">
              <Smartphone className="text-blue-500 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-3">Mobile First</h3>
              <p className="text-gray-400 leading-relaxed">
                Making software reliably testable at scale across real Android and iOS devices is genuinely hard. I focus on grounded test generation based on real XML, not AI hallucinations.
              </p>
            </motion.div>
            
            <motion.div variants={fadeIn} className="glass-panel p-8 rounded-2xl">
              <Activity className="text-indigo-400 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-3">Cost-Optimized AI</h3>
              <p className="text-gray-400 leading-relaxed">
                Replacing expensive Vision AI calls with layered local validation cascades (SSIM + pHash + OpenCV). I believe in making engineering tools AI-native, not just AI-assisted.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Experience Section */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
          id="experience" className="py-20 border-t border-white/5"
        >
          <div className="mb-12 flex items-center justify-between">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Code2 className="text-[#00B9F5]" /> Experience
            </h2>
          </div>
          
          <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00B9F5]/5 rounded-full blur-[80px] -z-10 group-hover:bg-[#00B9F5]/10 transition-colors"></div>
            
            <div className="flex flex-col md:flex-row justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">QA Engineer</h3>
                <p className="text-xl text-[#00B9F5] font-medium">Paytm</p>
              </div>
              <div className="mt-2 md:mt-0 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm h-fit">
                Present
              </div>
            </div>
            
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-[#00B9F5] mt-1">▹</span>
                <span>Architecting and maintaining test automation frameworks for high-scale fintech applications.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#00B9F5] mt-1">▹</span>
                <span>Implementing robust automation strategies to ensure reliability across complex payment flows and integrations.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#00B9F5] mt-1">▹</span>
                <span>Leveraging modern QA tooling and CI/CD pipelines to accelerate release cycles while maintaining zero-defect standards.</span>
              </li>
            </ul>
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          id="projects" className="py-20 border-t border-white/5"
        >
          <motion.div variants={fadeIn} className="mb-12">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Database className="text-[#00B9F5]" /> Featured Engineering
            </h2>
            <p className="text-gray-400 mt-2">Complex platforms I've architected and built.</p>
          </motion.div>

          <div className="space-y-12">
            {/* QA OS */}
            <motion.div variants={fadeIn} className="glass-panel rounded-3xl overflow-hidden flex flex-col lg:flex-row border border-white/10">
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2">QA OS</h3>
                <p className="text-[#00B9F5] mb-6 text-sm font-medium">AI-Powered Mobile Test Automation Platform</p>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  The operating system for mobile QA teams. Describe a test in English, run it on a real device, and ship with confidence. A full-stack, production-grade platform distributed as a native macOS app.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><span className="text-[#00B9F5]">✓</span> Live device execution via Appium 2</li>
                  <li className="flex items-center gap-2"><span className="text-[#00B9F5]">✓</span> AI self-healing & grounded test generation</li>
                  <li className="flex items-center gap-2"><span className="text-[#00B9F5]">✓</span> Autonomous Flow Capture app crawler</li>
                  <li className="flex items-center gap-2"><span className="text-[#00B9F5]">✓</span> MCP Server for IDE integration</li>
                </ul>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Python 3.11', 'FastAPI', 'React 18', 'Appium 2', 'LLMs (Gemini/OpenAI)'].map(t => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">{t}</span>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 bg-[#111] border-l border-white/5 relative p-6 flex items-center justify-center min-h-[300px]">
                {/* Mockup visualization */}
                <div className="w-full max-w-md bg-[#1a1a1a] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
                  <div className="h-8 bg-[#222] border-b border-white/5 flex items-center px-4 gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="ml-4 text-xs text-gray-500 font-mono">QA OS - Runner</div>
                  </div>
                  <div className="p-4 font-mono text-sm text-gray-400 space-y-2">
                    <div className="text-[#00B9F5]">{'>'} Executing Run #402</div>
                    <div>[API-LOG] mitmproxy capture STARTED</div>
                    <div>[ENGINE] Step 1: Tap "Login" ... <span className="text-green-400">PASS</span></div>
                    <div>[ENGINE] Step 2: Enter credentials ... <span className="text-green-400">PASS</span></div>
                    <div className="text-blue-400">[AI-FIX] Analyzing selector drift... Resolved.</div>
                    <div>[REPORT] Video proof saved. Syncing to Jira.</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Space Monkey */}
            <motion.div variants={fadeIn} className="glass-panel rounded-3xl overflow-hidden flex flex-col lg:flex-row-reverse border border-white/10">
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2">Space Monkey</h3>
                <p className="text-blue-500 mb-6 text-sm font-medium">Cinematic Movie & TV Discovery Platform</p>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  A high-performance Netflix-style entertainment platform built on Next.js 14. It interfaces directly with the TMDB API to deliver real-time cinematic content, watch providers, and trending metrics.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><span className="text-blue-500">✓</span> Live TMDB Data Engine (Trending, Now Playing, Top 10)</li>
                  <li className="flex items-center gap-2"><span className="text-blue-500">✓</span> Netflix-style UI with Framer Motion animations</li>
                  <li className="flex items-center gap-2"><span className="text-blue-500">✓</span> Integrated Watch Providers & Streaming availability</li>
                </ul>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Next.js 14', 'React 18', 'Tailwind CSS', 'Framer Motion', 'TMDB API'].map(t => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 mt-auto">
                  <a href="https://github.com/dexter-code03/space-monkey" target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-[#00B9F5] flex items-center gap-1 transition-colors">
                    <Github size={16} /> GitHub
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2 bg-[#0a0a1a] border-r border-white/5 relative p-6 flex items-center justify-center min-h-[300px]">
                 <div className="w-full max-w-md aspect-video bg-black rounded-lg border border-white/10 relative overflow-hidden flex flex-col">
                   <div className="flex-1 bg-gradient-to-br from-indigo-900/40 to-blue-900/20 flex items-center justify-center">
                     <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center animate-pulse">
                        <div className="w-4 h-4 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,1)]"></div>
                     </div>
                   </div>
                   <div className="h-12 bg-[#111] px-4 flex items-center justify-between border-t border-white/10">
                     <div className="flex gap-2 items-center">
                       <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                       <span className="text-xs font-bold text-white">LIVE</span>
                       <span className="text-xs text-gray-400 ml-2">1,204 watching</span>
                     </div>
                     <div className="flex gap-2">
                       <div className="w-4 h-4 bg-white/20 rounded"></div>
                       <div className="w-4 h-4 bg-white/20 rounded"></div>
                     </div>
                   </div>
                 </div>
              </div>
            </motion.div>

            {/* PM AI Tool */}
            <motion.div variants={fadeIn} className="glass-panel rounded-3xl overflow-hidden flex flex-col lg:flex-row border border-white/10">
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-2">PM AI Tool</h3>
                <p className="text-indigo-400 mb-6 text-sm font-medium">AI Product Intelligence Platform</p>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  From product idea to structured PRD in one click. An intelligence platform where AI writes and maintains product requirement documents, featuring live model auto-detection.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-gray-300">
                  <li className="flex items-center gap-2"><span className="text-indigo-400">✓</span> Multi-provider AI (OpenAI, Gemini, Claude)</li>
                  <li className="flex items-center gap-2"><span className="text-indigo-400">✓</span> Full PRD CRUD with versioning</li>
                  <li className="flex items-center gap-2"><span className="text-indigo-400">✓</span> Figma & Jira context integration</li>
                </ul>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['React', 'Vite', 'Tailwind', 'Python', 'FastAPI'].map(t => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-300 border border-white/5">{t}</span>
                  ))}
                </div>
                <div className="flex gap-4 mt-auto">
                  <a href="https://github.com/dexter-code03/pm-ai-tool" target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-[#00B9F5] flex items-center gap-1 transition-colors">
                    <Github size={16} /> GitHub
                  </a>
                  <a href="https://pm-ai-tool-nah6.onrender.com" target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-[#00B9F5] flex items-center gap-1 transition-colors">
                    Live Demo
                  </a>
                </div>
              </div>
              <div className="lg:w-1/2 bg-[#111] border-l border-white/5 relative p-6 flex items-center justify-center min-h-[300px]">
                <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col h-64">
                  <div className="h-10 border-b border-gray-200 bg-gray-50 flex items-center px-4">
                    <span className="text-sm font-semibold text-gray-800">Product Requirement Document</span>
                  </div>
                  <div className="p-6 flex-1 bg-white">
                    <div className="w-3/4 h-6 bg-gray-200 rounded mb-4"></div>
                    <div className="space-y-2">
                      <div className="w-full h-3 bg-gray-100 rounded"></div>
                      <div className="w-full h-3 bg-gray-100 rounded"></div>
                      <div className="w-5/6 h-3 bg-gray-100 rounded"></div>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <div className="px-3 py-1.5 bg-indigo-500 text-white text-xs font-medium rounded-lg flex items-center gap-1 shadow-sm">
                        <span className="w-2 h-2 border border-white rounded-full"></span> Generating...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Tech Stack */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="py-20 border-t border-white/5"
        >
          <motion.div variants={fadeIn} className="mb-12 text-center">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
              <Server className="text-[#00B9F5]" /> Technology Stack
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { name: 'Python', icon: '🐍' },
              { name: 'TypeScript', icon: '📘' },
              { name: 'Java', icon: '☕' },
              { name: 'React', icon: '⚛️' },
              { name: 'Next.js', icon: '▲' },
              { name: 'FastAPI', icon: '⚡' },
              { name: 'Spring Boot', icon: '🍃' },
              { name: 'Node.js', icon: '🟢' },
              { name: 'Appium', icon: '📱' },
              { name: 'PostgreSQL', icon: '🐘' },
            ].map((tech, i) => (
              <motion.div key={i} variants={fadeIn} className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors">
                <span className="text-2xl">{tech.icon}</span>
                <span className="text-sm font-medium text-gray-300">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Footer / Contact */}
        <motion.footer 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
          id="contact" className="py-20 border-t border-white/5 text-center flex flex-col items-center"
        >
          <h2 className="text-4xl font-bold mb-6">Let's build something.</h2>
          <p className="text-gray-400 max-w-md mx-auto mb-10">
            Always open to talk testing, AI tooling, or platform architecture.
          </p>
          <div className="flex gap-6">
            <a href="https://github.com/dexter-code03" target="_blank" rel="noreferrer" className="p-4 rounded-full glass-panel hover:bg-white hover:text-black transition-all">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/vyomkrishnagupta" target="_blank" rel="noreferrer" className="p-4 rounded-full glass-panel hover:bg-[#0A66C2] hover:text-white transition-all">
              <Linkedin size={24} />
            </a>
            <a href="mailto:vyomgupta.rath@gmail.com" className="p-4 rounded-full glass-panel hover:bg-[#EA4335] hover:text-white transition-all">
              <Mail size={24} />
            </a>
          </div>
          <div className="mt-20 text-gray-500 text-sm">
            © {new Date().getFullYear()} Vyom Krishna Gupta. All rights reserved.
          </div>
        </motion.footer>
      </main>
    </div>
  );
}

export default App;
