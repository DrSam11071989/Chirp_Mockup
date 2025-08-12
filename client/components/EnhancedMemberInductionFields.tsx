import {
  User,
  Mail,
  Phone,
  Calendar,
  Home,
  Building,
  Briefcase,
  GraduationCap,
  Globe,
  Heart,
  Users,
  Crown,
  Star,
  Diamond,
  DollarSign,
  FileText,
  Shield,
  Camera,
  Car,
  Plane,
  Wine,
  Trophy,
  Target,
  CheckCircle,
  AlertCircle,
  Upload,
  MapPin,
  UserCheck,
} from "lucide-react";

export interface EnhancedInductionField {
  id: string;
  label: string;
  type: "text" | "email" | "phone" | "select" | "multiselect" | "textarea" | "date" | "number" | "file" | "address" | "radio" | "checkbox";
  category: "personal" | "professional" | "preferences" | "financial" | "club" | "social" | "documents" | "membership" | "employment" | "references" | "background" | "activities" | "legal";
  isRequired: boolean;
  placeholder?: string;
  options?: string[];
  description?: string;
  icon: any;
  validation?: (value: string) => boolean | string;
  acceptedFormats?: string[];
  maxSize?: string;
  dependsOn?: string; // Field ID that this field depends on
  dependsOnValue?: string | string[]; // Value(s) that trigger showing this field
  subFields?: EnhancedInductionField[]; // For compound fields like address
}

