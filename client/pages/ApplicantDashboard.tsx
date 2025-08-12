import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Calendar,
  Edit3,
  Eye,
  Download,
  Upload,
  Phone,
  Mail,
  MapPin,
  User,
  Building2,
  Crown,
  Star,
  Award,
  Sparkles,
  Bot,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  RefreshCw,
  ChevronRight,
  ArrowRight,
  Target,
  Heart,
  Shield,
  Zap,
  Brain,
  TrendingUp,
  Activity,
  BarChart3
} from "lucide-react";
import { type UserPersona } from "@/data/personas";

const statusConfig = {
  pending: { 
    color: "bg-yellow-500", 
    textColor: "text-yellow-700",
    bgColor: "bg-yellow-50",
    label: "Application Submitted", 
    icon: Clock,
    description: "Your application has been received and is awaiting initial review.",
    nextStep: "Initial review by our membership committee (2-3 business days)"
  },
  under_review: { 
    color: "bg-blue-500", 
    textColor: "text-blue-700",
    bgColor: "bg-blue-50",
    label: "Under Review", 
    icon: Eye,
    description: "Our membership committee is currently reviewing your application.",
    nextStep: "Background verification and document review (3-5 business days)"
  },
  interview_scheduled: { 
    color: "bg-purple-500", 
    textColor: "text-purple-700",
    bgColor: "bg-purple-50",
    label: "Interview Scheduled", 
    icon: Calendar,
    description: "Congratulations! You've been selected for a membership interview.",
    nextStep: "Attend your scheduled interview with our membership board"
  },
  approved: { 
    color: "bg-green-500", 
    textColor: "text-green-700",
    bgColor: "bg-green-50",
    label: "Application Approved", 
    icon: CheckCircle,
    description: "Welcome! Your membership application has been approved.",
    nextStep: "Complete membership onboarding and payment process"
  },
  rejected: { 
    color: "bg-red-500", 
    textColor: "text-red-700",
    bgColor: "bg-red-50",
    label: "Application Declined", 
    icon: AlertCircle,
    description: "We regret to inform you that your application was not approved at this time.",
    nextStep: "You may reapply after 12 months"
  },
  waitlisted: { 
    color: "bg-orange-500", 
    textColor: "text-orange-700",
    bgColor: "bg-orange-50",
    label: "Waitlisted", 
    icon: Clock,
    description: "You've been placed on our waitlist due to current membership capacity.",
    nextStep: "We'll contact you when a spot becomes available"
  }
};

const applicationSteps = [
  { id: 1, title: "Application Submitted", status: "completed" },
  { id: 2, title: "Initial Review", status: "current" },
  { id: 3, title: "Background Check", status: "pending" },
  { id: 4, title: "Interview", status: "pending" },
  { id: 5, title: "Final Decision", status: "pending" },
  { id: 6, title: "Membership Onboarding", status: "pending" }
];

const documents = [
  { name: "Membership Application", status: "submitted", date: "2024-01-15", type: "application" },
  { name: "Financial Verification", status: "submitted", date: "2024-01-15", type: "financial" },
  { name: "Reference Letters", status: "submitted", date: "2024-01-15", type: "reference" },
  { name: "Background Check", status: "pending", date: "", type: "background" },
  { name: "Interview Confirmation", status: "pending", date: "", type: "interview" }
];

const membershipTiers = [
  {
    name: "Platinum Elite",
    price: "$25,000",
    features: ["All club facilities", "Concierge services", "Guest privileges", "Exclusive events", "Priority reservations", "Private dining"],
    recommended: true
  },
  {
    name: "Gold Preferred", 
    price: "$15,000",
    features: ["Most club facilities", "Limited guest privileges", "Most events", "Standard reservations", "Group dining"],
    recommended: false
  },
  {
    name: "Silver Club",
    price: "$8,000", 
    features: ["Basic facilities", "Limited events", "Basic reservations", "Casual dining"],
    recommended: false
  }
];

// Add interface for selected application
interface SelectedApplication {
  id: string;
  clubName: string;
  status: string;
  progress: number;
  submittedDate: string;
  lastUpdated: string;
  nextStep: string;
  membershipTier: string;
  estimatedResponse: string;
  notes: string;
  clubDetails: {
    location: string;
    memberCount: number;
    founded: number;
    rating: number;
    facilities: string[];
  };
  applicationData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    motivation: string;
    experience: string;
    references: string;
  };
}

