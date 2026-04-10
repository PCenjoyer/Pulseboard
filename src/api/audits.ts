import { api } from './client';
import type { AuditResult, HistoryEntry, CompareResult } from '@/types';

export function fetchAudits(url?: string): Promise<AuditResult[]> {
  const params = url ? `?url=${encodeURIComponent(url)}` : '';
  return api.get<AuditResult[]>(`/audits${params}`);
}

export function fetchAudit(id: string): Promise<AuditResult> {
  return api.get<AuditResult>(`/audits/${id}`);
}

export function runAudit(url: string): Promise<AuditResult> {
  return api.post<AuditResult>('/audits', { url });
}

export function fetchCompare(urlA: string, urlB: string): Promise<CompareResult> {
  return api.get<CompareResult>(
    `/audits/compare?urlA=${encodeURIComponent(urlA)}&urlB=${encodeURIComponent(urlB)}`
  );
}

export function fetchHistory(url: string): Promise<HistoryEntry[]> {
  return api.get<HistoryEntry[]>(`/history/${encodeURIComponent(url)}`);
}
