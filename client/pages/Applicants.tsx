import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Users,
  User,
  Search,
  Filter,
  UserPlus,
  UserCheck,
  UserX,
  Clock,
  Star,
  TrendingUp,
  BarChart3,
  Brain,
  Target,
  Award,
  MapPin,
  Calendar,
  Phone,
  Mail,
  DollarSign,
  FileText,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreHorizontal,
  Download,
  Upload,
  RefreshCw,
  Zap,
  Crown,
  Heart,
  MessageSquare,
  Settings,
  Share2,
  Bell,
  ThumbsUp,
  ThumbsDown,
  Activity,
  Smartphone,
  Globe,
  Building2,
  GraduationCap,
  Briefcase,
  Home,
  Car,
  Plane,
  Camera,
  VideoIcon,
  Calendar as CalendarIcon,
} from "lucide-react";

interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  initials: string;
  status: "pending" | "under_review" | "interview_scheduled" | "approved" | "rejected" | "waitlisted";
  applicationDate: string;
  lastActivity: string;
  score: number;
  tier: "platinum" | "gold" | "silver" | "bronze";
  source: "referral" | "website" | "social" | "event" | "partner";
  referredBy?: string;
  location: string;
  age: number;
  occupation: string;
  netWorth: string;
  interests: string[];
  clubPreferences: string[];
  previousClubMemberships: string[];
  socialConnections: number;
  engagementLevel: "high" | "medium" | "low";
  backgroundCheck: "passed" | "pending" | "failed";
  notes: string;
  documents: string[];
  interviewDate?: string;
  interviewNotes?: string;
  aiInsights: {
    fitScore: number;
    retentionPrediction: number;
    revenueProjection: string;
    riskFactors: string[];
    recommendations: string[];
  };
}

