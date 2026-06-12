// Core Status types mapped to the documentation
export type DataStatus = 
  | 'draft' 
  | 'pending_sync' 
  | 'staged' 
  | 'conflict' 
  | 'validated' 
  | 'rejected' 
  | 'rolled_back';

export type AlertStatus = 'warning' | 'recording';

// Shared type for a coordinate
export interface GeoPoint {
  lat: number;
  lng: number;
}

export type ProducerStatus = 'Actif' | 'Inactif' | 'Décédé' | 'Sorti';

export interface HouseholdMember {
  id: string;
  name: string;
  age: number;
  relationship: string;
}

export interface ParcelSummary {
  id: string;
  name: string;
  area: number;
  culture: string;
  status: DataStatus;
}

export interface Certification {
  type: string;
  number?: string;
  validUntil?: string;
}

export interface SurveyHistory {
  id: string;
  missionName: string;
  date: string;
  status: DataStatus;
}

export interface ModificationHistory {
  id: string;
  author: string;
  date: string;
  device: string;
  changes: Record<string, { old: string | number; new: string | number }>;
  isRolledBack?: boolean;
}

export interface Producer {
  id: string; // UUID or System ID
  scinpaId: string; // Formatting SCINPA-XXX
  cccId?: string; // Conseil Cafe Cacao ID
  firstName: string;
  lastName: string;
  gender: 'M' | 'F' | 'Autre';
  birthYear?: number;
  nationality?: string;
  phone?: string;
  village: string;
  section: string;
  status: ProducerStatus;
  dataStatus: DataStatus; // E.g., 'validated'
  completeness: number; // 0-100
  lastModified: string;
  parcellesCount: number;
  certifications?: Certification[];
  photoUrl?: string;
  household?: HouseholdMember[];
  parcelles?: ParcelSummary[];
  surveys?: SurveyHistory[];
  history?: ModificationHistory[];
  hasStaging?: boolean;
}

// Data structures for submissions
export interface Submission {
  id: string;
  type: 'update' | 'enrolment' | 'conflict';
  producerId?: string; // empty if enrolment
  producerName: string;
  village: string;
  agentName: string;
  date: string;
  device: string;
  appVersion: string;
  status: DataStatus;
  changes?: Record<string, { old: string | number; new: string | number }>;
  newValues?: Record<string, string | number>;
  conflicts?: Record<string, { base: string; propA: string; propB: string }>;
  alerts?: string[];
  hasPolygon?: boolean;
  calculatedArea?: number; // in hectares
}

// Data structures for field missions
export interface FieldMission {
  id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  downloadState: 'not_downloaded' | 'downloading' | 'ready';
  producers: MissionProducer[];
}

export interface MissionProducer {
  id: string;
  name: string;
  village: string;
  status: 'not_started' | 'in_progress' | 'submitted';
  hasLocalDraft?: boolean;
}