export const enhancedInductionFields: EnhancedInductionField[] = [
  // Membership Type Section
  {
    id: "membershipType",
    label: "Type of Membership Applying For",
    type: "radio",
    category: "membership",
    isRequired: true,
    icon: Crown,
    options: ["Full Golf", "Sports", "Social", "Wait List"],
    description: "Select the type of membership you are applying for"
  },

  // Applicant's Personal Information
  {
    id: "maritalStatus",
    label: "Marital Status",
    type: "radio",
    category: "personal",
    isRequired: true,
    icon: Heart,
    options: ["Single", "Married", "Divorced", "Widow"],
    description: "Current marital status"
  },

  {
    id: "prefix",
    label: "Prefix",
    type: "select",
    category: "personal",
    isRequired: false,
    icon: User,
    options: ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof.", "Rev.", "Hon."],
    placeholder: "Select prefix"
  },

  {
    id: "firstName",
    label: "First Name",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: User,
    placeholder: "Enter your first name"
  },

  {
    id: "middleName",
    label: "Middle Name",
    type: "text",
    category: "personal",
    isRequired: false,
    icon: User,
    placeholder: "Enter your middle name"
  },

  {
    id: "lastName",
    label: "Last Name",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: User,
    placeholder: "Enter your last name"
  },

  // Birth Information
  {
    id: "birthDate",
    label: "Birth Date",
    type: "date",
    category: "personal",
    isRequired: true,
    icon: Calendar,
    description: "Your date of birth"
  },

  {
    id: "birthCity",
    label: "City of Birth",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: MapPin,
    placeholder: "City where you were born"
  },

  {
    id: "birthState",
    label: "State/Province of Birth",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: MapPin,
    placeholder: "State or province where you were born"
  },

  // Contact Information
  {
    id: "mobilePhone",
    label: "Mobile Phone",
    type: "phone",
    category: "personal",
    isRequired: true,
    icon: Phone,
    placeholder: "+1 (555) 123-4567"
  },

  {
    id: "homePhone",
    label: "Home Phone",
    type: "phone",
    category: "personal",
    isRequired: false,
    icon: Phone,
    placeholder: "+1 (555) 123-4567"
  },

  {
    id: "email",
    label: "Email Address",
    type: "email",
    category: "personal",
    isRequired: true,
    icon: Mail,
    placeholder: "your.email@example.com"
  },

  // Main Residence Information
  {
    id: "mainResidenceStreet",
    label: "Street Address",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: Home,
    placeholder: "123 Main Street"
  },

  {
    id: "mainResidenceApt",
    label: "Apartment, Suite, etc.",
    type: "text",
    category: "personal",
    isRequired: false,
    icon: Home,
    placeholder: "Apt 2B, Suite 100, etc."
  },

  {
    id: "mainResidenceCity",
    label: "City",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: MapPin,
    placeholder: "Your city"
  },

  {
    id: "mainResidenceState",
    label: "State/Province",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: MapPin,
    placeholder: "Your state or province"
  },

  {
    id: "mainResidenceZip",
    label: "ZIP / Postal Code",
    type: "text",
    category: "personal",
    isRequired: true,
    icon: MapPin,
    placeholder: "12345 or A1B 2C3"
  },

  // Education
  {
    id: "educationLevel",
    label: "Highest Level of Education Completed",
    type: "radio",
    category: "professional",
    isRequired: true,
    icon: GraduationCap,
    options: ["High School", "Some College", "Bachelor's Degree", "Master's degree", "Doctoral degree", "Other"]
  },

  // Billing Preferences
  {
    id: "billingMethod",
    label: "Preferred Method of Billing",
    type: "radio",
    category: "preferences",
    isRequired: true,
    icon: Mail,
    options: ["Standard Mail", "Email", "Both"]
  },

  // Secondary Residence
  {
    id: "hasSecondaryResidence",
    label: "Do you have a Secondary Residence?",
    type: "radio",
    category: "personal",
    isRequired: true,
    icon: Home,
    options: ["Yes", "No"]
  },

  {
    id: "secondaryResidenceAddress",
    label: "Secondary Residence Address",
    type: "textarea",
    category: "personal",
    isRequired: false,
    icon: Home,
    placeholder: "Complete address of secondary residence",
    dependsOn: "hasSecondaryResidence",
    dependsOnValue: "Yes"
  },

  // Dependents
  {
    id: "hasUnmarriedDependents",
    label: "Do you have an Unmarried Dependent(s), under the age of 24 years of age, living at home or attending school on a full-time basis?",
    type: "radio",
    category: "social",
    isRequired: true,
    icon: Users,
    options: ["Yes", "No"]
  },

  {
    id: "dependentsDetails",
    label: "Details of Dependents",
    type: "textarea",
    category: "social",
    isRequired: false,
    icon: Users,
    placeholder: "Please provide details about your dependents",
    dependsOn: "hasUnmarriedDependents",
    dependsOnValue: "Yes"
  },

  // Employment Information
  {
    id: "occupationCurrent",
    label: "Occupation of Applicant",
    type: "text",
    category: "employment",
    isRequired: true,
    icon: Briefcase,
    placeholder: "Current occupation (or former if retired)"
  },

  {
    id: "yearsEmployed",
    label: "Years Employed",
    type: "number",
    category: "employment",
    isRequired: true,
    icon: Calendar,
    placeholder: "Number of years in current position"
  },

  {
    id: "businessName",
    label: "Business Name",
    type: "text",
    category: "employment",
    isRequired: true,
    icon: Building,
    placeholder: "Name of your employer/business"
  },

  {
    id: "businessCity",
    label: "Business City",
    type: "text",
    category: "employment",
    isRequired: true,
    icon: MapPin,
    placeholder: "City where you work"
  },

  {
    id: "businessState",
    label: "Business State/Province",
    type: "text",
    category: "employment",
    isRequired: true,
    icon: MapPin,
    placeholder: "State/province where you work"
  },

  // Club Membership and Organizations
  {
    id: "currentClubName",
    label: "Name of Club",
    type: "text",
    category: "club",
    isRequired: true,
    icon: Building,
    placeholder: "Current or previous club memberships"
  },

  {
    id: "currentClubPhone",
    label: "Club Phone",
    type: "phone",
    category: "club",
    isRequired: false,
    icon: Phone,
    placeholder: "Club contact number"
  },

  {
    id: "currentClubAddress",
    label: "Club Street Address",
    type: "text",
    category: "club",
    isRequired: false,
    icon: MapPin,
    placeholder: "Club address"
  },

  {
    id: "currentClubCity",
    label: "Club City",
    type: "text",
    category: "club",
    isRequired: false,
    icon: MapPin,
    placeholder: "Club city"
  },

  {
    id: "currentClubState",
    label: "Club State/Province",
    type: "text",
    category: "club",
    isRequired: false,
    icon: MapPin,
    placeholder: "Club state/province"
  },

  {
    id: "letterOfGoodStanding",
    label: "Upload Letter of Good Standing",
    type: "file",
    category: "documents",
    isRequired: false,
    icon: Upload,
    acceptedFormats: [".pdf", ".doc", ".docx", ".jpg", ".png"],
    maxSize: "5MB",
    description: "Letter of good standing from current/previous club"
  },

  // Windstar Sponsor
  {
    id: "sponsorName",
    label: "Sponsor Name",
    type: "text",
    category: "references",
    isRequired: true,
    icon: UserCheck,
    placeholder: "Windstar member who sponsors you"
  },

  {
    id: "sponsorYearsKnown",
    label: "Years Known Sponsor",
    type: "number",
    category: "references",
    isRequired: true,
    icon: Calendar,
    placeholder: "How many years have you known your sponsor"
  },

  {
    id: "sponsorEmail",
    label: "Sponsor Email Address",
    type: "email",
    category: "references",
    isRequired: true,
    icon: Mail,
    placeholder: "Sponsor's email address"
  },

  {
    id: "sponsorPhone",
    label: "Sponsor Phone",
    type: "phone",
    category: "references",
    isRequired: true,
    icon: Phone,
    placeholder: "Sponsor's phone number"
  },

  // Personal References
  {
    id: "reference1Name",
    label: "Name of First Reference",
    type: "text",
    category: "references",
    isRequired: true,
    icon: UserCheck,
    placeholder: "First personal reference name"
  },

  {
    id: "reference1YearsKnown",
    label: "Years Known First Reference",
    type: "number",
    category: "references",
    isRequired: true,
    icon: Calendar,
    placeholder: "Years known"
  },

  {
    id: "reference1Phone",
    label: "First Reference Phone",
    type: "phone",
    category: "references",
    isRequired: true,
    icon: Phone,
    placeholder: "Reference phone number"
  },

  {
    id: "reference1Email",
    label: "First Reference Email",
    type: "email",
    category: "references",
    isRequired: true,
    icon: Mail,
    placeholder: "Reference email address"
  },

  {
    id: "reference2Name",
    label: "Name of Second Reference",
    type: "text",
    category: "references",
    isRequired: true,
    icon: UserCheck,
    placeholder: "Second personal reference name"
  },

  {
    id: "reference2YearsKnown",
    label: "Years Known Second Reference",
    type: "number",
    category: "references",
    isRequired: true,
    icon: Calendar,
    placeholder: "Years known"
  },

  {
    id: "reference2Phone",
    label: "Second Reference Phone",
    type: "phone",
    category: "references",
    isRequired: true,
    icon: Phone,
    placeholder: "Reference phone number"
  },

  {
    id: "reference2Email",
    label: "Second Reference Email",
    type: "email",
    category: "references",
    isRequired: true,
    icon: Mail,
    placeholder: "Reference email address"
  },

  // Bank Reference
  {
    id: "bankInstitutionName",
    label: "Bank Institution Name",
    type: "text",
    category: "financial",
    isRequired: true,
    icon: Building,
    placeholder: "Your primary bank name"
  },

  {
    id: "bankContactName",
    label: "Bank Contact Name",
    type: "text",
    category: "financial",
    isRequired: true,
    icon: UserCheck,
    placeholder: "Bank contact person"
  },

  {
    id: "bankCity",
    label: "Bank City",
    type: "text",
    category: "financial",
    isRequired: true,
    icon: MapPin,
    placeholder: "Bank location city"
  },

  {
    id: "bankState",
    label: "Bank State/Province",
    type: "text",
    category: "financial",
    isRequired: true,
    icon: MapPin,
    placeholder: "Bank location state/province"
  },

  // Background Check Questions
  {
    id: "felonyConviction",
    label: "As the Applicant and/or Designated User of this membership, have either you or your spouse been convicted of a Felony?",
    type: "radio",
    category: "background",
    isRequired: true,
    icon: Shield,
    options: ["Yes", "No"]
  },

  {
    id: "clubIssues",
    label: "As the Applicant and/or Designated user of this membership, have either you or your spouse posted a late payment, been suspended, or been expelled for cause from a Club?",
    type: "radio",
    category: "background",
    isRequired: true,
    icon: AlertCircle,
    options: ["Yes", "No"]
  },

  // Activities and Interests (for Applicant)
  {
    id: "golfApplicant",
    label: "Golf - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Applicant enjoys golf"
  },

  {
    id: "golfSpouse",
    label: "Golf - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Spouse enjoys golf",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "golfGroupsApplicant",
    label: "Golf Groups - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Users,
    description: "Applicant interested in golf groups"
  },

  {
    id: "golfGroupsSpouse",
    label: "Golf Groups - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Users,
    description: "Spouse interested in golf groups",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "cyclingClubApplicant",
    label: "Cycling Club - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Applicant interested in cycling"
  },

  {
    id: "cyclingClubSpouse",
    label: "Cycling Club - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Spouse interested in cycling",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "fitnessClassesApplicant",
    label: "Fitness Classes - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Applicant interested in fitness classes"
  },

  {
    id: "fitnessClassesSpouse",
    label: "Fitness Classes - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Spouse interested in fitness classes",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "tennisApplicant",
    label: "Tennis - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Applicant plays tennis"
  },

  {
    id: "tennisSpouse",
    label: "Tennis - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Spouse plays tennis",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "wineClubApplicant",
    label: "Wine Club - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Wine,
    description: "Applicant interested in wine club"
  },

  {
    id: "wineClubSpouse",
    label: "Wine Club - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Wine,
    description: "Spouse interested in wine club",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "wellnessCenterApplicant",
    label: "Wellness Center - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Heart,
    description: "Applicant interested in wellness center"
  },

  {
    id: "wellnessCenterSpouse",
    label: "Wellness Center - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Heart,
    description: "Spouse interested in wellness center",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "mahjongApplicant",
    label: "Mahjong - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Star,
    description: "Applicant plays mahjong"
  },

  {
    id: "mahjongSpouse",
    label: "Mahjong - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Star,
    description: "Spouse plays mahjong",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "fishingClubApplicant",
    label: "Fishing Club - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Applicant interested in fishing"
  },

  {
    id: "fishingClubSpouse",
    label: "Fishing Club - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Trophy,
    description: "Spouse interested in fishing",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "bridgeApplicant",
    label: "Bridge - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Star,
    description: "Applicant plays bridge"
  },

  {
    id: "bridgeSpouse",
    label: "Bridge - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Star,
    description: "Spouse plays bridge",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "audubonClubApplicant",
    label: "Audubon Club - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Star,
    description: "Applicant interested in audubon club"
  },

  {
    id: "audubonClubSpouse",
    label: "Audubon Club - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: Star,
    description: "Spouse interested in audubon club",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "bookClubApplicant",
    label: "Book Club - Applicant",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: FileText,
    description: "Applicant interested in book club"
  },

  {
    id: "bookClubSpouse",
    label: "Book Club - Spouse",
    type: "checkbox",
    category: "activities",
    isRequired: false,
    icon: FileText,
    description: "Spouse interested in book club",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  },

  {
    id: "otherActivities",
    label: "Other Activities or Personal Interests",
    type: "textarea",
    category: "activities",
    isRequired: false,
    icon: Star,
    placeholder: "Describe any other activities or interests you and your spouse enjoy"
  },

  // Legal Consent
  {
    id: "membershipConsent",
    label: "Consent",
    type: "checkbox",
    category: "legal",
    isRequired: true,
    icon: CheckCircle,
    description: "The undersigned hereby applies for a Membership in Windstar Club, Inc., a Florida not-for-profit corporation (\"the Club), and agrees to pay to Windstar Club Inc., a non-refundable membership contribution, known as the Membership Initiation Fee."
  },

  {
    id: "informationReleaseConsent",
    label: "Information Release Authorization",
    type: "checkbox",
    category: "legal",
    isRequired: true,
    icon: Shield,
    description: "The undersigned authorizes any person or organization to disclose and release any requested information to Windstar on Naples Bay, or its agents, regarding this membership application."
  },

  {
    id: "bylawsAcknowledgment",
    label: "By-Laws and Rules Acknowledgment",
    type: "checkbox",
    category: "legal",
    isRequired: true,
    icon: FileText,
    description: "The undersigned acknowledges the receipt and understanding of the Club By-Laws and Club Rules."
  },

  {
    id: "mediaPermission",
    label: "Media Permission",
    type: "checkbox",
    category: "legal",
    isRequired: true,
    icon: Camera,
    description: "The undersigned grants Windstar on Naples Bay permission to use my likeness in a photograph, video, or other digital media (\"photo\") in any and all of its publications, including web-based publications, without payment or other consideration."
  },

  {
    id: "salesTaxAcknowledgment",
    label: "Sales Tax Acknowledgment",
    type: "checkbox",
    category: "legal",
    isRequired: true,
    icon: DollarSign,
    description: "I acknowledge that the State of Florida is presently challenging clubs, claiming sales tax is due on certain equity joining amounts. I understand that if it is ultimately determined that sales tax is due, the Club will bill me the sales tax due plus any interest thereon."
  },

  // Spouse Signature (if married)
  {
    id: "spouseSignatureRequired",
    label: "Spouse Signature",
    type: "checkbox",
    category: "legal",
    isRequired: false,
    icon: Heart,
    description: "If the Applicant is married, the signature of each spouse is required.",
    dependsOn: "maritalStatus",
    dependsOnValue: "Married"
  }
];

export const enhancedCategoryOrder = ["membership", "personal", "employment", "club", "references", "financial", "background", "activities", "legal"];

export const enhancedCategoryIcons = {
  membership: Crown,
  personal: User,
  employment: Briefcase,
  club: Building,
  references: UserCheck,
  financial: DollarSign,
  background: Shield,
  activities: Trophy,
  legal: CheckCircle
};

export const enhancedCategoryTitles = {
  membership: "Membership Type",
  personal: "Personal Information",
  employment: "Employment Information",
  club: "Club Memberships & Organizations",
  references: "Sponsors & References",
  financial: "Financial Information",
  background: "Background Verification",
  activities: "Activities & Interests",
  legal: "Legal Agreements & Consent"
};
