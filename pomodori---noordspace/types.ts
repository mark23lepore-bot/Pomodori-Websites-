export enum CultureType {
  NETHERLANDS = 'NETHERLANDS',
  SPAIN = 'SPAIN',
  ITALY = 'ITALY',
  GREECE = 'GREECE',
  MEXICO = 'MEXICO'
}

export interface ManifestoItem {
  country: string;
  title: string;
  description: string;
  color: string;
  textColor: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}