const mockApplicants: Applicant[] = [
  {
    id: "1",
    name: "Victoria Sterling",
    email: "victoria@sterling.estate",
    phone: "+1 (555) 123-4567",
    initials: "VS",
    status: "pending",
    applicationDate: "2024-01-15",
    lastActivity: "2024-01-15",
    score: 92,
    tier: "platinum",
    source: "referral",
    referredBy: "Alexander Pemberton III",
    location: "Manhattan, NY",
    age: 42,
    occupation: "Investment Banker, Goldman Sachs",
    netWorth: "$15M+",
    interests: ["Golf", "Fine Dining", "Art Collection", "Sailing"],
    clubPreferences: ["Golf", "Dining", "Business Networking"],
    previousClubMemberships: ["Country Club of the Hamptons", "Manhattan Yacht Club"],
    socialConnections: 850,
    engagementLevel: "high",
    backgroundCheck: "passed",
    notes: "Exceptional candidate with strong financial background and impressive social network.",
    documents: ["Application Form", "Financial Statement", "Reference Letters", "Background Check"],
    aiInsights: {
      fitScore: 95,
      retentionPrediction: 88,
      revenueProjection: "$45,000/year",
      riskFactors: ["High travel schedule may limit participation"],
      recommendations: ["Fast-track approval", "Assign premium onboarding", "VIP treatment"]
    }
  },
  {
    id: "2", 
    name: "Marcus Chen",
    email: "m.chen@techventures.com",
    phone: "+1 (555) 234-5678",
    initials: "MC",
    status: "under_review",
    applicationDate: "2024-01-10",
    lastActivity: "2024-01-14",
    score: 87,
    tier: "gold",
    source: "website",
    location: "San Francisco, CA",
    age: 38,
    occupation: "Tech Entrepreneur, CEO",
    netWorth: "$25M+",
    interests: ["Technology", "Startups", "Tennis", "Wine Tasting"],
    clubPreferences: ["Business Networking", "Tennis", "Dining"],
    previousClubMemberships: ["Olympic Club SF", "Silicon Valley Country Club"],
    socialConnections: 1200,
    engagementLevel: "high",
    backgroundCheck: "passed",
    notes: "Successful tech entrepreneur with strong networking potential.",
    documents: ["Application Form", "Financial Statement", "Reference Letters"],
    aiInsights: {
      fitScore: 89,
      retentionPrediction: 92,
      revenueProjection: "$38,000/year",
      riskFactors: ["Very busy schedule", "May relocate for business"],
      recommendations: ["Schedule flexible interview", "Highlight networking opportunities"]
    }
  },
  {
    id: "3",
    name: "Isabella Rodriguez",
    email: "isabella@rodriguezlaw.com", 
    phone: "+1 (555) 345-6789",
    initials: "IR",
    status: "interview_scheduled",
    applicationDate: "2024-01-08",
    lastActivity: "2024-01-13",
    score: 91,
    tier: "platinum",
    source: "event",
    location: "Miami, FL",
    age: 45,
    occupation: "Partner, Rodriguez & Associates Law",
    netWorth: "$8M+",
    interests: ["Law", "Philanthropy", "Equestrian", "Fine Arts"],
    clubPreferences: ["Equestrian", "Dining", "Social Events"],
    previousClubMemberships: ["Miami Beach Country Club", "Coral Gables Club"],
    socialConnections: 680,
    engagementLevel: "medium",
    backgroundCheck: "passed",
    notes: "Distinguished lawyer with strong community ties and philanthropic interests.",
    documents: ["Application Form", "Financial Statement", "Reference Letters", "Interview Confirmation"],
    interviewDate: "2024-01-20",
    aiInsights: {
      fitScore: 93,
      retentionPrediction: 95,
      revenueProjection: "$42,000/year",
      riskFactors: ["Limited availability during trial seasons"],
      recommendations: ["Emphasize social aspects", "Connect with other legal professionals"]
    }
  },
  {
    id: "4",
    name: "James Wellington",
    email: "j.wellington@wellingtongroup.com",
    phone: "+1 (555) 456-7890", 
    initials: "JW",
    status: "approved",
    applicationDate: "2024-01-05",
    lastActivity: "2024-01-12",
    score: 96,
    tier: "platinum",
    source: "referral",
    referredBy: "Victoria Sterling",
    location: "Boston, MA",
    age: 52,
    occupation: "Real Estate Developer",
    netWorth: "$50M+",
    interests: ["Real Estate", "Golf", "Sailing", "Historic Preservation"],
    clubPreferences: ["Golf", "Sailing", "Business Networking"],
    previousClubMemberships: ["The Country Club (Brookline)", "Eastern Yacht Club"],
    socialConnections: 950,
    engagementLevel: "high",
    backgroundCheck: "passed",
    notes: "Exceptional candidate approved for membership. Premium tier recommended.",
    documents: ["Application Form", "Financial Statement", "Reference Letters", "Approval Letter"],
    aiInsights: {
      fitScore: 98,
      retentionPrediction: 97,
      revenueProjection: "$65,000/year",
      riskFactors: ["None identified"],
      recommendations: ["VIP onboarding", "Board consideration", "Premium tier assignment"]
    }
  },
  {
    id: "5",
    name: "Sarah Kim",
    email: "s.kim@kimcapital.com",
    phone: "+1 (555) 567-8901",
    initials: "SK", 
    status: "waitlisted",
    applicationDate: "2024-01-12",
    lastActivity: "2024-01-12",
    score: 78,
    tier: "silver",
    source: "social",
    location: "Los Angeles, CA",
    age: 35,
    occupation: "Venture Capitalist",
    netWorth: "$12M+",
    interests: ["Investments", "Technology", "Fitness", "Travel"],
    clubPreferences: ["Fitness", "Business Networking", "Social Events"],
    previousClubMemberships: ["LA Athletic Club"],
    socialConnections: 540,
    engagementLevel: "medium",
    backgroundCheck: "pending",
    notes: "Strong candidate but waitlisted due to current capacity. High potential for future acceptance.",
    documents: ["Application Form", "Reference Letters"],
    aiInsights: {
      fitScore: 82,
      retentionPrediction: 85,
      revenueProjection: "$28,000/year",
      riskFactors: ["Young age group", "Limited club experience"],
      recommendations: ["Monitor capacity", "Consider for next opening", "Engage through events"]
    }
  }
];

