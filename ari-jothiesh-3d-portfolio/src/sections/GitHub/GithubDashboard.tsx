import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Code2,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useTheme } from '../../hooks/useTheme';

interface GithubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

const CACHE_KEY = 'ajr-github-cache-v1';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

const FALLBACK_USER: GithubUser = {
  login: 'arijothiesh-r',
  name: 'Ari Jothiesh',
  avatar_url: 'https://avatars.githubusercontent.com/u/241564062?v=4',
  html_url: 'https://github.com/arijothiesh-r',
  public_repos: 8,
  followers: 1,
  following: 1,
  bio: null,
};

const FALLBACK_REPOS: GithubRepo[] = [
  {
    id: 1494230288,
    name: 'AI_Data_Cleaning',
    html_url: 'https://github.com/arijothiesh-r/AI_Data_Cleaning',
    description:
      'Python prototype for automating data cleaning workflows with FastAPI, Pandas, Streamlit, and optional LangGraph/OpenAI recommendations.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-12T18:31:31Z',
  },
  {
    id: 1,
    name: 'IPL-Match',
    html_url: 'https://github.com/arijothiesh-r/IPL-Match',
    description:
      'Exploratory data analysis of historical IPL match data in Python and Jupyter Notebook.',
    language: 'Jupyter Notebook',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-22T13:53:14Z',
  },
  {
    id: 2,
    name: 'Email-Spam-Detection',
    html_url: 'https://github.com/arijothiesh-r/Email-Spam-Detection',
    description:
      'NLP and Multinomial Naive Bayes email/SMS spam classifier with TF-IDF and Streamlit UI.',
    language: 'Jupyter Notebook',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-09-15T11:01:11Z',
  },
  {
    id: 3,
    name: 'Data-Analysis-Dashboard',
    html_url: 'https://github.com/arijothiesh-r/Data-Analysis-Dashboard',
    description:
      'Power BI dashboard analyzing Superstore sales and profitability — KPIs, time-series trends, product/segment performance, and geographic insights.',
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-02-02T11:55:17Z',
  },
  {
    id: 4,
    name: 'Google-Pay-Expense-Sharing',
    html_url: 'https://github.com/arijothiesh-r/Google-Pay-Expense-Sharing',
    description: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-11T12:26:10Z',
  },
  {
    id: 5,
    name: 'Portfolio',
    html_url: 'https://github.com/arijothiesh-r/Portfolio',
    description: null,
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-08-27T11:05:30Z',
  },
];

const FEATURED_REPO_NAMES = new Set([
  'AI_Data_Cleaning',
  'IPL-Match',
  'Email-Spam-Detection',
  'Data-Analysis-Dashboard',
]);

const LANG_COLORS: Record<string, string> = {
  Python: '#19CFA1',
  'Jupyter Notebook': '#5D8BFF',
  HTML: '#D7B77D',
  TypeScript: '#3B82F6',
  JavaScript: '#F59E0B',
};

