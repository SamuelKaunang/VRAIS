import api from '@/lib/axios';

export interface VerificationResult {
  certificate_id: string;
  authenticity_score: number;
  verification_method: string;
  badge_type: string;
  status: string;
  certificate_url: string;
  details?: Record<string, unknown>;
}

// Layer Verification (Method B) - Upload PSD/Procreate/Clip file
export const verifyWithLayer = async (file: File, title: string): Promise<VerificationResult> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('title', title);

  const response = await api.post<VerificationResult>('/verify/layer', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// WIP Verification (Method A) - Upload 3 progress files
export const verifyWithWIP = async (
  sketch: File,
  flatColor: File,
  final: File,
  title: string
): Promise<VerificationResult> => {
  const formData = new FormData();
  formData.append('sketch', sketch);
  formData.append('flat_color', flatColor);
  formData.append('final', final);
  formData.append('title', title);

  const response = await api.post<VerificationResult>('/verify/wip', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// C2PA Verification (Method C) - Upload image with C2PA metadata
export const verifyWithC2PA = async (file: File, title: string): Promise<VerificationResult> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('title', title);

  const response = await api.post<VerificationResult>('/verify/c2pa', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
