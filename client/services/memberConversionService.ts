import { Applicant } from "@/pages/Applicants";

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: string;
  memberSince: string;
  status: "Active" | "Inactive" | "Suspended";
  avatar: string;
  address: string;
  lastActivity: string;
  totalSpent: string;
  eventsAttended: number;
  referrals: number;
  satisfaction: number;
  tierColor: string;
  interests: string[];
  
  // Extended member data from application
  applicationData: {
    membershipType: string;
    personalInfo: {
      prefix?: string;
      firstName: string;
      middleName?: string;
      lastName: string;
      birthDate: string;
      birthCity: string;
      birthState: string;
      maritalStatus: string;
      mobilePhone: string;
      homePhone?: string;
      email: string;
      mainResidence: {
        street: string;
        apt?: string;
        city: string;
        state: string;
        zip: string;
      };
      secondaryResidence?: {
        hasSecondary: boolean;
        address?: string;
      };
      dependents?: {
        hasUnmarriedDependents: boolean;
        details?: string;
      };
    };
    
    employmentInfo: {
      occupation: string;
      yearsEmployed: number;
      businessName: string;
      businessCity: string;
      businessState: string;
      educationLevel: string;
    };
    
    clubInfo: {
      currentClubName?: string;
      currentClubPhone?: string;
      currentClubAddress?: string;
      currentClubCity?: string;
      currentClubState?: string;
      letterOfGoodStanding?: File;
    };
    
    references: {
      sponsor: {
        name: string;
        yearsKnown: number;
        email: string;
        phone: string;
      };
      personalReferences: Array<{
        name: string;
        yearsKnown: number;
        phone: string;
        email: string;
      }>;
    };
    
    financialInfo: {
      bankInstitutionName: string;
      bankContactName: string;
      bankCity: string;
      bankState: string;
    };
    
    backgroundCheck: {
      felonyConviction: boolean;
      clubIssues: boolean;
    };
    
    activities: {
      golf: { applicant: boolean; spouse?: boolean };
      golfGroups: { applicant: boolean; spouse?: boolean };
      cyclingClub: { applicant: boolean; spouse?: boolean };
      fitnessClasses: { applicant: boolean; spouse?: boolean };
      tennis: { applicant: boolean; spouse?: boolean };
      wineClub: { applicant: boolean; spouse?: boolean };
      wellnessCenter: { applicant: boolean; spouse?: boolean };
      mahjong: { applicant: boolean; spouse?: boolean };
      fishingClub: { applicant: boolean; spouse?: boolean };
      bridge: { applicant: boolean; spouse?: boolean };
      audubonClub: { applicant: boolean; spouse?: boolean };
      bookClub: { applicant: boolean; spouse?: boolean };
      otherActivities?: string;
    };
    
    legalConsents: {
      membershipConsent: boolean;
      informationReleaseConsent: boolean;
      bylawsAcknowledgment: boolean;
      mediaPermission: boolean;
      salesTaxAcknowledgment: boolean;
      spouseSignatureRequired?: boolean;
    };
    
    preferences: {
      billingMethod: string;
    };
  };
  
  // Original applicant data for reference
  originalApplication: Applicant;
}

