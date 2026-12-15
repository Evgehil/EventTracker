import { useEffect, useState } from 'react';

type Loader<T> = (signal: AbortSignal) => Promise<T>;

interface Result<T> {
  loader: Loader<T>;
  version: number;
  data?: T;
  error?: unknown;
}

export function useData<T>(loader: Loader<T>) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<Result<T>>();

  useEffect(() => {
    const controller = new AbortController();
    void loader(controller.signal).then(
      data => {
        if (!controller.signal.aborted) {
          setResult({ loader, version, data });
        }
      },
      error => {
        if (!controller.signal.aborted) {
          setResult({ loader, version, error });
        }
      },
    );
    return () => controller.abort();
  }, [loader, version]);

  const current = result?.loader === loader && result.version === version ? result : undefined;
  return {
    data: current?.data,
    error: current?.error,
    loading: !current,
    reload: () => setVersion(value => value + 1),
  };
}
