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
  Code2
} from 'lucide-react';

export default function BentoProjects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  // Fallback demo mappings
  const demoFallbackMap = {
    'Multi-Document-RAG-System-with-Source-Citation': 'https://multi-document-rag-system-with-sour.vercel.app',
    'Multi_MarketPlace-AI': 'https://github.com/Mithun-png/Multi_MarketPlace-AI',
    'MediCheck': 'https://medi-check-sable.vercel.app',
    'Voice-to-text-desktop': 'https://voice-to-text-desktop-rlm7.vercel.app',
    'Prime-Trade-Task-Dashboard': 'https://prime-trade-task-dashboard.vercel.app',
    'Khilangi-frontend': 'https://khilangi-frontend.vercel.app',
  };

  const fetchGithubRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://api.github.com/users/Mithun-png/repos?per_page=100&sort=updated');
      if (!response.ok) {
        throw new Error(`Failed to fetch GitHub repos (${response.status})`);
      }
      const data = await response.json();
      
      // Filter out forks AND exclude meta/profile/portfolio repos: mithun-png, mithun-portfolio, my-portfolio
      const ignoredRepoNames = ['mithun-png', 'mithun-portfolio', 'my-portfolio', 'portfolio'];
      
      const filteredOriginalRepos = data.filter(repo => {
        const isFork = repo.fork;
        const isMeta = ignoredRepoNames.includes(repo.name.toLowerCase());
        return !isFork && !isMeta;
      });
      
      setRepos(filteredOriginalRepos);
    } catch (err) {
      console.error("GitHub fetch error:", err);
      setError(err.message || 'Failed to fetch repositories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubRepos();
  }, []);

  const filteredRepos = useMemo(() => {
    return repos.filter(repo => {
      const matchesLang = selectedLanguage === 'All' || repo.language === selectedLanguage;
      if (!searchQuery.trim()) return matchesLang;

      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        repo.name.toLowerCase().includes(query) ||
        (repo.description && repo.description.toLowerCase().includes(query)) ||
        (repo.language && repo.language.toLowerCase().includes(query)) ||
        (repo.topics && repo.topics.some(t => t.toLowerCase().includes(query)));

      return matchesLang && matchesSearch;
    });
  }, [repos, selectedLanguage, searchQuery]);

  const languages = useMemo(() => {
    return ['All', ...new Set(repos.map(r => r.language).filter(Boolean))];
  }, [repos]);

  // Derive SCOPE TECH tags from repository metadata or language
  const getScopeTechTags = (repo) => {
    const tags = [];
    if (repo.language) tags.push(repo.language);
    if (repo.topics && repo.topics.length > 0) {
      repo.topics.forEach(t => {
        if (!tags.includes(t)) tags.push(t);
      });
    }
    // Add domain specific tags based on project name if topics are empty
    if (repo.name === 'Multi-Document-RAG-System-with-Source-Citation') tags.push('RAG', 'LangChain', 'FastAPI', 'Pinecone', 'Gemini AI', 'TypeScript');
    if (repo.name === 'Multi_MarketPlace-AI') tags.push('AI Agents', 'RAG', 'Gemini AI', 'FastAPI', 'Python', 'APScheduler');
    if (repo.name === 'MediCheck') tags.push('React', 'Flask', 'Groq API', 'AI');
    if (repo.name === 'Voice-to-text-desktop') tags.push('TypeScript', 'React', 'Desktop');
    if (repo.name === 'Prime-Trade-Task-Dashboard') tags.push('React', 'Node.js', 'MongoDB', 'JWT');

    return tags.slice(0, 5);
  };

  return (
    <section id="projects" className="py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">// PROJECTS BENTO GRID</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-1">
              Featured <span className="text-gradient-cyan">Repositories</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search repos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400/60 font-mono"
              />
            </div>

            {/* Language filter pills */}
            {languages.map(lang => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                  selectedLanguage === lang
                    ? 'bg-cyan-400 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {lang}
              </button>
            ))}

            <button
              onClick={fetchGithubRepos}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-colors"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center space-y-3 font-mono text-xs text-slate-400">
            <RefreshCw className="w-6 h-6 text-cyan-400 animate-spin mx-auto" />
            <p>Fetching repositories from GitHub API...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="py-12 bento-card p-6 text-center space-y-3 border-red-500/30 max-w-md mx-auto">
            <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
            <p className="text-slate-300 text-xs font-mono">{error}</p>
            <button
              onClick={fetchGithubRepos}
              className="px-4 py-2 rounded-lg bg-slate-950 text-cyan-300 text-xs font-mono border border-slate-800"
            >
              Retry
            </button>
          </div>
        )}

        {/* Bento Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredRepos.map((repo, idx) => {
                const demoUrl = repo.homepage || demoFallbackMap[repo.name];
                const scopeTags = getScopeTechTags(repo);

                return (
                  <motion.div
                    key={repo.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    className="bento-card p-6 flex flex-col justify-between group transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]"
                  >
                    <div className="space-y-4">
                      
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1 flex items-center gap-2">
                          <FolderGit2 className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
                          <span>{repo.name}</span>
                        </h3>

                        {repo.language && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-950 text-cyan-300 border border-slate-800 shrink-0">
                            {repo.language}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 min-h-[3.5rem]">
                        {repo.description || "Software repository developed by Mithun S featuring clean architecture and modular code."}
                      </p>

                      {/* SCOPE TECH Pill Badges */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                          SCOPE TECH:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {scopeTags.map(tag => (
                            <span
                              key={tag}
                              className="bento-pill px-2 py-0.5 rounded text-cyan-300/90 hover:border-cyan-400/40 transition-colors"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Footer Links */}
                    <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                        {repo.stargazers_count > 0 && (
                          <span className="flex items-center gap-1 text-yellow-400">
                            <Star className="w-3.5 h-3.5" />
                            {repo.stargazers_count}
                          </span>
                        )}
                        {repo.forks_count > 0 && (
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5" />
                            {repo.forks_count}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 ml-auto">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-900 text-xs font-mono text-slate-300 hover:text-cyan-300 border border-slate-800 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code →</span>
                        </a>

                        {demoUrl && (
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/10 hover:bg-cyan-400/20 text-xs font-mono font-bold text-cyan-300 border border-cyan-400/40 transition-all shadow-[0_0_12px_rgba(34,211,238,0.15)]"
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

      </div>
    </section>
  );
}
