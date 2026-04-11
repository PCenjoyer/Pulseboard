import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchAudits, fetchAudit, runAudit, fetchCompare, fetchHistory } from '@/api/audits';

export function useAudits(options?: { url?: string; enabled?: boolean }) {
  const { url, enabled = true } = options ?? {};
  return useQuery({
    queryKey: ['audits', url],
    queryFn: () => fetchAudits(url),
    enabled,
  });
}

export function useAudit(id: string) {
  return useQuery({
    queryKey: ['audit', id],
    queryFn: () => fetchAudit(id),
    enabled: !!id,
  });
}

export function useRunAudit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (url: string) => runAudit(url),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audits'] });
    },
  });
}

export function useCompare(urlA: string, urlB: string) {
  return useQuery({
    queryKey: ['compare', urlA, urlB],
    queryFn: () => fetchCompare(urlA, urlB),
    enabled: !!urlA && !!urlB,
  });
}

export function useHistory(url: string) {
  return useQuery({
    queryKey: ['history', url],
    queryFn: () => fetchHistory(url),
    enabled: !!url,
  });
}
