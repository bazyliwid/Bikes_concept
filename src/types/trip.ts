export type HighlightIconKey =
  | 'route'
  | 'mountain'
  | 'bus'
  | 'bed'
  | 'utensils'
  | 'car';

export interface TripHighlight {
  id: string;
  title: string;
  primaryValue: string;
  details: string[];
  icon: HighlightIconKey;
}

export interface ExperiencePillar {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface HourlyScheduleItem {
  time: string;
  label: string;
  description: string;
}

export interface TripDay {
  dayNumber: number;
  stageNumber?: number;
  title: string;
  shortRoute: string;
  subtitle: string;
  distanceKm?: number;
  elevationGainM?: number;
  timeWindow: string;
  accommodation: string;
  meals: string;
  routeColor?: string;
  highlight: string;
  description: string;
  elevationSvg?: string;
  elevationRange?: string;
  image: string;
  imageCaption: string;
}

export interface RoutePin {
  number: string;
  name: string;
  stageLabel: string;
  dayNumber: number;
  colorHex: string;
}

export interface TourGuide {
  name: string;
  role: string;
  photo: string;
  bio: string[];
  specialties: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  location: string;
  orientation: 'landscape' | 'portrait';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export interface TripData {
  brandName: string;
  brandLogo: string;
  slug: string;
  regionTag: string;
  title: string;
  subtitle: string;
  dateRange: string;
  durationSummary: string;
  totalDistanceKm: number;
  totalElevationM: number;
  surfaceSplit: string;
  recommendedBikes: string[];
  pricePln: number;
  optionalBusPln: number;
  groupSize: string;
  availabilityLabel: string;
  heroImage: string;
  heroTags: string[];
  introLines: string[];
  aboutParagraphs: string[];
  conceptPoints: string[];
  highlights: TripHighlight[];
  pillars: ExperiencePillar[];
  hourlySchedule: HourlyScheduleItem[];
  days: TripDay[];
  routeMapImage: string;
  komootEmbedUrl: string;
  komootCollectionUrl: string;
  routePins: RoutePin[];
  attractions: string[];
  included: string[];
  notIncluded: string[];
  guide: TourGuide;
  gallery: GalleryPhoto[];
  faqs: FaqItem[];
}
