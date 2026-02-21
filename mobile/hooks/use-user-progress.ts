import { useEffect, useState } from 'react';
import { fetchFromApi } from '@/lib/api';
import { UserProgress, mockProgress } from '@/data/user-progress';

type ApiUser = {
  username?: string;
  level?: number;
  badges?: string[];
};

type ApiProgress = {
  totalXP?: number;
  weeklyXP?: number;
  stars?: number;
  streakDays?: number;
  completedChallengeIds?: string[];
};

const toProgress = (user?: ApiUser, progress?: ApiProgress): UserProgress => {
  return {
    username: user?.username || mockProgress.username,
    level: user?.level || mockProgress.level,
    totalXP: progress?.totalXP ?? mockProgress.totalXP,
    stars: progress?.stars ?? mockProgress.stars,
    badges: user?.badges?.length ?? mockProgress.badges,
    streakDays: progress?.streakDays ?? mockProgress.streakDays,
    weeklyXP: progress?.weeklyXP ?? mockProgress.weeklyXP,
    completedChallengeIds: progress?.completedChallengeIds ?? mockProgress.completedChallengeIds,
  };
};

export function useUserProgress() {
  const [data, setData] = useState<UserProgress>(mockProgress);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchFromApi('/users/me'), fetchFromApi('/users/progress')])
      .then(([userRes, progressRes]) => {
        if (!mounted) return;
        setData(toProgress(userRes, progressRes));
      })
      .catch(() => {
        if (!mounted) return;
        setData(mockProgress);
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return { data, loading };
}
