
export enum NarrativeAngle {
  AuthorityBuilder = 'Authority Builder',
  CategoryCreator = 'Category Creator',
  ContrarianPOV = 'Contrarian POV',
  SystemsExpert = 'Systems/Process Expert',
  PersonalBrand = 'Personal Brand Growth',
  RevenueFocused = 'Revenue/ROI Focused'
}

export enum TonePreference {
  SoftConversational = 'Soft conversational',
  Analytical = 'Analytical',
  Bold = 'Bold',
  Minimal = 'Minimal',
  Strategic = 'Strategic',
  DirectRespectful = 'Direct but respectful',
  Curious = 'Curious',
  InsightLed = 'Insight-led'
}

export enum PainPoint {
  NoInbound = 'Not generating inbound leads',
  InconsistentContent = 'Inconsistent content',
  LowEngagement = 'Low engagement',
  PoorPositioning = 'Poor positioning clarity',
  NoDifferentiation = 'No differentiation',
  LowConversion = 'Struggling to convert attention',
  InvisibleScaling = 'Scaling but invisible'
}

export enum OfferType {
  FreeTool = 'Free Tool',
  FreeAudit = 'Free Audit',
  FreeConsultation = 'Free Consultation Call'
}

export enum CTAStyle {
  SoftCuriosity = 'Soft curiosity',
  DirectAsk = 'Direct ask',
  OfferFirst = 'Offer first, ask later'
}

export interface CampaignConfig {
  clientName: string;
  companyName: string;
  productOutcome: string;
  targetIndustry: string;
  primaryProblem: string;
  narrativeAngles: NarrativeAngle[];
  tone: TonePreference;
  icpJobTitle: string;
  icpIndustry: string;
  painPoints: string[];
  followUpCount: number;
  offerType: OfferType;
  toolDetails?: {
    name: string;
    description: string;
  };
  ctaStyle: CTAStyle;
  initialStrategicNotes: string;
}

export interface MessageVersion {
  content: string;
}

export interface MessageBlock {
  title: string;
  subtitle?: string;
  versions: MessageVersion[];
}

export interface CampaignOutput {
  strategySummary: string;
  appliedConstraintsSummary?: string;
  connectionNote: MessageBlock;
  followUps: MessageBlock[];
}
