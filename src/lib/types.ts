export type ClaimType = 'employer' | 'credential' | 'wallet';
export type VerificationStatus = 'pending' | 'verified' | 'failed' | 'ambiguous';
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
export type JobType = 'bio' | 'impersonation' | 'wallet' | 'batch';
export type JobStatus = 'queued' | 'processing' | 'completed' | 'failed';

export interface BioClaim {
  id: string;
  profileId: string;
  claimType: ClaimType;
  claimValue: string;
  verificationStatus: VerificationStatus;
  sourceApis: string[];
  apiResponses: Record<string, unknown>;
  validatedAt: string;
  createdAt: string;
}

export interface ImpersonationDetection {
  id: string;
  originalHandle: string;
  submittedHandle: string;
  levenshteinDistance: number;
  normalizedDistance: number;
  visualSimilarityScore: number;
  avatarHashMatch: boolean;
  typoSquattingPattern: string;
  riskLevel: RiskLevel;
  confidenceScore: number;
  detectionMetadata: Record<string, unknown>;
  createdAt: string;
}

export interface WalletRiskAssessment {
  id: string;
  walletAddress: string;
  chain: string;
  riskScore: number;
  chainalysisRiskLevel: string;
  etherscanLabels: string[];
  scamReports: number;
  lastTransactionAt: string;
  assessmentData: Record<string, unknown>;
  cachedAt: string;
}

export interface VerificationJob {
  id: string;
  jobType: JobType;
  status: JobStatus;
  priority: number;
  payload: Record<string, unknown>;
  results: Record<string, unknown>;
  webhookUrl: string;
  completedAt: string;
  createdAt: string;
}