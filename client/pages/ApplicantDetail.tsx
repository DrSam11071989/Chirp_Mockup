import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MemberConversionService } from "@/services/memberConversionService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Download,
  FileText,
  Brain,
  TrendingUp,
  Star,
  Calendar,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  Activity,
  Heart,
  Award,
  Users,
  Clock,
  Target,
  Zap,
  CheckCircle,
  XCircle,
  AlertCircle,
  Crown,
  Eye,
  MessageSquare,
  Share2,
  Edit3,
  UserCheck,
  UserX,
  Building,
  GraduationCap,
  Briefcase,
  Home,
  Car,
  Plane,
  Camera,
  VideoIcon,
  ExternalLink,
  Shield,
  InfoIcon,
  ThumbsUp,
  ThumbsDown,
  Network,
  BarChart3,
  CreditCard,
  ShoppingBag,
  Wine,
  Upload,
} from "lucide-react";

// Extended applicant interface with form data and 3rd party connections
interface ApplicantWithFullData {
  id: string;
  name: string;
  email: string;
  phone: string;
  initials: string;
  status: "pending" | "under_review" | "interview_scheduled" | "approved" | "rejected" | "waitlisted";
  applicationDate: string;
  lastActivity: string;
  score: number;
  tier: "platinum" | "gold" | "silver" | "bronze";
  source: "referral" | "website" | "social" | "event" | "partner";
  referredBy?: string;
  avatar?: string;
  
  // Complete application form data
  formData: {
    personalInfo: {
      fullName: string;
      dateOfBirth: string;
      nationality: string;
      maritalStatus: string;
      spouse?: string;
      children: number;
      emergencyContact: {
        name: string;
        relationship: string;
        phone: string;
      };
    };
    
    professionalInfo: {
      occupation: string;
      company: string;
      position: string;
      workAddress: string;
      yearlyIncome: string;
      netWorth: string;
      businessReferences: Array<{
        name: string;
        company: string;
        relationship: string;
        phone: string;
      }>;
    };
    
    residenceInfo: {
      primaryAddress: string;
      secondaryAddress?: string;
      yearsMoved: number;
      homeOwnership: "owned" | "rented" | "family";
      previousAddresses: string[];
    };
    
    clubInfo: {
      interests: string[];
      clubPreferences: string[];
      previousMemberships: Array<{
        clubName: string;
        location: string;
        membershipType: string;
        yearsActive: string;
        reason: string;
      }>;
      socialConnections: number;
      expectedUsage: string;
      preferredAmenities: string[];
    };
    
    financialInfo: {
      membershipTier: string;
      paymentMethod: string;
      bankReferences: Array<{
        bankName: string;
        accountType: string;
        yearsActive: number;
      }>;
      creditScore: number;
      financialStability: "excellent" | "good" | "fair" | "poor";
    };
    
    documents: Array<{
      type: string;
      name: string;
      uploadDate: string;
      verified: boolean;
    }>;
    
    preferences: {
      communicationMethod: "email" | "phone" | "mail";
      marketingConsent: boolean;
      eventNotifications: boolean;
      newsletter: boolean;
    };
  };
  
  // 3rd party integration data (if available)
  potentialIntegrations: {
    jonasPOS: {
      connected: boolean;
      matchFound: boolean;
      similarTransactions?: Array<{
        location: string;
        frequency: string;
        averageSpend: string;
      }>;
    };
    foreTees: {
      connected: boolean;
      golfHistory?: {
        handicap: number;
        clubsPlayed: string[];
        frequency: string;
      };
    };
    linkedIn: {
      connected: boolean;
      profile?: {
        connections: number;
        industry: string;
        experience: string;
        education: string[];
      };
    };
    socialMedia: {
      platforms: string[];
      publicActivity: string;
      influenceScore: number;
    };
  };
  
  // AI insights
  aiInsights: {
    fitScore: number;
    retentionPrediction: number;
    revenueProjection: string;
    riskFactors: string[];
    recommendations: string[];
    culturalFit: number;
    socialIntegration: number;
    financialStability: number;
    longTermValue: string;
  };
  
  // Application history
  applicationHistory: Array<{
    date: string;
    action: string;
    performedBy: string;
    notes?: string;
  }>;
  