export class MemberConversionService {
  /**
   * Convert an approved applicant to a member
   */
  static convertApplicantToMember(applicant: Applicant, applicationFormData?: Record<string, any>): Member {
    const memberSince = new Date().toISOString().split('T')[0];
    
    // Determine tier based on application tier or default mapping
    const tierMapping = {
      "platinum": "Platinum Elite",
      "gold": "Gold Preferred", 
      "silver": "Silver Club",
      "bronze": "Bronze Member"
    };
    
    const tier = tierMapping[applicant.tier] || "Gold Preferred";
    
    // Determine tier color
    const tierColors = {
      "Platinum Elite": "from-amber-500 to-yellow-500",
      "Gold Preferred": "from-yellow-500 to-amber-500",
      "Silver Club": "from-slate-400 to-slate-500",
      "Bronze Member": "from-orange-600 to-orange-700"
    };
    
    const member: Member = {
      id: `member_${applicant.id}`,
      name: applicant.name,
      email: applicant.email,
      phone: applicant.phone,
      tier: tier,
      memberSince: memberSince,
      status: "Active",
      avatar: applicant.initials,
      address: applicant.location,
      lastActivity: new Date().toISOString(),
      totalSpent: "$0",
      eventsAttended: 0,
      referrals: 0,
      satisfaction: 5.0,
      tierColor: tierColors[tier],
      interests: applicant.interests,
      
      applicationData: {
        membershipType: applicationFormData?.membershipType || "Full Golf",
        personalInfo: {
          prefix: applicationFormData?.prefix,
          firstName: applicationFormData?.firstName || applicant.name.split(' ')[0],
          middleName: applicationFormData?.middleName,
          lastName: applicationFormData?.lastName || applicant.name.split(' ').slice(1).join(' '),
          birthDate: applicationFormData?.birthDate || "1980-01-01",
          birthCity: applicationFormData?.birthCity || "Unknown",
          birthState: applicationFormData?.birthState || "Unknown",
          maritalStatus: applicationFormData?.maritalStatus || "Single",
          mobilePhone: applicationFormData?.mobilePhone || applicant.phone,
          homePhone: applicationFormData?.homePhone,
          email: applicant.email,
          mainResidence: {
            street: applicationFormData?.mainResidenceStreet || applicant.location,
            apt: applicationFormData?.mainResidenceApt,
            city: applicationFormData?.mainResidenceCity || applicant.location.split(',')[0],
            state: applicationFormData?.mainResidenceState || "Unknown",
            zip: applicationFormData?.mainResidenceZip || "00000"
          },
          secondaryResidence: applicationFormData?.hasSecondaryResidence ? {
            hasSecondary: applicationFormData.hasSecondaryResidence === "Yes",
            address: applicationFormData?.secondaryResidenceAddress
          } : undefined,
          dependents: applicationFormData?.hasUnmarriedDependents ? {
            hasUnmarriedDependents: applicationFormData.hasUnmarriedDependents === "Yes",
            details: applicationFormData?.dependentsDetails
          } : undefined
        },
        
        employmentInfo: {
          occupation: applicationFormData?.occupationCurrent || applicant.occupation,
          yearsEmployed: applicationFormData?.yearsEmployed || 1,
          businessName: applicationFormData?.businessName || "Unknown",
          businessCity: applicationFormData?.businessCity || "Unknown",
          businessState: applicationFormData?.businessState || "Unknown",
          educationLevel: applicationFormData?.educationLevel || "Bachelor's Degree"
        },
        
        clubInfo: {
          currentClubName: applicationFormData?.currentClubName,
          currentClubPhone: applicationFormData?.currentClubPhone,
          currentClubAddress: applicationFormData?.currentClubAddress,
          currentClubCity: applicationFormData?.currentClubCity,
          currentClubState: applicationFormData?.currentClubState,
          letterOfGoodStanding: applicationFormData?.letterOfGoodStanding
        },
        
        references: {
          sponsor: {
            name: applicationFormData?.sponsorName || applicant.referredBy || "Unknown",
            yearsKnown: applicationFormData?.sponsorYearsKnown || 1,
            email: applicationFormData?.sponsorEmail || "unknown@example.com",
            phone: applicationFormData?.sponsorPhone || "000-000-0000"
          },
          personalReferences: [
            {
              name: applicationFormData?.reference1Name || "Reference 1",
              yearsKnown: applicationFormData?.reference1YearsKnown || 1,
              phone: applicationFormData?.reference1Phone || "000-000-0000",
              email: applicationFormData?.reference1Email || "ref1@example.com"
            },
            {
              name: applicationFormData?.reference2Name || "Reference 2",
              yearsKnown: applicationFormData?.reference2YearsKnown || 1,
              phone: applicationFormData?.reference2Phone || "000-000-0000",
              email: applicationFormData?.reference2Email || "ref2@example.com"
            }
          ]
        },
        
        financialInfo: {
          bankInstitutionName: applicationFormData?.bankInstitutionName || "Unknown Bank",
          bankContactName: applicationFormData?.bankContactName || "Unknown",
          bankCity: applicationFormData?.bankCity || "Unknown",
          bankState: applicationFormData?.bankState || "Unknown"
        },
        
        backgroundCheck: {
          felonyConviction: applicationFormData?.felonyConviction === "Yes",
          clubIssues: applicationFormData?.clubIssues === "Yes"
        },
        
        activities: {
          golf: { 
            applicant: applicationFormData?.golfApplicant || false, 
            spouse: applicationFormData?.golfSpouse || false 
          },
          golfGroups: { 
            applicant: applicationFormData?.golfGroupsApplicant || false, 
            spouse: applicationFormData?.golfGroupsSpouse || false 
          },
          cyclingClub: { 
            applicant: applicationFormData?.cyclingClubApplicant || false, 
            spouse: applicationFormData?.cyclingClubSpouse || false 
          },
          fitnessClasses: { 
            applicant: applicationFormData?.fitnessClassesApplicant || false, 
            spouse: applicationFormData?.fitnessClassesSpouse || false 
          },
          tennis: { 
            applicant: applicationFormData?.tennisApplicant || false, 
            spouse: applicationFormData?.tennisSpouse || false 
          },
          wineClub: { 
            applicant: applicationFormData?.wineClubApplicant || false, 
            spouse: applicationFormData?.wineClubSpouse || false 
          },
          wellnessCenter: { 
            applicant: applicationFormData?.wellnessCenterApplicant || false, 
            spouse: applicationFormData?.wellnessCenterSpouse || false 
          },
          mahjong: { 
            applicant: applicationFormData?.mahjongApplicant || false, 
            spouse: applicationFormData?.mahjongSpouse || false 
          },
          fishingClub: { 
            applicant: applicationFormData?.fishingClubApplicant || false, 
            spouse: applicationFormData?.fishingClubSpouse || false 
          },
          bridge: { 
            applicant: applicationFormData?.bridgeApplicant || false, 
            spouse: applicationFormData?.bridgeSpouse || false 
          },
          audubonClub: { 
            applicant: applicationFormData?.audubonClubApplicant || false, 
            spouse: applicationFormData?.audubonClubSpouse || false 
          },
          bookClub: { 
            applicant: applicationFormData?.bookClubApplicant || false, 
            spouse: applicationFormData?.bookClubSpouse || false 
          },
          otherActivities: applicationFormData?.otherActivities
        },
        
        legalConsents: {
          membershipConsent: applicationFormData?.membershipConsent || false,
          informationReleaseConsent: applicationFormData?.informationReleaseConsent || false,
          bylawsAcknowledgment: applicationFormData?.bylawsAcknowledgment || false,
          mediaPermission: applicationFormData?.mediaPermission || false,
          salesTaxAcknowledgment: applicationFormData?.salesTaxAcknowledgment || false,
          spouseSignatureRequired: applicationFormData?.spouseSignatureRequired
        },
        
        preferences: {
          billingMethod: applicationFormData?.billingMethod || "Email"
        }
      },
      
      originalApplication: applicant
    };
    
    return member;
  }
  