export const GithubDashboard: React.FC = () => {
  const { reducedMotion } = useTheme();
  const username = import.meta.env.VITE_GITHUB_USERNAME || PROFILE.githubUsername;

  const [user, setUser] = useState<GithubUser>(FALLBACK_USER);
  const [repos, setRepos] = useState<GithubRepo[]>(FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sourceNote, setSourceNote] = useState<'live' | 'cache' | 'fallback'>('live');

  const loadGithub = useCallback(
    async (bypassCache = false) => {
      setLoading(true);
      setErrorMsg(null);

      if (!bypassCache) {
        try {
          const raw = localStorage.getItem(CACHE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw) as {
              ts: number;
              user: GithubUser;
              repos: GithubRepo[];
            };
            if (Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
              setUser(parsed.user);
              setRepos(parsed.repos);
              setSourceNote('cache');
              setLoading(false);
              return;
            }
          }
        } catch {
          // ignore cache parse errors
        }
      }

      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 9000);

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
            signal: controller.signal,
          }),
        ]);
        clearTimeout(timer);

        if (userRes.status === 403 || reposRes.status === 403) {
          throw new Error('GitHub API rate limit reached. Showing verified snapshot.');
        }
        if (!userRes.ok || !reposRes.ok) {
          throw new Error('Unable to reach GitHub REST API. Showing verified snapshot.');
        }

        const userData = (await userRes.json()) as GithubUser;
        const repoData = (await reposRes.json()) as GithubRepo[];

        if (userData?.login && Array.isArray(repoData)) {
          setUser(userData);
          setRepos(repoData);
          setSourceNote('live');
          try {
            localStorage.setItem(
              CACHE_KEY,
              JSON.stringify({ ts: Date.now(), user: userData, repos: repoData })
            );
          } catch {
            // ignore storage errors
          }
        }
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'GitHub API unavailable. Showing verified snapshot.'
        );
        setSourceNote('fallback');
      } finally {
        setLoading(false);
      }
    },
    [username]
  );

  useEffect(() => {
    void loadGithub(false);
  }, [loadGithub]);

  // Language distribution computed strictly from retrieved repository primary languages
  const languageDistribution = useMemo(() => {
    const counts = new Map<string, number>();
    let totalSpecified = 0;
    repos.forEach((r) => {
      if (r.language) {
        counts.set(r.language, (counts.get(r.language) || 0) + 1);
        totalSpecified += 1;
      }
    });
    if (totalSpecified === 0) return [];
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / totalSpecified) * 100),
        color: LANG_COLORS[name] || '#9CAAC0',
      }))
      .sort((a, b) => b.count - a.count);
  }, [repos]);

  const sortedRepos = useMemo(() => {
    return [...repos].sort((a, b) => {
      const aFeat = FEATURED_REPO_NAMES.has(a.name) ? 1 : 0;
      const bFeat = FEATURED_REPO_NAMES.has(b.name) ? 1 : 0;
      if (aFeat !== bFeat) return bFeat - aFeat;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
  }, [repos]);

  return (
    <section id="github" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              08 · Open Source Activity
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              GitHub Dashboard
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
              Live public repository telemetry fetched from the GitHub REST API with automatic
              caching and verified fallback metadata.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadGithub(true)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Refreshing…' : 'Refresh GitHub'}</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110"
              style={{
                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              }}
            >
              <Github className="h-3.5 w-3.5" />
              <span>View Full Profile</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </motion.div>

        {errorMsg && (
          <div className="mb-6 flex items-center gap-2.5 rounded-2xl border border-[var(--accent-metallic)]/40 bg-[var(--bg-card)] px-4 py-3 text-xs text-[var(--text-secondary)]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[var(--accent-metallic)]" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Profile & Language Distribution Card */}
          <aside className="lg:col-span-4 glass-panel rounded-3xl p-6 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={user.avatar_url}
                alt={`${user.login} GitHub avatar`}
                className="h-16 w-16 rounded-2xl border border-[var(--border-strong)] object-cover"
                loading="lazy"
              />
              <div className="min-w-0">
                <h3 className="truncate font-display text-lg font-bold text-[var(--text-primary)]">
                  {user.name || PROFILE.fullName}
                </h3>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
                >
                  @{user.login}
                </a>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Source: {sourceNote === 'live' ? 'Live GitHub API' : sourceNote === 'cache' ? 'Cached API' : 'Verified Snapshot'}
                </p>
              </div>
            </div>

            {user.bio && (
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{user.bio}</p>
            )}

            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-3.5 text-center">
              <div>
                <span className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {user.public_repos}
                </span>
                <span className="block font-mono text-[10px] uppercase text-[var(--text-muted)]">
                  Repos
                </span>
              </div>
              <div>
                <span className="font-display text-xl font-bold text-[var(--accent-primary)]">
                  {user.followers}
                </span>
                <span className="block font-mono text-[10px] uppercase text-[var(--text-muted)]">
                  Followers
                </span>
              </div>
              <div>
                <span className="font-display text-xl font-bold text-[var(--accent-secondary)]">
                  {user.following}
                </span>
                <span className="block font-mono text-[10px] uppercase text-[var(--text-muted)]">
                  Following
                </span>
              </div>
            </div>

            {/* Language Distribution (derived strictly from retrieved repo primary languages) */}
            {languageDistribution.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Repository Languages
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    By repo primary lang
                  </span>
                </div>

                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                  {languageDistribution.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                      title={`${lang.name}: ${lang.count} repos (${lang.pct}%)`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-1.5">
                  {languageDistribution.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between text-xs text-[var(--text-secondary)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        <span>{lang.name}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-primary)]">
                        {lang.count} ({lang.pct}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Repositories Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sortedRepos.map((repo) => {
              const isFeatured = FEATURED_REPO_NAMES.has(repo.name);
              const updatedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });

              return (
                <article
                  key={repo.id}
                  className={`glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5 ${
                    isFeatured ? 'border-[var(--border-strong)]' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-display text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                      >
                        <Code2 className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </a>
                      {isFeatured && (
                        <span className="shrink-0 rounded-full bg-[var(--accent-primary)]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                          Featured
                        </span>
                      )}
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]">
                    <div className="flex items-center gap-3">
                      <span>{repo.language || 'Other / BI'}</span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 text-[var(--accent-metallic)]" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" />
                        {repo.forks_count}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span>{updatedDate}</span>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${repo.name} on GitHub`}
                        className="text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Repo</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
