import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  ExternalLink, 
  Search, 
  Star, 
  GitFork, 
  FolderGit2, 
  RefreshCw,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  BrainCircuit
} from 'lucide-react';

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Rich metadata overlay for all repositories
  const projectMetadataMap = {
    'Multi-Document-RAG-System-with-Source-Citation': {
      title: 'DocuRAG — Multi-Document RAG with Citations',
      flagshipBadge: 'Flagship RAG System',
      isFlagship: true,
      priority: 1,
      category: 'AI / GenAI',
      description: 'Enterprise-ready Retrieval-Augmented Generation (RAG) platform to ingest multi-format enterprise documents (PDF, DOCX, TXT, MD), vector index them into Pinecone & local cosine storage, and synthesize strictly grounded Gemini answers with page-level source citations.',
      highlights: [
        'Multi-format parser (.pdf, .docx, .txt, .md) preserving page-level metadata',
        'Strict grounding prompt guardrails eliminating hallucinations in LLM output',
        'Interactive Source Inspector drawer showing exact evidence excerpts & confidence scores'
      ],
      topics: ['RAG', 'LangChain', 'FastAPI', 'Gemini AI', 'Pinecone'],
      language: 'TypeScript',
      homepage: 'https://multi-document-rag-system-with-sour.vercel.app',
      html_url: 'https://github.com/Mithun-png/Multi-Document-RAG-System-with-Source-Citation'
    },
    'Multi_MarketPlace-AI': {
      title: 'OmniShop AI — Multi-Marketplace Intelligence',
      flagshipBadge: 'Flagship AI Agent',
      isFlagship: true,
      priority: 2,
      category: 'AI / GenAI',
      description: 'AI-powered, RAG-based shopping assistant and price intelligence engine that parses natural language queries, unifies Amazon & Flipkart listings, computes Value-for-Money (0-100) scores, and generates grounded Gemini recommendations.',
      highlights: [
        'Natural Language query parser extracting budget limits, brands & specific specs',
        'Multi-marketplace schema normalization & live savings calculation',
        'Multi-factor Value-for-Money scoring model assessing spec ratio'
      ],
      topics: ['AI Agents', 'LLM', 'Gemini AI', 'RAG', 'FastAPI'],
      language: 'Python',
      homepage: 'https://github.com/Mithun-png/Multi_MarketPlace-AI',
      html_url: 'https://github.com/Mithun-png/Multi_MarketPlace-AI'
    },
    'MediCheck': {
      title: 'MediCheck — OCR Healthcare System',
      flagshipBadge: 'Full Stack Healthcare AI',
      isFlagship: true,
      priority: 3,
      category: 'Full Stack',
      description: 'Healthcare web application integrating Tesseract OCR to extract pharmaceutical data from medicine labels and prescriptions in real-time.',
      highlights: [
        'Real-time Tesseract OCR for label & prescription text extraction',
        'Clean component-based React interface consuming backend API endpoints'
      ],
      topics: ['React.js', 'Node.js', 'Tesseract OCR', 'REST APIs'],
      language: 'JavaScript',
      homepage: 'https://medi-check-sable.vercel.app',
      html_url: 'https://github.com/Mithun-png/MediCheck'
    },
    'Prime-Trade-Task-Dashboard': {
      title: 'Prime Trade Analytics Dashboard',
      flagshipBadge: 'Web App',
      isFlagship: false,
      priority: 5,
      category: 'Full Stack',
      description: 'Comprehensive trading and analytics dashboard featuring interactive visual charts, secure JWT authentication, and modular state management.',
      highlights: [
        'Interactive financial data visualization and dynamic task tracker',
        'Secure JWT authentication and protected API routes'
      ],
      topics: ['React.js', 'Node.js', 'JWT Auth', 'Chart.js'],
      language: 'JavaScript',
      homepage: 'https://prime-trade-task-dashboard.vercel.app',
      html_url: 'https://github.com/Mithun-png/Prime-Trade-Task-Dashboard'
    },
    'Khilangi-frontend': {
      title: 'Khilangi E-Commerce Storefront',
      flagshipBadge: 'Frontend App',
      isFlagship: false,
      priority: 6,
      category: 'Frontend',
      description: 'Modern storefront UI for apparel commerce with product catalog filtering, cart persistence, and sleek micro-interactions.',
      highlights: [
        'Dynamic product filtering, search, and category sorting',
        'Persistent cart state using localStorage and React context'
      ],
      topics: ['React.js', 'Tailwind CSS', 'E-Commerce', 'State Management'],
      language: 'JavaScript',
      homepage: 'https://khilangi-frontend.vercel.app',
      html_url: 'https://github.com/Mithun-png/Khilangi-frontend'
    },
    'Recipe-finder-app': {
      title: 'Culinary AI Recipe Finder',
      flagshipBadge: 'Utility App',
      isFlagship: false,
      priority: 7,
      category: 'Frontend',
      description: 'Interactive culinary recipe explorer that queries culinary APIs to provide instant recipe discovery by ingredients, dietary restrictions, and meal types.',
      highlights: [
        'Ingredient-based recipe discovery and nutritional breakdowns',
        'Responsive culinary layout with filterable tags'
      ],
      topics: ['React.js', 'Recipe API', 'JavaScript', 'Tailwind CSS'],
      language: 'JavaScript',
      homepage: 'https://recipe-finder-app-ruddy-omega.vercel.app',
      html_url: 'https://github.com/Mithun-png/Recipe-finder-app'
    },
    'Quiz-app': {
      title: 'Dynamic Skill Assessment Platform',
      flagshipBadge: 'Interactive App',
      isFlagship: false,
      priority: 8,
      category: 'Frontend',
      description: 'Interactive quiz and assessment engine featuring timed challenges, live score tracking, and automated question randomization.',
      highlights: [
        'Timed assessment flow with real-time score calculation',
        'Interactive review and answer analysis summary'
      ],
      topics: ['JavaScript', 'HTML5', 'CSS3', 'Assessment Engine'],
      language: 'JavaScript',
      homepage: 'https://quiz-app-rho-lake.vercel.app',
      html_url: 'https://github.com/Mithun-png/Quiz-app'
    },
    'Social-Media-Platform': {
      title: 'Full Stack Social Networking Platform',
      flagshipBadge: 'Social Network',
      isFlagship: false,
      priority: 9,
      category: 'Full Stack',
      description: 'Community social networking platform with user authentication, feed timeline, post creation with media attachments, and interactive comments.',
      highlights: [
        'User profile management, following feed, and like/comment interactions',
        'REST API backend with secure session handling'
      ],
      topics: ['React.js', 'Node.js', 'Express', 'Social API', 'MongoDB'],
      language: 'JavaScript',
      homepage: 'https://github.com/Mithun-png/Social-Media-Platform',
      html_url: 'https://github.com/Mithun-png/Social-Media-Platform'
    }
  };

  const fetchGithubRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://api.github.com/users/Mithun-png/repos?sort=updated&per_page=30');
      if (!response.ok) {
        throw new Error('Failed to fetch repositories from GitHub API');
      }
      const data = await response.json();
      
      const nonForked = data.filter(repo => !repo.fork);
      
      const sorted = nonForked.sort((a, b) => {
        const priorityA = projectMetadataMap[a.name]?.priority ?? 99;
        const priorityB = projectMetadataMap[b.name]?.priority ?? 99;
        return priorityA - priorityB;
      });

      setRepos(sorted);
    } catch (err) {
      console.warn("GitHub API error, using curated fallback repository data:", err);
      // Curated robust fallback data
      const fallbackRepos = Object.entries(projectMetadataMap).map(([name, meta]) => ({
        name,
        description: meta.description,
        topics: meta.topics,
        homepage: meta.homepage,
        html_url: meta.html_url,
        language: meta.language,
        stargazers_count: meta.isFlagship ? 4 : 2,
        forks_count: meta.isFlagship ? 2 : 1,
        isFlagship: meta.isFlagship
      }));
      setRepos(fallbackRepos);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubRepos();
  }, []);

  // Filter Categories
  const categories = ['All', 'AI / GenAI', 'Full Stack', 'Frontend'];

  const filteredRepos = useMemo(() => {
    return repos.filter(repo => {
      const customMeta = projectMetadataMap[repo.name] || {};
      const repoCategory = customMeta.category || 'Frontend';
      const matchesCat = selectedCategory === 'All' || repoCategory === selectedCategory;

      const title = customMeta.title || repo.name;
      const desc = repo.description || '';
      const topics = repo.topics || [];
      const q = searchQuery.toLowerCase();

      const matchesSearch = !searchQuery || 
        title.toLowerCase().includes(q) || 
        desc.toLowerCase().includes(q) ||
        topics.some(t => t.toLowerCase().includes(q)) ||
        (repo.language && repo.language.toLowerCase().includes(q));

      return matchesCat && matchesSearch;
    });
  }, [repos, selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-600/5 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-red-600/4 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">
            <BrainCircuit className="w-3.5 h-3.5 text-[#ef233c]" />
            <span>AI Systems & Software Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-manrope text-white tracking-tight">
            Featured <span className="text-gradient-primary">Projects & AI Repositories</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
            Production-ready AI applications, Multi-Document RAG systems with source citations, autonomous agents, and full-stack software built by <a href="https://github.com/Mithun-png" target="_blank" rel="noreferrer" className="font-mono underline text-[#ef233c] hover:text-white">@Mithun-png</a>.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-black/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-lg">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects (RAG, Gemini, React...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black border border-white/10 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-red-500/60 font-sans transition-all"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#ef233c] text-white shadow-[0_0_15px_rgba(239,35,60,0.4)]'
                    : 'bg-black text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}

            <button
              onClick={fetchGithubRepos}
              className="p-2 rounded-full bg-black border border-white/10 text-zinc-400 hover:text-[#ef233c] hover:border-red-500/40 transition-all ml-auto cursor-pointer"
              title="Refresh Projects"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#ef233c]' : ''}`} />
            </button>
          </div>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20 text-center space-y-4 font-mono text-sm text-zinc-400">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#ef233c]" />
            <p>Fetching and loading project architecture data...</p>
          </div>
        )}

        {/* Project Cards Grid */}
        {!loading && (
          <>
            <div className="mb-6 text-xs font-mono text-zinc-400 flex items-center justify-between">
              <span>Showing {filteredRepos.length} verified software & AI projects</span>
              {selectedCategory !== 'All' && (
                <span>Category: <strong className="text-[#ef233c]">{selectedCategory}</strong></span>
              )}
            </div>

            {filteredRepos.length === 0 ? (
              <div className="py-16 text-center bg-black/60 rounded-2xl border border-white/10">
                <p className="text-zinc-400 font-mono text-sm">No projects match the query "{searchQuery}".</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                  {filteredRepos.map((repo, idx) => {
                    const customMeta = projectMetadataMap[repo.name] || {};
                    const isFlagship = customMeta.isFlagship || repo.isFlagship;
                    const displayTitle = customMeta.title || repo.name;
                    const demoUrl = repo.homepage;
                    const highlights = customMeta.highlights || [];

                    return (
                      <motion.div
                        key={repo.name || repo.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35, delay: idx * 0.04 }}
                        whileHover={{ y: -8, scale: 1.015 }}
                        className={`glass-card rounded-2xl p-6 flex flex-col justify-between group transition-all duration-300 shadow-xl relative overflow-hidden ${
                          isFlagship 
                            ? 'border-red-500/40 shadow-[0_0_25px_rgba(239,35,60,0.15)] hover:border-red-500/70 hover:shadow-[0_0_35px_rgba(239,35,60,0.3)]'
                            : 'border-white/10 hover:border-red-500/40 hover:shadow-[0_0_25px_rgba(239,35,60,0.15)]'
                        } ${isFlagship ? 'md:col-span-2 lg:col-span-1' : ''}`}
                      >
                        
                        {/* Glow Accent Stripe for Flagships */}
                        {isFlagship && (
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ef233c] via-rose-500 to-[#d90429]" />
                        )}

                        <div className="space-y-4">
                          
                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2">
                            {customMeta.flagshipBadge ? (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold flex items-center gap-1 border bg-red-500/15 text-red-300 border-red-500/40">
                                <Sparkles className="w-3 h-3 shrink-0 text-[#ef233c]" />
                                {customMeta.flagshipBadge}
                              </span>
                            ) : (
                              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                                {customMeta.category || 'PROJECT'}
                              </span>
                            )}

                            {repo.language && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-black border border-red-500/30 text-red-300 shrink-0">
                                {repo.language}
                              </span>
                            )}
                          </div>

                          {/* Card Title */}
                          <div>
                            <h3 className="text-base sm:text-lg font-bold font-manrope text-white transition-colors line-clamp-2 flex items-start gap-2 group-hover:text-red-100">
                              <FolderGit2 className="w-4.5 h-4.5 shrink-0 mt-1 text-[#ef233c]" />
                              <span>{displayTitle}</span>
                            </h3>
                            <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                              repo: @Mithun-png/{repo.name}
                            </p>
                          </div>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed line-clamp-3 min-h-[3.8rem] font-light">
                            {repo.description || "Production-grade software application engineered by Mithun S featuring clean architecture and high-performance APIs."}
                          </p>

                          {/* Key Highlights Bullet Points (for Flagship & featured repos) */}
                          {highlights && highlights.length > 0 && (
                            <div className="pt-1 space-y-1.5 bg-black/70 p-3 rounded-xl border border-white/5">
                              <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider block">
                                Core Capabilities:
                              </span>
                              <ul className="space-y-1 text-[11px] text-zinc-300 font-light">
                                {highlights.slice(0, 3).map((item, hIdx) => (
                                  <li key={hIdx} className="flex items-start gap-1.5 leading-snug">
                                    <CheckCircle2 className="w-3 h-3 shrink-0 mt-0.5 text-[#ef233c]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Topic Tags */}
                          {repo.topics && repo.topics.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {repo.topics.slice(0, 6).map(topic => (
                                <span key={topic} className="px-2 py-0.5 rounded text-[10px] font-mono bg-black border border-white/5 text-zinc-300 group-hover:border-red-500/30">
                                  #{topic}
                                </span>
                              ))}
                            </div>
                          )}

                        </div>

                        {/* Action Footer */}
                        <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between gap-3">
                          
                          <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                            {repo.stargazers_count > 0 && (
                              <span className="flex items-center gap-1 text-red-400">
                                <Star className="w-3.5 h-3.5" />
                                {repo.stargazers_count}
                              </span>
                            )}
                            {repo.forks_count > 0 && (
                              <span className="flex items-center gap-1 text-zinc-400">
                                <GitFork className="w-3.5 h-3.5" />
                                {repo.forks_count}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2.5 ml-auto">
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-mono text-zinc-200 border border-white/10 hover:border-red-500/40 hover:text-white transition-all"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Code →</span>
                            </a>

                            {demoUrl && (
                              <a
                                href={demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-[#ef233c] hover:bg-red-600 text-white shadow-[0_0_15px_rgba(239,35,60,0.3)] transition-all"
                              >
                                <span>Live Demo</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>

                        </div>

                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
}
