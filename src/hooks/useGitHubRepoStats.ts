import { useEffect, useState } from 'react';

export interface GitHubRepoMeta {
  fullName: string;
  language: string | null;
  updatedAt: string;
  stars: number;
}

const CACHE_PREFIX = 'mmr_gh_repo_v1_';

function readCachedRepoMeta(repoPath?: string): GitHubRepoMeta | null {
  if (!repoPath || typeof window === 'undefined') {
    return null;
  }
  try {
    const cached = window.sessionStorage.getItem(`${CACHE_PREFIX}${repoPath}`);
    if (cached) {
      return JSON.parse(cached) as GitHubRepoMeta;
    }
  } catch {
    // Ignore storage restrictions
  }
  return null;
}

/**
 * Fetches live public GitHub repository metadata client-side (static SPA safe)
 * with sessionStorage caching and silent fallback if offline or in unit tests.
 */
export function useGitHubRepoStats(
  repoPath?: string,
): GitHubRepoMeta | null {
  const [prevRepoPath, setPrevRepoPath] = useState<string | undefined>(
    repoPath,
  );
  const [meta, setMeta] = useState<GitHubRepoMeta | null>(() =>
    readCachedRepoMeta(repoPath),
  );

  if (repoPath !== prevRepoPath) {
    setPrevRepoPath(repoPath);
    setMeta(readCachedRepoMeta(repoPath));
  }

  useEffect(() => {
    if (!repoPath || import.meta.env.MODE === 'test') {
      return;
    }
    if (readCachedRepoMeta(repoPath)) {
      return;
    }

    const controller = new AbortController();

    fetch(`https://api.github.com/repos/${repoPath}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('GitHub API unavailable');
        }
        return res.json() as Promise<{
          full_name: string;
          language: string | null;
          updated_at: string;
          stargazers_count: number;
        }>;
      })
      .then((data) => {
        const parsed: GitHubRepoMeta = {
          fullName: data.full_name,
          language: data.language,
          updatedAt: data.updated_at,
          stars: data.stargazers_count,
        };
        setMeta(parsed);
        try {
          window.sessionStorage.setItem(
            `${CACHE_PREFIX}${repoPath}`,
            JSON.stringify(parsed),
          );
        } catch {
          // Ignore storage restrictions
        }
      })
      .catch(() => {
        // Silent fallback to static data
      });

    return () => {
      controller.abort();
    };
  }, [repoPath]);

  return meta;
}
