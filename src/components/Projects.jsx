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
  AlertCircle
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  const { isPurple } = useTheme();

  const accentColor = isPurple ? 'text-[#c084fc]' : 'text-[#00ff66]';

  // Fallback live demo mappings
  const demoFallbackMap = {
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

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#020617] border-t border-slate-900">
      
      {/* Background Glow */}
      <div className={`absolute top-1/3 left-1/4 w-[500px] h-[500px] blur-[180px] rounded-full pointer-events-none transition-colors duration-500 ${
        isPurple ? 'bg-purple-500/5' : 'bg-green-500/5'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono transition-colors duration-500 ${
            isPurple ? 'text-purple-300' : 'text-green-300'
          }`}>
            <FolderGit2 className={`w-3.5 h-3.5 ${accentColor}`} />
            <span>GitHub Projects Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient-primary">Software Projects</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            All original repositories fetched live from <a href="https://github.com/Mithun-png" target="_blank" rel="noreferrer" className={`font-mono underline hover:text-slate-200 ${accentColor}`}>@Mithun-png</a> via the GitHub API.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#0b1329]/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800">
          
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects by name, tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none font-sans transition-all ${
                isPurple ? 'focus:border-purple-500/60' : 'focus:border-green-500/60'
              }`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all duration-200 cursor-pointer ${
                  selectedLanguage === lang
                    ? isPurple
                      ? 'bg-[#c084fc] text-slate-950 shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                      : 'bg-[#00ff66] text-slate-950 shadow-[0_0_15px_rgba(34,197,94,0.4)]'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {lang}
              </button>
            ))}

            <button
              onClick={fetchGithubRepos}
              className={`p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 transition-all ml-auto cursor-pointer ${
                isPurple ? 'hover:text-[#c084fc] hover:border-purple-500/40' : 'hover:text-[#00ff66] hover:border-green-500/40'
              }`}
              title="Refresh Repositories"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? `animate-spin ${accentColor}` : ''}`} />
            </button>
          </div>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20 text-center space-y-4 font-mono text-sm text-slate-400">
            <RefreshCw className={`w-8 h-8 animate-spin mx-auto ${accentColor}`} />
            <p>Fetching repositories directly from GitHub...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="py-12 bg-[#0b1329] rounded-2xl p-6 text-center space-y-3 border border-red-500/30 max-w-md mx-auto">
            <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
            <p className="text-slate-300 text-sm font-semibold">{error}</p>
            <button
              onClick={fetchGithubRepos}
              className={`px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono ${
                isPurple ? 'text-purple-300' : 'text-green-300'
              }`}
            >
              Retry
            </button>
          </div>
        )}

        {/* Distinct Project Cards Grid */}
        {!loading && !error && (
          <>
            <div className="mb-4 text-xs font-mono text-slate-400 flex items-center justify-between">
              <span>Displaying {filteredRepos.length} original software projects</span>
              {selectedLanguage !== 'All' && (
                <span>Filter: <strong className={accentColor}>{selectedLanguage}</strong></span>
              )}
            </div>

            {filteredRepos.length === 0 ? (
              <div className="py-16 text-center bg-[#0b1329] rounded-2xl border border-slate-800">
                <p className="text-slate-400 font-mono text-sm">No software projects match your search query.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                  {filteredRepos.map((repo, idx) => {
                    const demoUrl = repo.homepage || demoFallbackMap[repo.name];

                    return (
                      <motion.div
                        key={repo.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35, delay: idx * 0.04 }}
                        whileHover={{ y: -8, scale: 1.015 }}
                        className={`bg-[#0b1329]/95 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between group transition-all duration-300 shadow-lg ${
                          isPurple 
                            ? 'hover:border-purple-500/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]' 
                            : 'hover:border-green-500/60 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]'
                        }`}
                      >
                        
                        <div className="space-y-4">
                          
                          {/* Card Header */}
                          <div className="flex items-start justify-between gap-3">
                            <h3 className={`text-lg font-bold text-white transition-colors line-clamp-1 flex items-center gap-2 ${
                              isPurple ? 'group-hover:text-purple-300' : 'group-hover:text-green-300'
                            }`}>
                              <FolderGit2 className={`w-4.5 h-4.5 shrink-0 ${accentColor}`} />
                              <span>{repo.name}</span>
                            </h3>

                            {repo.language && (
                              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-slate-950 border shrink-0 ${
                                isPurple ? 'text-purple-300 border-purple-500/30' : 'text-green-300 border-green-500/30'
                              }`}>
                                {repo.language}
                              </span>
                            )}
                          </div>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed min-h-[3.75rem]">
                            {repo.description || "Software repository developed by Mithun S featuring clean architecture, REST APIs, and responsive design."}
                          </p>

                          {/* Topic Tags */}
                          {repo.topics && repo.topics.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {repo.topics.slice(0, 4).map(topic => (
                                <span key={topic} className={`px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 border border-slate-800 ${
                                  isPurple ? 'text-purple-300' : 'text-green-300'
                                }`}>
                                  #{topic}
                                </span>
                              ))}
                            </div>
                          )}

                        </div>

                        {/* Action Footer */}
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

                          <div className="flex items-center gap-2.5 ml-auto">
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-xs font-mono text-slate-200 border border-slate-800 transition-all ${
                                isPurple ? 'hover:text-purple-300 hover:border-purple-500/40' : 'hover:text-green-300 hover:border-green-500/40'
                              }`}
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Code →</span>
                            </a>

                            {demoUrl && (
                              <a
                                href={demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all ${
                                  isPurple
                                    ? 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-[0_0_12px_rgba(168,85,247,0.2)]'
                                    : 'bg-green-500/10 hover:bg-green-500/20 text-green-300 border-green-500/40 shadow-[0_0_12px_rgba(34,197,94,0.2)]'
                                }`}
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
