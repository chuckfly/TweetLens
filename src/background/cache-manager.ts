import Dexie, { type EntityTable } from 'dexie';
import type { AnalysisResult } from '../shared/types';
import { CACHE_EXPIRY_HOURS } from '../shared/constants';

interface CachedAnalysis extends AnalysisResult {
  expiresAt: number;
}

const db = new Dexie('TweetLensCache') as Dexie & {
  analyses: EntityTable<CachedAnalysis, 'tweetId'>;
};

db.version(1).stores({
  analyses: 'tweetId, analyzedAt, expiresAt',
});

export async function getCachedAnalysis(tweetId: string): Promise<AnalysisResult | null> {
  const cached = await db.analyses.get(tweetId);
  if (!cached) return null;
  
  if (Date.now() > cached.expiresAt) {
    await db.analyses.delete(tweetId);
    return null;
  }
  
  return cached;
}

export async function cacheAnalysis(result: AnalysisResult): Promise<void> {
  const expiresAt = Date.now() + CACHE_EXPIRY_HOURS * 60 * 60 * 1000;
  await db.analyses.put({ ...result, expiresAt });
}

export async function clearExpiredCache(): Promise<number> {
  const now = Date.now();
  return await db.analyses.where('expiresAt').below(now).delete();
}

export async function clearAllCache(): Promise<void> {
  await db.analyses.clear();
}

export async function getCacheSize(): Promise<number> {
  return await db.analyses.count();
}

export async function getRecentAnalyses(limit: number = 50): Promise<AnalysisResult[]> {
  return await db.analyses
    .orderBy('analyzedAt')
    .reverse()
    .limit(limit)
    .toArray();
}
