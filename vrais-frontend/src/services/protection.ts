/**
 * Protection Service - Handles Glaze/Nightshade protection API calls
 */

import api from '@/lib/axios';

export type ProtectionType = 'glaze' | 'nightshade' | 'watermark';
export type JobStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface ProtectionJob {
  job_id: string;
  status: JobStatus;
  progress: number;
  protection_type: ProtectionType;
  output_file?: string;
  error_message?: string;
  created_at: string;
  started_at?: string;
  completed_at?: string;
}

export interface SubmitProtectionRequest {
  certificate_id?: string;
  protection_type: ProtectionType;
  file_path?: string;
}

export interface ToggleProtectionRequest {
  enabled: boolean;
  certificate_id?: string;
}

export interface QueueStats {
  total_jobs: number;
  pending_jobs: number;
  processing_jobs: number;
  completed_jobs: number;
  failed_jobs: number;
}

/**
 * Submit a new protection job to the queue
 */
export async function submitProtectionJob(request: SubmitProtectionRequest): Promise<{ job_id: string; status: JobStatus }> {
  const response = await api.post('/protection/submit', request);
  return response.data.data;
}

/**
 * Get the status of a protection job
 */
export async function getProtectionJobStatus(jobId: string): Promise<ProtectionJob> {
  const response = await api.get(`/protection/status/${jobId}`);
  return response.data.data;
}

/**
 * Get all protection jobs for the current user
 */
export async function getUserProtectionJobs(): Promise<ProtectionJob[]> {
  const response = await api.get('/protection/jobs');
  return response.data.data;
}

/**
 * Toggle Glaze protection for user's artworks
 */
export async function toggleGlazeProtection(enabled: boolean, certificateId?: string): Promise<{ glaze_enabled: boolean }> {
  const response = await api.post('/protection/toggle', {
    enabled,
    certificate_id: certificateId,
  });
  return response.data.data;
}

/**
 * Poll for job completion with exponential backoff
 */
export async function pollJobUntilComplete(
  jobId: string,
  onProgress?: (job: ProtectionJob) => void,
  maxAttempts: number = 60,
  initialInterval: number = 1000
): Promise<ProtectionJob> {
  let attempts = 0;
  let interval = initialInterval;
  
  while (attempts < maxAttempts) {
    const job = await getProtectionJobStatus(jobId);
    
    if (onProgress) {
      onProgress(job);
    }
    
    if (job.status === 'completed' || job.status === 'failed') {
      return job;
    }
    
    // Wait before next poll
    await new Promise(resolve => setTimeout(resolve, interval));
    
    // Exponential backoff (cap at 5 seconds)
    interval = Math.min(interval * 1.5, 5000);
    attempts++;
  }
  
  throw new Error('Job polling timeout');
}
