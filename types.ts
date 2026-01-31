
export interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export interface EditResult {
  imageUrl: string;
  prompt: string;
}

export interface FileData {
  base64: string;
  mimeType: string;
}
