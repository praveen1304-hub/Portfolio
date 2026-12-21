import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BookMarked,
  GitFork,
  Github,
  Star,
  Users,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { projectsData } from '../data/portfolioData';

const LANG_COLORS = {
  Python: '#3776AB',
  JavaScript: '#EAB308',
  TypeScript: '#3178C6',
  HTML: '#E34F26',
  CSS: '#1572B6',
  C: '#2563EB',
  'Jupyter Notebook': '#DA5B0B',
};

function formatUpdatedDate(isoString) {
  if (!isoString) return '';
  try {
    return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date(isoString));
  } catch {
    return '';
  }
}

export default function GitHubActivity() {
  const shouldReduceMotion = useReducedMotion();
  const username = useMemo(() => {
    const cleaned = (portfolioConfig.githubUrl || '').replace(/\/+$/, '');
    return cleaned.split('/').pop() || 'praveen1304-hub';
  }, []);

  const [state, setState] = useState({
    status: 'loading', // loading | ready | fallback
    profile: null,
    repos: [],
  });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadGitHub() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('GitHub API unavailable');
        }

        const [profile, repos] = await Promise.all([profileRes.json(), reposRes.json()]);
        if (!active) return;

        setState({
          status: 'ready',
          profile,
          repos: Array.isArray(repos) ? repos.filter((r) => !r.fork).slice(0, 6) : [],
        });
      } catch {
        if (!active) return;
        setState({ status: 'fallback', profile: null, repos: [] });
      }
    }

    loadGitHub();
    return () => {
      active = false;
      controller.abort();
    };
  }, [username]);

  const totalStars = state.repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);

  return (
    <section id="github" className="section section-tinted github-section">
      <div className="container">
        <div className="github-header-row">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow-pill">
              <Github size={13} aria-hidden="true" />
              <span>Open Source &amp; Code</span>
            </div>
            <h2 className="section-heading">
              GitHub <span>Activity</span>
            </h2>
            <p className="section-subtitle">
              Public repositories and source code from my GitHub profile — built with Python, Flask, React.js, and MySQL.
            </p>
          </motion.div>

          <motion.a
            href={portfolioConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm github-profile-cta"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <Github size={16} aria-hidden="true" />
            <span>@{username}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </motion.a>
        </div>

        <motion.div
          className="github-dashboard"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          {state.status === 'loading' && (
            <div className="github-loading-state" role="status" aria-live="polite">
              <div className="github-skeleton-row">
                <div className="github-skeleton github-skeleton--pill" />
                <div className="github-skeleton github-skeleton--pill" />
                <div className="github-skeleton github-skeleton--pill" />
              </div>
              <div className="github-repos-grid">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="github-skeleton github-skeleton--card" />
                ))}
              </div>
            </div>
          )}

          {state.status === 'ready' && state.profile && (
            <>
              <div className="github-profile-bar">
                <div className="github-profile-id">
                  {state.profile.avatar_url ? (
                    <img
                      src={state.profile.avatar_url}
                      alt={`${username} GitHub avatar`}
                      className="github-avatar"
                      width="48"
                      height="48"
                      loading="lazy"
                    />
                  ) : (
                    <span className="github-avatar-fallback" aria-hidden="true">
                      <Github size={22} />
                    </span>
                  )}
                  <div>
                    <div className="github-handle-name">
                      {state.profile.name || username}
                    </div>
                    <div className="github-handle-sub">{portfolioConfig.githubDisplay}</div>
                  </div>
                </div>

                <div className="github-live-stats">
                  <div className="github-stat-item">
                    <BookMarked size={15} aria-hidden="true" />
                    <strong>{state.profile.public_repos}</strong>
                    <span>Public Repos</span>
                  </div>
                  <div className="github-stat-item">
                    <Users size={15} aria-hidden="true" />
                    <strong>{state.profile.followers}</strong>
                    <span>Followers</span>
                  </div>
                  <div className="github-stat-item">
                    <Star size={15} aria-hidden="true" />
                    <strong>{totalStars}</strong>
                    <span>Recent Stars</span>
                  </div>
                </div>
              </div>

              {state.repos.length > 0 ? (
                <div className="github-repos-grid">
                  {state.repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="github-repo-card"
                    >
                      <div className="github-repo-top">
                        <span className="github-repo-name">{repo.name}</span>
                        <ArrowUpRight size={15} className="github-repo-arrow" aria-hidden="true" />
                      </div>
                      <p className="github-repo-desc">
                        {repo.description || 'Explore the source code and documentation on GitHub.'}
                      </p>
                      <div className="github-repo-meta">
                        {repo.language && (
                          <span className="github-lang">
                            <span
                              className="github-lang-dot"
                              style={{ backgroundColor: LANG_COLORS[repo.language] || '#64748B' }}
                              aria-hidden="true"
                            />
                            <span>{repo.language}</span>
                          </span>
                        )}
                        <span className="github-metric">
                          <Star size={13} aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                        <span className="github-metric">
                          <GitFork size={13} aria-hidden="true" />
                          {repo.forks_count}
                        </span>
                        {repo.updated_at && (
                          <span className="github-updated">
                            {formatUpdatedDate(repo.updated_at)}
                          </span>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="github-empty-note">
                  Visit{' '}
                  <a href={portfolioConfig.githubUrl} target="_blank" rel="noopener noreferrer">
                    {portfolioConfig.githubDisplay}
                  </a>{' '}
                  to view all public repositories and recent commits.
                </p>
              )}
            </>
          )}

          {state.status === 'fallback' && (
            <div className="github-fallback-view">
              <div className="github-profile-bar github-profile-bar--fallback">
                <div className="github-profile-id">
                  <span className="github-avatar-fallback" aria-hidden="true">
                    <Github size={24} />
                  </span>
                  <div>
                    <div className="github-handle-name">{portfolioConfig.name}</div>
                    <div className="github-handle-sub">{portfolioConfig.githubDisplay}</div>
                  </div>
                </div>
                <a
                  href={portfolioConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>Visit GitHub Profile</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <p className="github-fallback-note">
                Live GitHub API metrics are unavailable right now — browse my portfolio repositories directly below or visit my GitHub profile for the latest commits.
              </p>

              <div className="github-repos-grid">
                {projectsData.slice(0, 3).map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-repo-card"
                  >
                    <div className="github-repo-top">
                      <span className="github-repo-name">{proj.id}</span>
                      <ArrowUpRight size={15} className="github-repo-arrow" aria-hidden="true" />
                    </div>
                    <p className="github-repo-desc">{proj.shortDescription}</p>
                    <div className="github-repo-meta">
                      <span className="github-lang">
                        <span
                          className="github-lang-dot"
                          style={{ backgroundColor: LANG_COLORS[proj.technologies[0]] || '#2563EB' }}
                          aria-hidden="true"
                        />
                        <span>{proj.technologies[0]}</span>
                      </span>
                      <span className="github-updated">Portfolio Repo</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