  // Interview information
  interviewInfo?: {
    scheduledDate: string;
    interviewer: string;
    location: string;
    notes: string;
    questions: Array<{
      question: string;
      answer: string;
      score: number;
    }>;
    overallRating: number;
    recommendation: string;
  };
}

const mockApplicantData: ApplicantWithFullData = {
  id: "1",
  name: "Victoria Sterling",
  email: "victoria@sterling.estate",
  phone: "+1 (555) 123-4567",
  initials: "VS",
  status: "under_review",
  applicationDate: "2024-01-15",
  lastActivity: "2024-01-15",
  score: 92,
  tier: "platinum",
  source: "referral",
  referredBy: "Alexander Pemberton III",
  
  formData: {
    personalInfo: {
      fullName: "Victoria Eleanor Sterling",
      dateOfBirth: "1982-03-15",
      nationality: "American",
      maritalStatus: "Married",
      spouse: "Jonathan Sterling",
      children: 2,
      emergencyContact: {
        name: "Jonathan Sterling",
        relationship: "Spouse",
        phone: "+1 (555) 123-4568"
      }
    },
    
    professionalInfo: {
      occupation: "Investment Banker",
      company: "Goldman Sachs",
      position: "Managing Director",
      workAddress: "200 West Street, New York, NY 10282",
      yearlyIncome: "$2,500,000+",
      netWorth: "$15,000,000+",
      businessReferences: [
        {
          name: "Michael Patterson",
          company: "Goldman Sachs",
          relationship: "Partner",
          phone: "+1 (555) 234-5678"
        },
        {
          name: "Sarah Chen",
          company: "JPMorgan Chase",
          relationship: "Former Colleague",
          phone: "+1 (555) 345-6789"
        }
      ]
    },
    
    residenceInfo: {
      primaryAddress: "1025 Park Avenue, New York, NY 10028",
      secondaryAddress: "456 Ocean Drive, Southampton, NY 11968",
      yearsMoved: 8,
      homeOwnership: "owned",
      previousAddresses: [
        "789 Madison Avenue, New York, NY 10021",
        "123 Commonwealth Avenue, Boston, MA 02116"
      ]
    },
    
    clubInfo: {
      interests: ["Golf", "Fine Dining", "Art Collection", "Sailing", "Wine Tasting"],
      clubPreferences: ["Golf", "Dining", "Business Networking", "Social Events"],
      previousMemberships: [
        {
          clubName: "Country Club of the Hamptons",
          location: "Southampton, NY",
          membershipType: "Full Membership",
          yearsActive: "2018-2023",
          reason: "Relocated to Manhattan"
        },
        {
          clubName: "Manhattan Yacht Club",
          location: "New York, NY",
          membershipType: "Associate",
          yearsActive: "2020-Present",
          reason: "Still active"
        }
      ],
      socialConnections: 850,
      expectedUsage: "3-4 times per week, primarily evenings and weekends",
      preferredAmenities: ["Golf Course", "Fine Dining", "Spa", "Business Center", "Wine Cellar"]
    },
    
    financialInfo: {
      membershipTier: "Platinum Elite",
      paymentMethod: "Annual Payment",
      bankReferences: [
        {
          bankName: "JP Morgan Private Bank",
          accountType: "Private Banking",
          yearsActive: 12
        },
        {
          bankName: "Goldman Sachs Private Wealth",
          accountType: "Investment Management",
          yearsActive: 8
        }
      ],
      creditScore: 850,
      financialStability: "excellent"
    },
    
    documents: [
      {
        type: "Application Form",
        name: "completed_application.pdf",
        uploadDate: "2024-01-15",
        verified: true
      },
      {
        type: "Financial Statement",
        name: "financial_statement_2023.pdf",
        uploadDate: "2024-01-15",
        verified: true
      },
      {
        type: "Reference Letters",
        name: "reference_letters.pdf",
        uploadDate: "2024-01-15",
        verified: true
      },
      {
        type: "Background Check",
        name: "background_check_report.pdf",
        uploadDate: "2024-01-16",
        verified: true
      }
    ],
    
    preferences: {
      communicationMethod: "email",
      marketingConsent: true,
      eventNotifications: true,
      newsletter: true
    }
  },
  
  potentialIntegrations: {
    jonasPOS: {
      connected: false,
      matchFound: true,
      similarTransactions: [
        {
          location: "Similar upscale establishments",
          frequency: "2-3 times per week",
          averageSpend: "$180"
        }
      ]
    },
    foreTees: {
      connected: false,
      golfHistory: {
        handicap: 12,
        clubsPlayed: ["Hampton Hills Golf Club", "Liberty National Golf Course"],
        frequency: "Weekly"
      }
    },
    linkedIn: {
      connected: true,
      profile: {
        connections: 2400,
        industry: "Investment Banking",
        experience: "15+ years in finance",
        education: ["Harvard Business School MBA", "Wharton School"]
      }
    },
    socialMedia: {
      platforms: ["LinkedIn", "Instagram", "Twitter"],
      publicActivity: "Professional focused, charity events",
      influenceScore: 78
    }
  },
  
  aiInsights: {
    fitScore: 95,
    retentionPrediction: 88,
    revenueProjection: "$45,000/year",
    riskFactors: ["High travel schedule may limit participation"],
    recommendations: [
      "Fast-track approval recommended",
      "Assign premium onboarding specialist",
      "VIP treatment protocol",
      "Connect with other finance professionals"
    ],
    culturalFit: 92,
    socialIntegration: 89,
    financialStability: 98,
    longTermValue: "$850,000"
  },
  
  applicationHistory: [
    {
      date: "2024-01-15",
      action: "Application Submitted",
      performedBy: "System",
      notes: "Complete application received with all required documents"
    },
    {
      date: "2024-01-16",
      action: "Background Check Completed",
      performedBy: "Security Team",
      notes: "All checks passed successfully"
    },
    {
      date: "2024-01-17",
      action: "Moved to Under Review",
      performedBy: "Sarah Chen, Membership Director",
      notes: "Excellent candidate, proceeding with detailed review"
    }
  ]
};

