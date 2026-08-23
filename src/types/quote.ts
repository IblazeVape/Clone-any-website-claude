import type { ServiceId } from "@/lib/site-data";

export interface ContactDetails {
  fullName: string;
  email: string;
  phone: string;
  hearAbout: string;
  additionalInfo: string;
}

export interface HouseMoveDetails {
  fromPostcode: string;
  toPostcode: string;
  propertySize: string;
  accessIssues: string[];
  preferredDate: string;
  flexibleDate: string;
  needsPacking: string;
  needsStorage: string;
  fragileItems: string;
}

export interface OfficeMoveDetails {
  currentPostcode: string;
  newPostcode: string;
  workstations: string;
  itEquipment: string;
  outOfHours: string;
  preferredDate: string;
  additionalNotes: string;
}

export interface SingleItemDetails {
  pickupPostcode: string;
  deliveryPostcode: string;
  itemDescription: string;
  dimensions: string;
  dateNeeded: string;
  pickupGroundFloor: string;
  deliveryGroundFloor: string;
}

export interface PackingDetails {
  postcode: string;
  roomsToPack: string;
  hasBoxes: string;
  packingDate: string;
  moveDate: string;
}

export interface StorageDetails {
  postcode: string;
  itemsToStore: string;
  volume: string;
  duration: string;
  accessRequired: string;
  startDate: string;
}

export interface InternationalDetails {
  fromCountry: string;
  fromPostcode: string;
  toCountry: string;
  toCity: string;
  propertySize: string;
  estimatedVolume: string;
  targetDate: string;
  customsHelp: string;
  specialItems: string;
}

export interface QuoteFormData {
  service: ServiceId | "";
  houseMove: HouseMoveDetails;
  officeMove: OfficeMoveDetails;
  singleItem: SingleItemDetails;
  packing: PackingDetails;
  storage: StorageDetails;
  international: InternationalDetails;
  contact: ContactDetails;
  agreedToContact: boolean;
}

export const initialQuoteFormData: QuoteFormData = {
  service: "",
  houseMove: {
    fromPostcode: "",
    toPostcode: "",
    propertySize: "",
    accessIssues: [],
    preferredDate: "",
    flexibleDate: "",
    needsPacking: "",
    needsStorage: "",
    fragileItems: "",
  },
  officeMove: {
    currentPostcode: "",
    newPostcode: "",
    workstations: "",
    itEquipment: "",
    outOfHours: "",
    preferredDate: "",
    additionalNotes: "",
  },
  singleItem: {
    pickupPostcode: "",
    deliveryPostcode: "",
    itemDescription: "",
    dimensions: "",
    dateNeeded: "",
    pickupGroundFloor: "",
    deliveryGroundFloor: "",
  },
  packing: {
    postcode: "",
    roomsToPack: "",
    hasBoxes: "",
    packingDate: "",
    moveDate: "",
  },
  storage: {
    postcode: "",
    itemsToStore: "",
    volume: "",
    duration: "",
    accessRequired: "",
    startDate: "",
  },
  international: {
    fromCountry: "",
    fromPostcode: "",
    toCountry: "",
    toCity: "",
    propertySize: "",
    estimatedVolume: "",
    targetDate: "",
    customsHelp: "",
    specialItems: "",
  },
  contact: {
    fullName: "",
    email: "",
    phone: "",
    hearAbout: "",
    additionalInfo: "",
  },
  agreedToContact: false,
};