const statusConfig = {
  pending: { color: "bg-yellow-500", label: "Pending Review", icon: Clock },
  under_review: { color: "bg-blue-500", label: "Under Review", icon: Eye },
  interview_scheduled: { color: "bg-purple-500", label: "Interview Scheduled", icon: Calendar },
  approved: { color: "bg-green-500", label: "Approved", icon: CheckCircle },
  rejected: { color: "bg-red-500", label: "Rejected", icon: XCircle },
  waitlisted: { color: "bg-orange-500", label: "Waitlisted", icon: AlertCircle }
};

const tierConfig = {
  platinum: { color: "bg-gradient-to-r from-purple-600 to-purple-800", label: "Platinum", icon: Crown },
  gold: { color: "bg-gradient-to-r from-yellow-500 to-yellow-600", label: "Gold", icon: Award },
  silver: { color: "bg-gradient-to-r from-gray-400 to-gray-500", label: "Silver", icon: Star },
  bronze: { color: "bg-gradient-to-r from-orange-600 to-orange-700", label: "Bronze", icon: Target }
};

export default function Applicants() {
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [sortBy, setSortBy] = useState<string>("score");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const filteredAndSortedApplicants = useMemo(() => {
    let filtered = applicants.filter(applicant => {
      const matchesSearch = applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           applicant.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || applicant.status === statusFilter;
      const matchesTier = tierFilter === "all" || applicant.tier === tierFilter;
      const matchesSource = sourceFilter === "all" || applicant.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesTier && matchesSource;
    });

    // Sort applicants
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case "score":
          aValue = a.score;
          bValue = b.score;
          break;
        case "date":
          aValue = new Date(a.applicationDate).getTime();
          bValue = new Date(b.applicationDate).getTime();
          break;
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        default:
          aValue = a.score;
          bValue = b.score;
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [applicants, searchTerm, statusFilter, tierFilter, sourceFilter, sortBy, sortOrder]);

  const stats = useMemo(() => {
    const total = applicants.length;
    const pending = applicants.filter(a => a.status === "pending").length;
    const approved = applicants.filter(a => a.status === "approved").length;
    const rejected = applicants.filter(a => a.status === "rejected").length;
    const avgScore = applicants.reduce((sum, a) => sum + a.score, 0) / total;
    
    return {
      total,
      pending,
      approved,
      rejected,
      avgScore: Math.round(avgScore),
      approvalRate: Math.round((approved / total) * 100)
    };
  }, [applicants]);

  const handleStatusChange = (applicantId: string, newStatus: Applicant["status"]) => {
    setApplicants(prev => prev.map(app => 
      app.id === applicantId ? { ...app, status: newStatus, lastActivity: new Date().toISOString().split('T')[0] } : app
    ));
  };

  const handleViewDetails = (applicant: Applicant) => {
    navigate(`/applicants/${applicant.id}`);
  };

  const ApplicantCard = ({ applicant }: { applicant: Applicant }) => {
    const statusInfo = statusConfig[applicant.status];
    const tierInfo = tierConfig[applicant.tier];
    const StatusIcon = statusInfo.icon;
    const TierIcon = tierInfo.icon;

    return (
      <Card className="hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-blue-300 group">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-slate-200">
                <AvatarImage src={applicant.avatar} />
                <AvatarFallback className="text-lg font-semibold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {applicant.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {applicant.name}
                </h3>
                <p className="text-slate-600">{applicant.occupation}</p>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-500">{applicant.location}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge className={`${tierInfo.color} text-white px-3 py-1`}>
                <TierIcon className="w-3 h-3 mr-1" />
                {tierInfo.label}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => handleViewDetails(applicant)}>
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleStatusChange(applicant.id, "approved")}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange(applicant.id, "rejected")}>
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleStatusChange(applicant.id, "interview_scheduled")}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Interview
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <Label className="text-sm font-medium text-slate-600">AI Fit Score</Label>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={applicant.score} className="flex-1" />
                <span className="text-lg font-bold text-slate-900">{applicant.score}</span>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-slate-600">Status</Label>
              <div className="flex items-center gap-2 mt-1">
                <div className={`w-3 h-3 rounded-full ${statusInfo.color}`} />
                <span className="text-sm font-medium text-slate-700">{statusInfo.label}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <Label className="text-sm font-medium text-slate-600">Applied</Label>
              <p className="text-sm text-slate-700">{new Date(applicant.applicationDate).toLocaleDateString()}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-slate-600">Source</Label>
              <p className="text-sm text-slate-700 capitalize">{applicant.source}</p>
            </div>
          </div>

          <div className="mb-4">
            <Label className="text-sm font-medium text-slate-600">Interests</Label>
            <div className="flex flex-wrap gap-1 mt-1">
              {applicant.interests.slice(0, 3).map((interest) => (
                <Badge key={interest} variant="outline" className="text-xs">
                  {interest}
                </Badge>
              ))}
              {applicant.interests.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{applicant.interests.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1">
                <Brain className="w-4 h-4" />
                <span>AI Insights</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>{applicant.aiInsights.revenueProjection}</span>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleViewDetails(applicant)}
              className="group-hover:border-blue-400 group-hover:text-blue-600"
            >
              View Details
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const DetailModal = () => {
    if (!selectedApplicant) return null;

    return (
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={selectedApplicant.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {selectedApplicant.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{selectedApplicant.name}</h2>
                <p className="text-slate-600">{selectedApplicant.occupation}</p>
              </div>
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="overview" className="mt-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Age</Label>
                        <p className="text-slate-900">{selectedApplicant.age} years</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Location</Label>
                        <p className="text-slate-900">{selectedApplicant.location}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Email</Label>
                      <p className="text-slate-900">{selectedApplicant.email}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Phone</Label>
                      <p className="text-slate-900">{selectedApplicant.phone}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Net Worth</Label>
                      <p className="text-slate-900 font-semibold">{selectedApplicant.netWorth}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Application Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Current Status</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <div className={`w-3 h-3 rounded-full ${statusConfig[selectedApplicant.status].color}`} />
                        <span className="font-medium">{statusConfig[selectedApplicant.status].label}</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Application Date</Label>
                      <p className="text-slate-900">{new Date(selectedApplicant.applicationDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Source</Label>
                      <p className="text-slate-900 capitalize">{selectedApplicant.source}</p>
                    </div>
                    {selectedApplicant.referredBy && (
                      <div>
                        <Label className="text-sm font-medium text-slate-600">Referred By</Label>
                        <p className="text-slate-900">{selectedApplicant.referredBy}</p>
                      </div>
                    )}
                    <div>
                      <Label className="text-sm font-medium text-slate-600">Background Check</Label>
                      <Badge className={selectedApplicant.backgroundCheck === "passed" ? "bg-green-500" : "bg-yellow-500"}>
                        {selectedApplicant.backgroundCheck}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    Interests & Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label className="text-sm font-medium text-slate-600 mb-2 block">Interests</Label>
                      <div className="flex flex-wrap gap-2">
                        {selectedApplicant.interests.map((interest) => (
                          <Badge key={interest} variant="outline">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600 mb-2 block">Club Preferences</Label>
                      <div className="flex flex-wrap gap-2">
                        {selectedApplicant.clubPreferences.map((pref) => (
                          <Badge key={pref} className="bg-blue-100 text-blue-800">
                            {pref}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-slate-600 mb-2 block">Previous Memberships</Label>
                      <div className="space-y-1">
                        {selectedApplicant.previousClubMemberships.map((club) => (
                          <p key={club} className="text-sm text-slate-700">{club}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {selectedApplicant.notes && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Notes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-700 leading-relaxed">{selectedApplicant.notes}</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="ai-insights" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                      <Brain className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Fit Score</h3>
                    <p className="text-3xl font-bold text-blue-600">{selectedApplicant.aiInsights.fitScore}</p>
                    <p className="text-sm text-slate-600">Club Culture Match</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Retention</h3>
                    <p className="text-3xl font-bold text-green-600">{selectedApplicant.aiInsights.retentionPrediction}%</p>
                    <p className="text-sm text-slate-600">5-Year Prediction</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
                      <DollarSign className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Revenue</h3>
                    <p className="text-xl font-bold text-amber-600">{selectedApplicant.aiInsights.revenueProjection}</p>
                    <p className="text-sm text-slate-600">Annual Projection</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Engagement</h3>
                    <p className="text-2xl font-bold text-purple-600 capitalize">{selectedApplicant.engagementLevel}</p>
                    <p className="text-sm text-slate-600">Predicted Level</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-600">
                      <AlertCircle className="w-5 h-5" />
                      Risk Factors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedApplicant.aiInsights.riskFactors.map((risk, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-slate-700">{risk}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      AI Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedApplicant.aiInsights.recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-slate-700">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="documents" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Submitted Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedApplicant.documents.map((doc) => (
                      <div key={doc} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-blue-500" />
                          <span className="font-medium">{doc}</span>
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

            <TabsContent value="actions" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => handleStatusChange(selectedApplicant.id, "approved")}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Application
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => handleStatusChange(selectedApplicant.id, "interview_scheduled")}>
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Interview
                    </Button>
                    <Button variant="outline" className="w-full border-orange-300 text-orange-600 hover:bg-orange-50" onClick={() => handleStatusChange(selectedApplicant.id, "waitlisted")}>
                      <Clock className="w-4 h-4 mr-2" />
                      Add to Waitlist
                    </Button>
                    <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50" onClick={() => handleStatusChange(selectedApplicant.id, "rejected")}>
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject Application
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Communication</CardTitle>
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
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <Users className="w-10 h-10 text-blue-600" />
            Applicant Management
          </h1>
          <p className="text-xl text-slate-600 mt-2">
            AI-powered applicant screening and member conversion pipeline
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Import Applicants
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Data
          </Button>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Applicant
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card className="lg:col-span-1">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            <p className="text-sm text-slate-600">Total Applicants</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.pending}</p>
            <p className="text-sm text-slate-600">Pending Review</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.approved}</p>
            <p className="text-sm text-slate-600">Approved</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.rejected}</p>
            <p className="text-sm text-slate-600">Rejected</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
              <Brain className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.avgScore}</p>
            <p className="text-sm text-slate-600">Avg AI Score</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.approvalRate}%</p>
            <p className="text-sm text-slate-600">Approval Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 items-center flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search applicants..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="interview_scheduled">Interview Scheduled</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="waitlisted">Waitlisted</SelectItem>
                </SelectContent>
              </Select>

              <Select value={tierFilter} onValueChange={setTierFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tiers</SelectItem>
                  <SelectItem value="platinum">Platinum</SelectItem>
                  <SelectItem value="gold">Gold</SelectItem>
                  <SelectItem value="silver">Silver</SelectItem>
                  <SelectItem value="bronze">Bronze</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="referral">Referral</SelectItem>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="social">Social Media</SelectItem>
                  <SelectItem value="event">Event</SelectItem>
                  <SelectItem value="partner">Partner</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Label className="text-sm text-slate-600">Sort by:</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="score">AI Score</SelectItem>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              >
                {sortOrder === "asc" ? "↑" : "↓"}
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Applicants Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAndSortedApplicants.map((applicant) => (
          <ApplicantCard key={applicant.id} applicant={applicant} />
        ))}
      </div>

      {filteredAndSortedApplicants.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No applicants found</h3>
            <p className="text-slate-600 mb-6">
              Try adjusting your search criteria or filters to find what you're looking for.
            </p>
            <Button variant="outline" onClick={() => {
              setSearchTerm("");
              setStatusFilter("all");
              setTierFilter("all");
              setSourceFilter("all");
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Detail Modal */}
      <DetailModal />
    </div>
  );
}