export default function ApplicantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applicant, setApplicant] = useState<ApplicantWithFullData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPDFPreview, setShowPDFPreview] = useState(false);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string>("");
  const [actionNotes, setActionNotes] = useState("");

  useEffect(() => {
    // Simulate loading applicant data
    setTimeout(() => {
      setApplicant(mockApplicantData);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleStatusChange = (newStatus: string) => {
    if (!applicant) return;

    setApplicant(prev => prev ? {
      ...prev,
      status: newStatus as any,
      lastActivity: new Date().toISOString().split('T')[0],
      applicationHistory: [
        ...prev.applicationHistory,
        {
          date: new Date().toISOString().split('T')[0],
          action: `Status changed to ${newStatus}`,
          performedBy: "Current User",
          notes: actionNotes || undefined
        }
      ]
    } : null);

    // If approved, convert to member
    if (newStatus === "approved" && applicant) {
      try {
        const newMember = MemberConversionService.completeConversion(applicant);
        console.log("Applicant converted to member:", newMember);

        // Add success notification
        setTimeout(() => {
          alert(`${applicant.name} has been successfully approved and converted to a member!`);
        }, 500);

        // Optionally redirect to member detail page
        setTimeout(() => {
          if (confirm("Would you like to view the new member profile?")) {
            navigate(`/members/${newMember.id}`);
          }
        }, 1000);
      } catch (error) {
        console.error("Error converting applicant to member:", error);
        alert("There was an error converting the applicant to a member. Please try again.");
      }
    }

    setShowActionDialog(false);
    setActionNotes("");
  };

  const handleActionClick = (action: string) => {
    setSelectedAction(action);
    setShowActionDialog(true);
  };

  const handleExportPDF = () => {
    setShowPDFPreview(true);
    console.log("Exporting applicant profile to PDF...");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-green-500 text-white";
      case "rejected": return "bg-red-500 text-white";
      case "under_review": return "bg-blue-500 text-white";
      case "interview_scheduled": return "bg-purple-500 text-white";
      case "waitlisted": return "bg-orange-500 text-white";
      default: return "bg-yellow-500 text-white";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-slate-600">Loading applicant profile...</p>
        </div>
      </div>
    );
  }

  if (!applicant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Applicant Not Found</h2>
          <p className="text-slate-600">The requested applicant profile could not be found.</p>
          <Button onClick={() => navigate("/applicants")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Applicants
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/applicants")}
                className="text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Applicants
              </Button>
              <div className="h-6 w-px bg-slate-300"></div>
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-white shadow-lg">
                  <AvatarImage src={applicant.avatar} />
                  <AvatarFallback className="text-xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {applicant.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-3xl font-bold text-slate-900">{applicant.name}</h1>
                  <p className="text-slate-600">{applicant.email}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <Badge className={getStatusColor(applicant.status)}>
                      {applicant.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                    <Badge variant="outline">
                      {applicant.tier} Tier
                    </Badge>
                    <Badge variant="outline">
                      Score: {applicant.score}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => handleActionClick("interview")}>
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Interview
              </Button>
              <Button variant="outline" onClick={() => handleActionClick("approve")} className="bg-green-50 border-green-200 text-green-700 hover:bg-green-100">
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve
              </Button>
              <Button variant="outline" onClick={() => handleActionClick("reject")} className="bg-red-50 border-red-200 text-red-700 hover:bg-red-100">
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
              <Button onClick={handleExportPDF}>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 py-8 max-w-7xl mx-auto">
        {/* AI Insights Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-blue-600">{applicant.aiInsights.fitScore}</p>
              <p className="text-sm text-slate-600">AI Fit Score</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-green-600">{applicant.aiInsights.retentionPrediction}%</p>
              <p className="text-sm text-slate-600">Retention Prediction</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-lg font-bold text-purple-600">{applicant.aiInsights.revenueProjection}</p>
              <p className="text-sm text-slate-600">Revenue Projection</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3">
                <Crown className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-lg font-bold text-amber-600">{applicant.aiInsights.longTermValue}</p>
              <p className="text-sm text-slate-600">Lifetime Value</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="application" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="application">Application</TabsTrigger>
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="professional">Professional</TabsTrigger>
            <TabsTrigger value="integrations">3rd Party Data</TabsTrigger>
            <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
          </TabsList>

          {/* Application Tab */}
          <TabsContent value="application" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Application Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Application Date</Label>
                      <p className="text-slate-900">{formatDate(applicant.applicationDate)}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Source</Label>
                      <p className="text-slate-900 capitalize">{applicant.source}</p>
                    </div>
                  </div>
                  {applicant.referredBy && (
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Referred By</Label>
                      <p className="text-slate-900">{applicant.referredBy}</p>
                    </div>
                  )}
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Desired Tier</Label>
                    <p className="text-slate-900">{applicant.formData.financialInfo.membershipTier}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Expected Usage</Label>
                    <p className="text-slate-900 text-sm">{applicant.formData.clubInfo.expectedUsage}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Application History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {applicant.applicationHistory.map((entry, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-900">{entry.action}</p>
                          <p className="text-xs text-slate-600">{entry.performedBy} • {formatDate(entry.date)}</p>
                          {entry.notes && (
                            <p className="text-xs text-slate-500 mt-1">{entry.notes}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Submitted Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {applicant.formData.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-blue-500" />
                        <div>
                          <p className="font-medium">{doc.type}</p>
                          <p className="text-sm text-slate-600">{doc.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {doc.verified ? (
                              <Badge className="bg-green-100 text-green-800 text-xs">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Verified
                              </Badge>
                            ) : (
                              <Badge className="bg-yellow-100 text-yellow-800 text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Personal Tab */}
          <TabsContent value="personal" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Full Name</Label>
                      <p className="text-slate-900">{applicant.formData.personalInfo.fullName}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Date of Birth</Label>
                      <p className="text-slate-900">{formatDate(applicant.formData.personalInfo.dateOfBirth)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Nationality</Label>
                      <p className="text-slate-900">{applicant.formData.personalInfo.nationality}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Marital Status</Label>
                      <p className="text-slate-900">{applicant.formData.personalInfo.maritalStatus}</p>
                    </div>
                  </div>
                  {applicant.formData.personalInfo.spouse && (
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Spouse</Label>
                      <p className="text-slate-900">{applicant.formData.personalInfo.spouse}</p>
                    </div>
                  )}
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Children</Label>
                    <p className="text-slate-900">{applicant.formData.personalInfo.children}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="w-5 h-5" />
                    Residence Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Primary Address</Label>
                    <p className="text-slate-900">{applicant.formData.residenceInfo.primaryAddress}</p>
                  </div>
                  {applicant.formData.residenceInfo.secondaryAddress && (
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Secondary Address</Label>
                      <p className="text-slate-900">{applicant.formData.residenceInfo.secondaryAddress}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Home Ownership</Label>
                      <p className="text-slate-900 capitalize">{applicant.formData.residenceInfo.homeOwnership}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Years at Address</Label>
                      <p className="text-slate-900">{applicant.formData.residenceInfo.yearsMoved}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Emergency Contact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Name</Label>
                    <p className="text-slate-900">{applicant.formData.personalInfo.emergencyContact.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Relationship</Label>
                    <p className="text-slate-900">{applicant.formData.personalInfo.emergencyContact.relationship}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Phone</Label>
                    <p className="text-slate-900">{applicant.formData.personalInfo.emergencyContact.phone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Professional Tab */}
          <TabsContent value="professional" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5" />
                    Professional Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Occupation</Label>
                      <p className="text-slate-900">{applicant.formData.professionalInfo.occupation}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Position</Label>
                      <p className="text-slate-900">{applicant.formData.professionalInfo.position}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Company</Label>
                    <p className="text-slate-900">{applicant.formData.professionalInfo.company}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Work Address</Label>
                    <p className="text-slate-900">{applicant.formData.professionalInfo.workAddress}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Yearly Income</Label>
                      <p className="text-slate-900 font-semibold">{applicant.formData.professionalInfo.yearlyIncome}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Net Worth</Label>
                      <p className="text-slate-900 font-semibold">{applicant.formData.professionalInfo.netWorth}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Financial Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Credit Score</Label>
                      <p className="text-slate-900 font-semibold">{applicant.formData.financialInfo.creditScore}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Financial Stability</Label>
                      <Badge className="bg-green-100 text-green-800 capitalize">
                        {applicant.formData.financialInfo.financialStability}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Payment Method</Label>
                    <p className="text-slate-900">{applicant.formData.financialInfo.paymentMethod}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Bank References</Label>
                    <div className="space-y-2">
                      {applicant.formData.financialInfo.bankReferences.map((bank, index) => (
                        <div key={index} className="p-2 bg-slate-50 rounded">
                          <p className="text-sm font-medium">{bank.bankName}</p>
                          <p className="text-xs text-slate-600">{bank.accountType} • {bank.yearsActive} years</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Business References
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {applicant.formData.professionalInfo.businessReferences.map((ref, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <h4 className="font-medium">{ref.name}</h4>
                      <p className="text-sm text-slate-600">{ref.company}</p>
                      <p className="text-sm text-slate-600">{ref.relationship}</p>
                      <p className="text-sm text-slate-600">{ref.phone}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 3rd Party Integrations Tab */}
          <TabsContent value="integrations" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Jonas POS Integration
                    <Badge className="bg-yellow-100 text-yellow-800 ml-auto">Potential Match</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">Similar Spending Patterns Found</h4>
                    <p className="text-sm text-blue-800">Based on credit card data analysis, we found similar transaction patterns at comparable establishments.</p>
                  </div>
                  {applicant.potentialIntegrations.jonasPOS.similarTransactions?.map((transaction, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-slate-600">Location Type</Label>
                          <p className="text-sm">{transaction.location}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">Frequency</Label>
                          <p className="text-sm">{transaction.frequency}</p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <Label className="text-sm font-medium text-slate-600">Average Spend</Label>
                        <p className="text-sm font-semibold">{transaction.averageSpend}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    ForeTees Golf Data
                    <Badge className="bg-green-100 text-green-800 ml-auto">Connected</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {applicant.potentialIntegrations.foreTees.golfHistory && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-slate-600">Handicap</Label>
                          <p className="text-lg font-semibold">{applicant.potentialIntegrations.foreTees.golfHistory.handicap}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">Play Frequency</Label>
                          <p className="text-lg font-semibold">{applicant.potentialIntegrations.foreTees.golfHistory.frequency}</p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Clubs Played</Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {applicant.potentialIntegrations.foreTees.golfHistory.clubsPlayed.map((club) => (
                            <Badge key={club} variant="outline" className="text-xs">
                              {club}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Network className="w-5 h-5" />
                    LinkedIn Profile
                    <Badge className="bg-green-100 text-green-800 ml-auto">Connected</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {applicant.potentialIntegrations.linkedIn.profile && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium text-slate-600">Connections</Label>
                          <p className="text-lg font-semibold">{applicant.potentialIntegrations.linkedIn.profile.connections.toLocaleString()}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium text-slate-600">Industry</Label>
                          <p className="text-sm">{applicant.potentialIntegrations.linkedIn.profile.industry}</p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Experience</Label>
                        <p className="text-sm">{applicant.potentialIntegrations.linkedIn.profile.experience}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Education</Label>
                        <div className="space-y-1">
                          {applicant.potentialIntegrations.linkedIn.profile.education.map((edu) => (
                            <p key={edu} className="text-sm">{edu}</p>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Social Media Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Influence Score</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={applicant.potentialIntegrations.socialMedia.influenceScore} className="flex-1" />
                        <span className="text-sm font-semibold">{applicant.potentialIntegrations.socialMedia.influenceScore}</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Activity Type</Label>
                      <p className="text-sm">{applicant.potentialIntegrations.socialMedia.publicActivity}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Platforms</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {applicant.potentialIntegrations.socialMedia.platforms.map((platform) => (
                        <Badge key={platform} variant="outline" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="ai-insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Cultural Fit</h3>
                  <div className="flex items-center gap-2 justify-center">
                    <Progress value={applicant.aiInsights.culturalFit} className="flex-1 max-w-24" />
                    <span className="text-xl font-bold text-blue-600">{applicant.aiInsights.culturalFit}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Social Integration</h3>
                  <div className="flex items-center gap-2 justify-center">
                    <Progress value={applicant.aiInsights.socialIntegration} className="flex-1 max-w-24" />
                    <span className="text-xl font-bold text-green-600">{applicant.aiInsights.socialIntegration}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Financial Stability</h3>
                  <div className="flex items-center gap-2 justify-center">
                    <Progress value={applicant.aiInsights.financialStability} className="flex-1 max-w-24" />
                    <span className="text-xl font-bold text-amber-600">{applicant.aiInsights.financialStability}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-600">
                    <CheckCircle className="w-5 h-5" />
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {applicant.aiInsights.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-slate-700">{rec}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-600">
                    <AlertCircle className="w-5 h-5" />
                    Risk Factors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {applicant.aiInsights.riskFactors.map((risk, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-slate-700">{risk}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Actions Tab */}
          <TabsContent value="actions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => handleActionClick("approved")}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve Application
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => handleActionClick("interview_scheduled")}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Interview
                  </Button>
                  <Button variant="outline" className="w-full border-orange-300 text-orange-600 hover:bg-orange-50" onClick={() => handleActionClick("waitlisted")}>
                    <Clock className="w-4 h-4 mr-2" />
                    Add to Waitlist
                  </Button>
                  <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50" onClick={() => handleActionClick("rejected")}>
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject Application
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Communication
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Schedule Call
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Add Note
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Profile
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Action Dialog */}
      <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Action</DialogTitle>
            <DialogDescription>
              You are about to change the status to "{selectedAction.replace('_', ' ')}". This action can be reversed later.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="notes">Add Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Add any additional notes about this decision..."
                value={actionNotes}
                onChange={(e) => setActionNotes(e.target.value)}
                className="mt-1"
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowActionDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => handleStatusChange(selectedAction)}>
                Confirm
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* PDF Preview Dialog */}
      <Dialog open={showPDFPreview} onOpenChange={setShowPDFPreview}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Export Applicant Profile</DialogTitle>
            <DialogDescription>
              Generate a comprehensive PDF report of {applicant.name}'s application including all form data, AI insights, and 3rd party integration data.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-slate-50">
              <h4 className="font-medium mb-2">PDF Report will include:</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Complete application form data</li>
                <li>• Personal, professional, and financial information</li>
                <li>• 3rd party integration data and insights</li>
                <li>• AI scoring and recommendations</li>
                <li>• Application history and status changes</li>
                <li>• All submitted documents summary</li>
              </ul>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowPDFPreview(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setShowPDFPreview(false);
                setTimeout(() => {
                  alert('PDF exported successfully!');
                }, 1000);
              }}>
                <Download className="w-4 h-4 mr-2" />
                Generate PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