  /**
   * Save converted member to localStorage
   */
  static saveMemberToStorage(member: Member): void {
    const existingMembers = JSON.parse(localStorage.getItem("chirp-members") || "[]");
    const updatedMembers = [...existingMembers, member];
    localStorage.setItem("chirp-members", JSON.stringify(updatedMembers));
  }
  
  /**
   * Remove applicant from storage after conversion
   */
  static removeApplicantFromStorage(applicantId: string): void {
    const existingApplicants = JSON.parse(localStorage.getItem("chirp-applicants") || "[]");
    const updatedApplicants = existingApplicants.filter((app: any) => app.id !== applicantId);
    localStorage.setItem("chirp-applicants", JSON.stringify(updatedApplicants));
  }
  
  /**
   * Get application form data from localStorage
   */
  static getApplicationFormData(applicantId: string): Record<string, any> | null {
    const formData = localStorage.getItem(`application-form-${applicantId}`);
    return formData ? JSON.parse(formData) : null;
  }
  
  /**
   * Complete conversion process
   */
  static completeConversion(applicant: Applicant): Member {
    // Get any stored application form data
    const applicationFormData = this.getApplicationFormData(applicant.id);
    
    // Convert applicant to member
    const member = this.convertApplicantToMember(applicant, applicationFormData);
    
    // Save member to storage
    this.saveMemberToStorage(member);
    
    // Remove from applicants (in real app, this would be handled by backend)
    // For demo purposes, we'll keep the applicant but mark as converted
    
    return member;
  }
}