export default function ApplicantDashboard() {
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [applicationProgress, setApplicationProgress] = useState(33);
  const [selectedApplication, setSelectedApplication] = useState<SelectedApplication | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      const user = JSON.parse(stored);
      setCurrentUser(user);

      // Calculate progress based on status
      if (user.applicationStatus === "pending") setApplicationProgress(16);
      else if (user.applicationStatus === "under_review") setApplicationProgress(33);
      else if (user.applicationStatus === "interview_scheduled") setApplicationProgress(66);
      else if (user.applicationStatus === "approved") setApplicationProgress(100);
    }

    // Check for selected application from Applications page
    const selectedAppData = localStorage.getItem("selectedApplication");
    if (selectedAppData) {
      const appData = JSON.parse(selectedAppData);
      setSelectedApplication(appData);
      // Update progress based on selected application
      setApplicationProgress(appData.progress);
      // Clear the stored data after reading
      localStorage.removeItem("selectedApplication");
    }
  }, []);

  const handleEditApplication = () => {
    window.location.href = "/onboarding";
  };

  const handleLogout = () => {
    localStorage.removeItem("chirp-user");
    window.location.href = "/";
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your application...</p>
        </div>
      </div>
    );
  }

  // Use selected application status if available, otherwise use current user status
  const applicationStatus = selectedApplication?.status || currentUser?.applicationStatus || 'pending';
  const statusInfo = statusConfig[applicationStatus as keyof typeof statusConfig] || statusConfig.pending;
  const StatusIcon = statusInfo.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 text-white shadow-2xl">
        <div className="px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-4 border-white/20">
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white text-lg font-bold">
                      {currentUser.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h1 className="text-2xl font-bold">
                      {selectedApplication ? `${selectedApplication.clubName} Application` : `Welcome, ${currentUser.name}`}
                    </h1>
                    <p className="text-blue-200">
                      {selectedApplication
                        ? `${selectedApplication.membershipTier} • ${selectedApplication.clubDetails.location}`
                        : "Membership Application Dashboard"
                      }
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={`${statusInfo.color} text-white px-3 py-1`}>
                        <StatusIcon className="w-4 h-4 mr-2" />
                        {statusInfo.label}
                      </Badge>
                      {selectedApplication && (
                        <Badge className="bg-white/20 text-white px-3 py-1">
                          Applied {new Date(selectedApplication.submittedDate).toLocaleDateString()}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {selectedApplication && (
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-white/10 backdrop-blur-sm"
                    onClick={() => window.location.href = '/applications'}
                  >
                    <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
                    Back to Applications
                  </Button>
                )}
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/10 backdrop-blur-sm"
                  onClick={handleEditApplication}
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Application
                </Button>
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/10 backdrop-blur-sm"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-200">Application Progress</span>
                <span className="text-sm text-white font-medium">{applicationProgress}%</span>
              </div>
              <Progress value={applicationProgress} className="h-3 bg-white/20" />
              <p className="text-xs text-blue-300 mt-2">
                {selectedApplication ? selectedApplication.nextStep : statusInfo.nextStep}
              </p>
              {selectedApplication && (
                <p className="text-xs text-blue-400 mt-1">
                  Expected Response: {selectedApplication.estimatedResponse}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-12">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Status Overview */}
          <Card className="border-0 shadow-2xl overflow-hidden">
            <div className={`${statusInfo.bgColor} border-l-4 ${statusInfo.color}`}>
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className={`w-16 h-16 rounded-2xl ${statusInfo.color} flex items-center justify-center shadow-lg`}>
                    <StatusIcon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className={`text-2xl font-bold mb-2 ${statusInfo.textColor}`}>
                      {statusInfo.label}
                    </h2>
                    <p className="text-slate-700 text-lg mb-4">{statusInfo.description}</p>
                    {selectedApplication?.notes && (
                      <div className="p-4 rounded-lg bg-blue-50 border-l-4 border-blue-500 mb-4">
                        <h3 className="font-semibold text-slate-900 mb-2">Latest Update:</h3>
                        <p className="text-slate-700">{selectedApplication.notes}</p>
                      </div>
                    )}
                    <div className={`p-4 rounded-lg bg-white/80 border-l-4 ${statusInfo.color}`}>
                      <h3 className="font-semibold text-slate-900 mb-2">Next Step:</h3>
                      <p className="text-slate-700">
                        {selectedApplication ? selectedApplication.nextStep : statusInfo.nextStep}
                      </p>
                      {selectedApplication && (
                        <p className="text-sm text-slate-600 mt-2">
                          Last Updated: {new Date(selectedApplication.lastUpdated).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Application Timeline */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-6 h-6 text-blue-600" />
                    Application Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {applicationSteps.map((step, index) => (
                    <div key={step.id} className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.status === "completed" ? "bg-green-500 text-white" :
                        step.status === "current" ? "bg-blue-500 text-white" :
                        "bg-slate-200 text-slate-500"
                      }`}>
                        {step.status === "completed" ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <span className="text-sm font-bold">{step.id}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${
                          step.status === "completed" ? "text-green-700" :
                          step.status === "current" ? "text-blue-700" :
                          "text-slate-500"
                        }`}>
                          {step.title}
                        </h3>
                        {step.status === "current" && (
                          <p className="text-sm text-slate-600 mt-1">Currently in progress</p>
                        )}
                      </div>
                      {index < applicationSteps.length - 1 && (
                        <div className={`w-px h-8 ${
                          step.status === "completed" ? "bg-green-300" : "bg-slate-200"
                        } ml-5`} />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Documents */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-6 h-6 text-blue-600" />
                    Application Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {documents.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <FileText className="w-5 h-5 text-slate-400" />
                          <div>
                            <h3 className="font-medium text-slate-900">{doc.name}</h3>
                            {doc.date && (
                              <p className="text-sm text-slate-500">Submitted: {new Date(doc.date).toLocaleDateString()}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={doc.status === "submitted" ? "default" : "secondary"}>
                            {doc.status === "submitted" ? "Submitted" : "Pending"}
                          </Badge>
                          {doc.status === "submitted" && (
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-6 h-6 text-blue-600" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                    onClick={handleEditApplication}
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Application
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Tour
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download Summary
                  </Button>
                </CardContent>
              </Card>

              {/* Application Summary */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-6 h-6 text-blue-600" />
                    Application Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Applied Date</Label>
                    <p className="text-slate-900">
                      {selectedApplication
                        ? new Date(selectedApplication.submittedDate).toLocaleDateString()
                        : currentUser.applicationDate ? new Date(currentUser.applicationDate).toLocaleDateString() : "N/A"
                      }
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Club</Label>
                    <p className="text-slate-900">
                      {selectedApplication ? selectedApplication.clubName : currentUser.club || "Riverside Country Club"}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Email</Label>
                    <p className="text-slate-900">
                      {selectedApplication ? selectedApplication.applicationData.email : currentUser.email}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-slate-600">Phone</Label>
                    <p className="text-slate-900">
                      {selectedApplication
                        ? selectedApplication.applicationData.phone
                        : currentUser.profile?.phone || "Not provided"
                      }
                    </p>
                  </div>
                  {selectedApplication && (
                    <>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Membership Tier</Label>
                        <p className="text-slate-900">{selectedApplication.membershipTier}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Club Location</Label>
                        <p className="text-slate-900">{selectedApplication.clubDetails.location}</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Membership Tiers */}
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="w-6 h-6 text-blue-600" />
                    Membership Tiers
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {membershipTiers.map((tier, index) => (
                    <div key={index} className={`p-4 rounded-lg border-2 ${
                      tier.recommended 
                        ? "border-blue-500 bg-blue-50" 
                        : "border-slate-200 bg-white"
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-slate-900">{tier.name}</h3>
                        {tier.recommended && (
                          <Badge className="bg-blue-500 text-white">Recommended</Badge>
                        )}
                      </div>
                      <p className="text-2xl font-bold text-slate-900 mb-3">{tier.price}</p>
                      <ul className="space-y-1">
                        {tier.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            {feature}
                          </li>
                        ))}
                        {tier.features.length > 3 && (
                          <li className="text-sm text-slate-500">
                            +{tier.features.length - 3} more benefits
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Label({ className, children, ...props }: any) {
  return <label className={`text-sm font-medium text-slate-600 ${className}`} {...props}>{children}</label>;
}
