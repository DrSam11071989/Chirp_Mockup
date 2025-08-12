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
  Sparkles,
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Minus,
  Lightbulb,
  AlertTriangle,
  Shield,
  ChevronUp,
  ChevronDown,
  PieChart,
  LineChart,
  Percent,
  Timer,
  Coffee,
  UserMinus,
  Repeat,
  Trophy,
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

interface ApplicantInsight {
  id: string;
  type: "compatibility" | "risk" | "opportunity" | "prediction" | "trend";
  title: string;
  description: string;
  score: number;
  confidence: number;
  priority: "critical" | "high" | "medium" | "low";
  actionable: boolean;
  recommendation: string;
  impact: "positive" | "negative" | "neutral";
  applicantIds: string[];
  trend: "up" | "down" | "stable";
  metadata: {
    category: string;
    tags: string[];
    lastUpdated: string;
  };
}

interface ApplicantAnalytics {
  totalApplicants: number;
  approvalRate: number;
  averageProcessingTime: number;
  topRejectionReasons: Array<{ reason: string; count: number; percentage: number }>;
  qualityScoreDistribution: Array<{ range: string; count: number; percentage: number }>;
  sourceAnalysis: Array<{ source: string; count: number; conversionRate: number }>;
  demographicInsights: {
    ageGroups: Array<{ range: string; count: number; approvalRate: number }>;
    locations: Array<{ location: string; count: number; quality: number }>;
    professions: Array<{ profession: string; count: number; successRate: number }>;
  };
  seasonalTrends: Array<{ month: string; applications: number; approvals: number }>;
  predictiveMetrics: {
    nextMonthApplications: number;
    expectedApprovalRate: number;
    capacityUtilization: number;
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

const mockInsights: ApplicantInsight[] = [
  {
    id: "insight-001",
    type: "opportunity",
    title: "High-Quality Applicant Surge",
    description: "Current applicant pool shows 40% higher quality scores than last quarter. Perfect time for selective admission standards.",
    score: 92,
    confidence: 88,
    priority: "high",
    actionable: true,
    recommendation: "Implement premium tier recruitment strategy. Focus on exclusive referral programs.",
    impact: "positive",
    applicantIds: ["1", "4"],
    trend: "up",
    metadata: {
      category: "Quality",
      tags: ["premium", "referrals", "quality"],
      lastUpdated: "2024-01-20T10:30:00Z"
    }
  },
  {
    id: "insight-002", 
    type: "prediction",
    title: "February Application Spike Predicted",
    description: "AI models predict 60% increase in applications next month based on seasonal patterns and marketing campaigns.",
    score: 85,
    confidence: 92,
    priority: "critical",
    actionable: true,
    recommendation: "Increase review capacity by 40%. Schedule additional interview slots. Prepare expedited processing workflows.",
    impact: "neutral",
    applicantIds: [],
    trend: "up",
    metadata: {
      category: "Capacity",
      tags: ["seasonal", "capacity", "planning"],
      lastUpdated: "2024-01-20T09:15:00Z"
    }
  },
  {
    id: "insight-003",
    type: "risk",
    title: "Interview No-Show Pattern Detected",
    description: "Applicants from online sources show 35% higher no-show rates for interviews. Pattern correlates with application completeness.",
    score: 78,
    confidence: 82,
    priority: "medium",
    actionable: true,
    recommendation: "Implement pre-interview engagement protocol. Add reminder system and requirement verification.",
    impact: "negative",
    applicantIds: ["2", "5"],
    trend: "stable",
    metadata: {
      category: "Process",
      tags: ["interviews", "no-show", "engagement"],
      lastUpdated: "2024-01-20T08:45:00Z"
    }
  },
  {
    id: "insight-004",
    type: "compatibility",
    title: "Perfect Culture-Fit Candidates",
    description: "5 applicants show exceptional compatibility with club values and member demographics. 95% predicted success rate.",
    score: 96,
    confidence: 94,
    priority: "high",
    actionable: true,
    recommendation: "Fast-track these applications. Consider offering premium membership tiers or exclusive benefits.",
    impact: "positive",
    applicantIds: ["1", "2", "3", "4"],
    trend: "up",
    metadata: {
      category: "Culture Fit",
      tags: ["culture", "compatibility", "fast-track"],
      lastUpdated: "2024-01-20T11:00:00Z"
    }
  }
];

const mockAnalytics: ApplicantAnalytics = {
  totalApplicants: 342,
  approvalRate: 68.5,
  averageProcessingTime: 12.5,
  topRejectionReasons: [
    { reason: "Incomplete Documentation", count: 28, percentage: 32.5 },
    { reason: "References Unavailable", count: 22, percentage: 25.6 },
    { reason: "Financial Requirements", count: 18, percentage: 20.9 },
    { reason: "Cultural Fit Concerns", count: 12, percentage: 14.0 },
    { reason: "Capacity Limitations", count: 6, percentage: 7.0 }
  ],
  qualityScoreDistribution: [
    { range: "90-100", count: 45, percentage: 13.2 },
    { range: "80-89", count: 89, percentage: 26.0 },
    { range: "70-79", count: 112, percentage: 32.7 },
    { range: "60-69", count: 67, percentage: 19.6 },
    { range: "Below 60", count: 29, percentage: 8.5 }
  ],
  sourceAnalysis: [
    { source: "Member Referrals", count: 128, conversionRate: 82.3 },
    { source: "Website Direct", count: 89, conversionRate: 65.2 },
    { source: "Social Media", count: 67, conversionRate: 58.9 },
    { source: "Events & Networking", count: 45, conversionRate: 77.8 },
    { source: "Partner Clubs", count: 13, conversionRate: 92.3 }
  ],
  demographicInsights: {
    ageGroups: [
      { range: "25-35", count: 89, approvalRate: 72.1 },
      { range: "36-45", count: 124, approvalRate: 78.2 },
      { range: "46-55", count: 87, approvalRate: 65.5 },
      { range: "56-65", count: 32, approvalRate: 59.4 },
      { range: "65+", count: 10, approvalRate: 70.0 }
    ],
    locations: [
      { location: "Beverly Hills", count: 67, quality: 88.5 },
      { location: "Manhattan Beach", count: 45, quality: 85.2 },
      { location: "West Hollywood", count: 38, quality: 82.1 },
      { location: "Malibu", count: 29, quality: 91.3 },
      { location: "Santa Monica", count: 34, quality: 79.8 }
    ],
    professions: [
      { profession: "Finance Executive", count: 45, successRate: 84.4 },
      { profession: "Tech Entrepreneur", count: 38, successRate: 78.9 },
      { profession: "Healthcare Professional", count: 32, successRate: 81.3 },
      { profession: "Legal Professional", count: 28, successRate: 75.0 },
      { profession: "Entertainment Industry", count: 24, successRate: 70.8 }
    ]
  },
  seasonalTrends: [
    { month: "Jan", applications: 45, approvals: 31 },
    { month: "Feb", applications: 52, approvals: 36 },
    { month: "Mar", applications: 38, approvals: 26 },
    { month: "Apr", applications: 41, approvals: 29 },
    { month: "May", applications: 47, approvals: 33 },
    { month: "Jun", applications: 39, approvals: 25 }
  ],
  predictiveMetrics: {
    nextMonthApplications: 58,
    expectedApprovalRate: 71.2,
    capacityUtilization: 85.4
  }
};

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

export default function EnhancedApplicants() {
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);
  const [insights, setInsights] = useState<ApplicantInsight[]>(mockInsights);
  const [analytics, setAnalytics] = useState<ApplicantAnalytics>(mockAnalytics);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [sortBy, setSortBy] = useState<string>("score");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [selectedTab, setSelectedTab] = useState("applicants");
  const [filterPriority, setFilterPriority] = useState("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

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

  const handleRefreshInsights = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRefreshing(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-100 text-red-800 border-red-200";
      case "high": return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "compatibility": return Heart;
      case "risk": return AlertTriangle;
      case "opportunity": return Target;
      case "prediction": return Brain;
      case "trend": return TrendingUp;
      default: return Lightbulb;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return ArrowUp;
      case "down": return ArrowDown;
      case "stable": return Minus;
      default: return Minus;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up": return "text-green-600";
      case "down": return "text-red-600";
      case "stable": return "text-slate-600";
      default: return "text-slate-600";
    }
  };

  const filteredInsights = filterPriority === "all" 
    ? insights 
    : insights.filter(insight => insight.priority === filterPriority);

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

  return (
    <div className="space-y-8">
      {/* Enhanced Header with AI Branding */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 px-8 py-12">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                    Applicant Intelligence
                  </h1>
                  <p className="text-xl text-purple-100 mt-2">
                    AI-powered applicant screening with world-class insights and member conversion pipeline
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Sparkles className="w-4 h-4 mr-2" />
                  {insights.length} Active AI Insights
                </Badge>
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Target className="w-4 h-4 mr-2" />
                  {stats.approvalRate}% Approval Rate
                </Badge>
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  {analytics.predictiveMetrics.nextMonthApplications} Predicted Next Month
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                onClick={handleRefreshInsights}
                disabled={isRefreshing}
                variant="outline" 
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
              >
                {isRefreshing ? (
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4 mr-2" />
                )}
                Refresh AI Insights
              </Button>
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                <Upload className="w-4 h-4 mr-2" />
                Import Applicants
              </Button>
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button className="bg-white/20 border border-white/30 text-white hover:bg-white/30 backdrop-blur-sm">
                <UserPlus className="w-4 h-4 mr-2" />
                Add Applicant
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Cards with AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card className="lg:col-span-1 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            <p className="text-sm text-slate-600">Total Applicants</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-green-600">
              <ChevronUp className="w-3 h-3" />
              <span className="text-xs font-medium">+12% vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.pending}</p>
            <p className="text-sm text-slate-600">Pending Review</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-yellow-600">
              <Timer className="w-3 h-3" />
              <span className="text-xs font-medium">{analytics.averageProcessingTime} days avg</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.approved}</p>
            <p className="text-sm text-slate-600">Approved</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-green-600">
              <Percent className="w-3 h-3" />
              <span className="text-xs font-medium">{analytics.approvalRate}% rate</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.rejected}</p>
            <p className="text-sm text-slate-600">Rejected</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-red-600">
              <ChevronDown className="w-3 h-3" />
              <span className="text-xs font-medium">-5% vs last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
              <Brain className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.avgScore}</p>
            <p className="text-sm text-slate-600">Avg AI Score</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-purple-600">
              <Zap className="w-3 h-3" />
              <span className="text-xs font-medium">92% confidence</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
              <Target className="w-6 h-6 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{analytics.predictiveMetrics.nextMonthApplications}</p>
            <p className="text-sm text-slate-600">Predicted Next Month</p>
            <div className="mt-2 flex items-center justify-center gap-1 text-emerald-600">
              <Brain className="w-3 h-3" />
              <span className="text-xs font-medium">AI Forecast</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Integrated AI Insights and Applicants Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="applicants">Applicant Management</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
          <TabsTrigger value="analytics">Deep Analytics</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
        </TabsList>

        {/* Applicant Management Tab */}
        <TabsContent value="applicants" className="space-y-8">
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
                  <Button variant="outline" size="sm" onClick={handleRefreshInsights}>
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
        </TabsContent>

        {/* AI Insights Tab */}
        <TabsContent value="ai-insights" className="space-y-8">
          {/* Filter Bar */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-700">Filter by priority:</span>
            <div className="flex gap-2">
              {["all", "critical", "high", "medium", "low"].map(priority => (
                <Button
                  key={priority}
                  variant={filterPriority === priority ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterPriority(priority)}
                  className="capitalize"
                >
                  {priority}
                </Button>
              ))}
            </div>
          </div>

          {/* Insights Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredInsights.map((insight) => {
              const TypeIcon = getTypeIcon(insight.type);
              const TrendIcon = getTrendIcon(insight.trend);
              
              return (
                <Card key={insight.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                          <TypeIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{insight.title}</CardTitle>
                          <p className="text-sm text-slate-600 capitalize">{insight.type} • {insight.metadata.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getPriorityColor(insight.priority)}>
                          {insight.priority}
                        </Badge>
                        <div className={`flex items-center gap-1 ${getTrendColor(insight.trend)}`}>
                          <TrendIcon className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-slate-600">{insight.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-600 mb-1">AI Score</p>
                        <div className="flex items-center gap-2">
                          <Progress value={insight.score} className="flex-1 h-2" />
                          <span className="text-sm font-medium">{insight.score}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Confidence</p>
                        <div className="flex items-center gap-2">
                          <Progress value={insight.confidence} className="flex-1 h-2" />
                          <span className="text-sm font-medium">{insight.confidence}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-900 mb-1">AI Recommendation</h4>
                      <p className="text-sm text-blue-800">{insight.recommendation}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex gap-2">
                        {insight.metadata.tags.slice(0, 3).map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Details
                        </Button>
                        {insight.actionable && (
                          <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                            Take Action
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Deep Analytics Tab */}
        <TabsContent value="analytics" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Quality Score Distribution */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Quality Score Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.qualityScoreDistribution.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.range}</span>
                        <span className="text-slate-600">{item.count} ({item.percentage}%)</span>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Rejection Reasons */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-red-600" />
                  Top Rejection Reasons
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topRejectionReasons.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{item.reason}</span>
                        <span className="text-slate-600">{item.count} ({item.percentage}%)</span>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Source Analysis */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Application Sources Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.sourceAnalysis.map((item, index) => (
                    <div key={index} className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{item.source}</span>
                        <Badge className="bg-green-100 text-green-800">
                          {item.conversionRate}% conversion
                        </Badge>
                      </div>
                      <div className="text-sm text-slate-600">
                        {item.count} applications
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Demographic Insights */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  Demographics & Success Rates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Age Groups</h4>
                    <div className="space-y-2">
                      {analytics.demographicInsights.ageGroups.map((group, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm">{group.range}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-slate-600">{group.count}</span>
                            <Badge className="bg-blue-100 text-blue-800">
                              {group.approvalRate}% approved
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Predictions Tab */}
        <TabsContent value="predictions" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  Next Month Forecast
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      {analytics.predictiveMetrics.nextMonthApplications}
                    </div>
                    <div className="text-sm text-slate-600">Expected Applications</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {analytics.predictiveMetrics.expectedApprovalRate}%
                    </div>
                    <div className="text-sm text-slate-600">Predicted Approval Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-green-600" />
                  Capacity Planning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {analytics.predictiveMetrics.capacityUtilization}%
                    </div>
                    <div className="text-sm text-slate-600">Capacity Utilization</div>
                  </div>
                  <Progress value={analytics.predictiveMetrics.capacityUtilization} className="h-3" />
                  <div className="text-sm text-slate-600 text-center">
                    Optimal range: 70-85%
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-purple-600" />
                  Quality Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">↑ 12%</div>
                    <div className="text-sm text-slate-600">Quality Score Improvement</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">3.2 days</div>
                    <div className="text-sm text-slate-600">Faster Processing Predicted</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Optimization Tab */}
        <TabsContent value="optimization" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-600" />
                  Process Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-2">Immediate Actions</h4>
                    <ul className="space-y-2 text-sm text-yellow-800">
                      <li>• Automate reference verification for 40% faster processing</li>
                      <li>• Implement AI scoring for initial screening</li>
                      <li>• Create fast-track lane for high-quality referrals</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">Medium-term Improvements</h4>
                    <ul className="space-y-2 text-sm text-blue-800">
                      <li>• Enhance digital application experience</li>
                      <li>• Develop predictive quality scoring</li>
                      <li>• Implement automated interview scheduling</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  Quality Enhancement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2">High-Impact Strategies</h4>
                    <ul className="space-y-2 text-sm text-green-800">
                      <li>• Focus recruitment on finance and tech sectors</li>
                      <li>• Enhance member referral incentive program</li>
                      <li>• Target Beverly Hills and Malibu demographics</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-purple-900 mb-2">Innovation Opportunities</h4>
                    <ul className="space-y-2 text-sm text-purple-800">
                      <li>• Virtual reality club experience for applicants</li>
                      <li>• AI-powered cultural fit assessment</li>
                      <li>• Blockchain-based reference verification</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
