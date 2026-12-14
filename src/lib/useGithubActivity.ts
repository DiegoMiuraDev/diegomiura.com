import { useEffect, useState } from "react";
import { loadGithubActivity, type GithubActivity } from "./github";

export function useGithubActivity() {
  const [activity, setActivity] = useState<GithubActivity | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    loadGithubActivity()
      .then((next) => {
        if (active) setActivity(next);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return { activity, error, ready: Boolean(activity) || error };
}
