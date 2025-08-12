import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Coffee,
  Utensils,
  Car,
  Plane,
  CreditCard,
  ShoppingBag,
  Wine,
  Camera,
  Building,
  AlertTriangle,
  CheckCircle,
  InfoIcon,
  ExternalLink,
  MessageSquare,
  Share2,
  Edit3,
  Crown,
  Network,
  BarChart3,
  Briefcase,
  UserCheck,
} from "lucide-react";

// Extended member interface with 3rd party integration data
interface MemberWithIntegrations {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: string;
  memberSince: string;
  status: string;
  avatar: string;
  address: string;
  lastActivity: string;
  totalSpent: string;
  eventsAttended: number;
  referrals: number;
  satisfaction: number;
  tierColor: string;
  interests: string[];
  // 3rd party integration data
  integrationData: {
    jonasPOS: {
      active: boolean;
      lastTransaction: string;
      totalTransactions: number;
      favoriteItems: string[];
      averageSpend: string;
      loyaltyPoints: number;
      recentPurchases: Array<{
        date: string;
        item: string;
        amount: string;
        location: string;
      }>;
    };
    foreTees: {
      active: boolean;
      handicap: number;
      roundsPlayed: number;
      favoriteCoourse: string;
      lastRound: string;
      averageScore: number;
      recentRounds: Array<{
        date: string;
        course: string;
        score: number;
        par: number;
      }>;
    };
    powerBI: {
      active: boolean;
      engagementScore: number;
      visitFrequency: string;
      peakHours: string[];
      seasonalPatterns: string[];
      spendingTrends: string[];
    };
    paceSetter: {
      active: boolean;
      fitnessLevel: string;
      classesAttended: number;
      favoriteWorkouts: string[];
      lastWorkout: string;
      monthlyGoals: {
        target: number;
        achieved: number;
      };
    };
  };
  // AI insights
  aiInsights: {
    retentionRisk: "low" | "medium" | "high";
    spendingPattern: string;
    engagementLevel: "low" | "medium" | "high";
    recommendations: string[];
    nextBestAction: string;
    lifetimeValue: string;
    churnPrediction: number;
    satisfactionTrend: "improving" | "stable" | "declining";
  };
}

const mockMemberData: MemberWithIntegrations = {
  id: "1",
  name: "Alexander Pemberton III",
  email: "alexander@pemberton.estate",
  phone: "+1 (555) 987-6543",
  tier: "Platinum Elite",
  memberSince: "2019-06-01",
  status: "Active",
  avatar: "AP",
  address: "456 Estate Boulevard, Beverly Hills, CA 90210",
  lastActivity: "2024-01-15T16:30:00Z",
  totalSpent: "$125,450",
  eventsAttended: 247,
  referrals: 8,
  satisfaction: 4.9,
  tierColor: "from-amber-500 to-yellow-500",
  interests: ["Golf", "Wine Tasting", "Fine Dining", "Tennis"],
  integrationData: {
    jonasPOS: {
      active: true,
      lastTransaction: "2024-01-15",
      totalTransactions: 342,
      favoriteItems: ["Wagyu Steak", "Dom Pérignon 2012", "Lobster Thermidor"],
      averageSpend: "$185",
      loyaltyPoints: 15420,
      recentPurchases: [
        { date: "2024-01-15", item: "Wine Tasting Flight", amount: "$45", location: "Main Dining" },
        { date: "2024-01-14", item: "Golf Pro Shop - Titleist Pro V1", amount: "$58", location: "Pro Shop" },
        { date: "2024-01-12", item: "Dinner for Two", amount: "$285", location: "Private Dining" },
        { date: "2024-01-10", item: "Spa Treatment", amount: "$220", location: "Wellness Center" },
      ]
    },
    foreTees: {
      active: true,
      handicap: 8.2,
      roundsPlayed: 127,
      favoriteCoourse: "Championship Course",
      lastRound: "2024-01-14",
      averageScore: 78,
      recentRounds: [
        { date: "2024-01-14", course: "Championship Course", score: 76, par: 72 },
        { date: "2024-01-11", course: "Executive Course", score: 82, par: 72 },
        { date: "2024-01-08", course: "Championship Course", score: 74, par: 72 },
        { date: "2024-01-05", course: "Links Course", score: 79, par: 72 },
      ]
    },
    powerBI: {
      active: true,
      engagementScore: 94,
      visitFrequency: "3.2 times/week",
      peakHours: ["6-9 AM", "5-8 PM"],
      seasonalPatterns: ["High summer usage", "Golf-focused spring/fall"],
      spendingTrends: ["Increasing dining", "Consistent golf", "Growing spa usage"]
    },
    paceSetter: {
      active: true,
      fitnessLevel: "Advanced",
      classesAttended: 48,
      favoriteWorkouts: ["HIIT", "Yoga", "Personal Training"],
      lastWorkout: "2024-01-14",
      monthlyGoals: {
        target: 12,
        achieved: 8
      }
    }
  },
  aiInsights: {
    retentionRisk: "low",
    spendingPattern: "Premium consistent spender with seasonal variations",
    engagementLevel: "high",
    recommendations: [
      "Invite to exclusive wine tasting events",
      "Offer golf tournament participation",
      "Suggest spa package for family members",
      "Consider board nomination"
    ],
    nextBestAction: "Invite to upcoming Chairman's Circle dinner",
    lifetimeValue: "$850,000",
    churnPrediction: 2,
    satisfactionTrend: "improving"
  }
};

export default function MemberDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState<MemberWithIntegrations | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPDFPreview, setShowPDFPreview] = useState(false);

  useEffect(() => {
    // Load member data - check localStorage first for converted members
    const loadMemberData = () => {
      const storedMembers = JSON.parse(localStorage.getItem("chirp-members") || "[]");
      const foundMember = storedMembers.find((m: any) => m.id === id);

      if (foundMember) {
        // This is a converted member with comprehensive data
        setMember(foundMember);
      } else {
        // Use mock data for demo members
        setMember(mockMemberData);
      }
      setLoading(false);
    };

    setTimeout(loadMemberData, 1000);
  }, [id]);

  const handleExportPDF = () => {
    setShowPDFPreview(true);
    // In real implementation, generate PDF here
    console.log("Exporting member profile to PDF...");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-green-600 bg-green-100";
      case "medium": return "text-yellow-600 bg-yellow-100";
      case "high": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getEngagementColor = (level: string) => {
    switch (level) {
      case "high": return "text-green-600";
      case "medium": return "text-yellow-600";
      case "low": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-slate-600">Loading member profile...</p>
        </div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Member Not Found</h2>
          <p className="text-slate-600">The requested member profile could not be found.</p>
          <Button onClick={() => navigate("/members")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Members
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
                onClick={() => navigate("/members")}
                className="text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Members
              </Button>
              <div className="h-6 w-px bg-slate-300"></div>
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-white shadow-lg">
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback className={`text-xl font-bold bg-gradient-to-br ${member.tierColor} text-white`}>
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-3xl font-bold text-slate-900">{member.name}</h1>
                  <p className="text-slate-600">{member.email}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <Badge className={`bg-gradient-to-r ${member.tierColor} text-white`}>
                      <Crown className="w-3 h-3 mr-1" />
                      {member.tier}
                    </Badge>
                    <Badge className="bg-green-100 text-green-800">
                      {member.status}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <MessageSquare className="w-4 h-4 mr-2" />
                Send Message
              </Button>
              <Button variant="outline">
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Profile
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
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-slate-900">{formatDate(member.memberSince)}</p>
              <p className="text-sm text-slate-600">Member Since</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-lg font-bold text-slate-900">{member.totalSpent}</p>
              <p className="text-sm text-slate-600">Total Spent</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-lg font-bold text-slate-900">{member.eventsAttended}</p>
              <p className="text-sm text-slate-600">Events Attended</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-lg font-bold text-slate-900">{member.satisfaction}</p>
              <p className="text-sm text-slate-600">Satisfaction</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
              <p className="text-lg font-bold text-slate-900">{member.referrals}</p>
              <p className="text-sm text-slate-600">Referrals</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="integrations">3rd Party Data</TabsTrigger>
            <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="application">Application Data</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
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
                      <label className="text-sm font-medium text-slate-600">Phone</label>
                      <p className="text-slate-900">{member.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Status</label>
                      <p className="text-slate-900">{member.status}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Address</label>
                    <p className="text-slate-900">{member.address}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Last Activity</label>
                    <p className="text-slate-900">{formatDate(member.lastActivity)}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    Interests & Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {member.interests.map((interest) => (
                      <Badge key={interest} variant="outline">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 3rd Party Integrations Tab */}
          <TabsContent value="integrations" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Jonas POS */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Jonas POS
                    <Badge className="bg-green-100 text-green-800 ml-auto">Active</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600">Total Transactions</label>
                      <p className="text-xl font-bold text-slate-900">{member.integrationData.jonasPOS.totalTransactions}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Average Spend</label>
                      <p className="text-xl font-bold text-slate-900">{member.integrationData.jonasPOS.averageSpend}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Loyalty Points</label>
                    <p className="text-lg font-semibold text-amber-600">{member.integrationData.jonasPOS.loyaltyPoints.toLocaleString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Favorite Items</label>
                    <div className="space-y-1">
                      {member.integrationData.jonasPOS.favoriteItems.map((item) => (
                        <p key={item} className="text-sm text-slate-700">{item}</p>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Recent Purchases</label>
                    <div className="space-y-2 mt-2">
                      {member.integrationData.jonasPOS.recentPurchases.map((purchase, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-slate-50 rounded">
                          <div>
                            <p className="text-sm font-medium">{purchase.item}</p>
                            <p className="text-xs text-slate-600">{purchase.location} • {formatDate(purchase.date)}</p>
                          </div>
                          <p className="text-sm font-semibold">{purchase.amount}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* ForeTees */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    ForeTees
                    <Badge className="bg-green-100 text-green-800 ml-auto">Active</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600">Handicap</label>
                      <p className="text-xl font-bold text-slate-900">{member.integrationData.foreTees.handicap}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Rounds Played</label>
                      <p className="text-xl font-bold text-slate-900">{member.integrationData.foreTees.roundsPlayed}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600">Average Score</label>
                      <p className="text-lg font-semibold text-green-600">{member.integrationData.foreTees.averageScore}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Favorite Course</label>
                      <p className="text-sm text-slate-700">{member.integrationData.foreTees.favoriteCoourse}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Recent Rounds</label>
                    <div className="space-y-2 mt-2">
                      {member.integrationData.foreTees.recentRounds.map((round, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-slate-50 rounded">
                          <div>
                            <p className="text-sm font-medium">{round.course}</p>
                            <p className="text-xs text-slate-600">{formatDate(round.date)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold">{round.score}</p>
                            <p className="text-xs text-slate-600">Par {round.par}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Power BI */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Power BI Analytics
                    <Badge className="bg-green-100 text-green-800 ml-auto">Active</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600">Engagement Score</label>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={member.integrationData.powerBI.engagementScore} className="flex-1" />
                        <span className="text-lg font-bold text-slate-900">{member.integrationData.powerBI.engagementScore}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Visit Frequency</label>
                      <p className="text-lg font-semibold text-blue-600">{member.integrationData.powerBI.visitFrequency}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Peak Hours</label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {member.integrationData.powerBI.peakHours.map((hour) => (
                        <Badge key={hour} variant="outline" className="text-xs">
                          {hour}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Spending Trends</label>
                    <div className="space-y-1 mt-1">
                      {member.integrationData.powerBI.spendingTrends.map((trend) => (
                        <p key={trend} className="text-sm text-slate-700 flex items-center gap-2">
                          <TrendingUp className="w-3 h-3 text-green-500" />
                          {trend}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pace Setter */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Pace Setter Fitness
                    <Badge className="bg-green-100 text-green-800 ml-auto">Active</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-600">Fitness Level</label>
                      <p className="text-lg font-semibold text-purple-600">{member.integrationData.paceSetter.fitnessLevel}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Classes Attended</label>
                      <p className="text-xl font-bold text-slate-900">{member.integrationData.paceSetter.classesAttended}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Monthly Goal Progress</label>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={(member.integrationData.paceSetter.monthlyGoals.achieved / member.integrationData.paceSetter.monthlyGoals.target) * 100} className="flex-1" />
                      <span className="text-sm font-medium">{member.integrationData.paceSetter.monthlyGoals.achieved}/{member.integrationData.paceSetter.monthlyGoals.target}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-600">Favorite Workouts</label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {member.integrationData.paceSetter.favoriteWorkouts.map((workout) => (
                        <Badge key={workout} variant="outline" className="text-xs">
                          {workout}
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
                  <h3 className="text-lg font-semibold mb-2">Retention Risk</h3>
                  <Badge className={`text-sm px-3 py-1 ${getRiskColor(member.aiInsights.retentionRisk)}`}>
                    {member.aiInsights.retentionRisk.toUpperCase()}
                  </Badge>
                  <p className="text-sm text-slate-600 mt-2">Churn Prediction: {member.aiInsights.churnPrediction}%</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Engagement Level</h3>
                  <p className={`text-xl font-bold ${getEngagementColor(member.aiInsights.engagementLevel)}`}>
                    {member.aiInsights.engagementLevel.toUpperCase()}
                  </p>
                  <p className="text-sm text-slate-600 mt-2">Satisfaction: {member.aiInsights.satisfactionTrend}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Lifetime Value</h3>
                  <p className="text-2xl font-bold text-amber-600">{member.aiInsights.lifetimeValue}</p>
                  <p className="text-sm text-slate-600 mt-2">Projected Value</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-600">
                    <Target className="w-5 h-5" />
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {member.aiInsights.recommendations.map((rec, index) => (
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
                  <CardTitle className="flex items-center gap-2 text-purple-600">
                    <Zap className="w-5 h-5" />
                    Next Best Action
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-lg font-medium text-purple-900 mb-2">{member.aiInsights.nextBestAction}</p>
                    <p className="text-sm text-purple-700">Based on behavior patterns and engagement analytics</p>
                  </div>
                  <div className="mt-4">
                    <label className="text-sm font-medium text-slate-600">Spending Pattern Analysis</label>
                    <p className="text-sm text-slate-700 mt-1">{member.aiInsights.spendingPattern}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Application Data Tab */}
          <TabsContent value="application" className="space-y-6">
            {member.applicationData ? (
              <div className="space-y-6">
                {/* Membership Type */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="w-5 h-5" />
                      Membership Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Membership Type</label>
                        <p className="text-slate-900">{member.applicationData.membershipType}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Billing Method</label>
                        <p className="text-slate-900">{member.applicationData.preferences.billingMethod}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Detailed Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Full Name</label>
                        <p className="text-slate-900">
                          {member.applicationData.personalInfo.prefix} {member.applicationData.personalInfo.firstName} {member.applicationData.personalInfo.middleName} {member.applicationData.personalInfo.lastName}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Birth Date</label>
                        <p className="text-slate-900">{formatDate(member.applicationData.personalInfo.birthDate)}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Birth Location</label>
                        <p className="text-slate-900">{member.applicationData.personalInfo.birthCity}, {member.applicationData.personalInfo.birthState}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Marital Status</label>
                        <p className="text-slate-900">{member.applicationData.personalInfo.maritalStatus}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Main Residence</label>
                        <p className="text-slate-900">
                          {member.applicationData.personalInfo.mainResidence.street}
                          {member.applicationData.personalInfo.mainResidence.apt && `, ${member.applicationData.personalInfo.mainResidence.apt}`}
                          <br />
                          {member.applicationData.personalInfo.mainResidence.city}, {member.applicationData.personalInfo.mainResidence.state} {member.applicationData.personalInfo.mainResidence.zip}
                        </p>
                      </div>
                    </div>
                    {member.applicationData.personalInfo.secondaryResidence?.hasSecondary && (
                      <div>
                        <label className="text-sm font-medium text-slate-600">Secondary Residence</label>
                        <p className="text-slate-900">{member.applicationData.personalInfo.secondaryResidence.address}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Employment Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5" />
                      Employment Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Occupation</label>
                        <p className="text-slate-900">{member.applicationData.employmentInfo.occupation}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Years Employed</label>
                        <p className="text-slate-900">{member.applicationData.employmentInfo.yearsEmployed}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Business Name</label>
                        <p className="text-slate-900">{member.applicationData.employmentInfo.businessName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Business Location</label>
                        <p className="text-slate-900">{member.applicationData.employmentInfo.businessCity}, {member.applicationData.employmentInfo.businessState}</p>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-600">Education Level</label>
                      <p className="text-slate-900">{member.applicationData.employmentInfo.educationLevel}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* References */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <UserCheck className="w-5 h-5" />
                      References & Sponsor
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-medium text-slate-900 mb-3">Sponsor</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-blue-50 rounded-lg">
                        <div>
                          <label className="text-sm font-medium text-slate-600">Name</label>
                          <p className="text-slate-900">{member.applicationData.references.sponsor.name}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Years Known</label>
                          <p className="text-slate-900">{member.applicationData.references.sponsor.yearsKnown}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Email</label>
                          <p className="text-slate-900">{member.applicationData.references.sponsor.email}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-600">Phone</label>
                          <p className="text-slate-900">{member.applicationData.references.sponsor.phone}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-slate-900 mb-3">Personal References</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {member.applicationData.references.personalReferences.map((ref, index) => (
                          <div key={index} className="p-4 border rounded-lg">
                            <h5 className="font-medium text-slate-900">Reference {index + 1}</h5>
                            <div className="mt-2 space-y-2">
                              <p className="text-sm"><strong>Name:</strong> {ref.name}</p>
                              <p className="text-sm"><strong>Years Known:</strong> {ref.yearsKnown}</p>
                              <p className="text-sm"><strong>Phone:</strong> {ref.phone}</p>
                              <p className="text-sm"><strong>Email:</strong> {ref.email}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Activities & Interests */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="w-5 h-5" />
                      Activities & Interests
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {Object.entries(member.applicationData.activities).map(([activity, data]) => {
                        if (activity === "otherActivities") {
                          return data ? (
                            <div key={activity} className="col-span-full p-4 bg-slate-50 rounded-lg">
                              <h5 className="font-medium text-slate-900 mb-2">Other Activities</h5>
                              <p className="text-sm text-slate-700">{data}</p>
                            </div>
                          ) : null;
                        }

                        const activityData = data as { applicant: boolean; spouse?: boolean };
                        if (!activityData.applicant && !activityData.spouse) return null;

                        return (
                          <div key={activity} className="p-3 border rounded-lg">
                            <h5 className="font-medium text-slate-900 capitalize mb-2">
                              {activity.replace(/([A-Z])/g, ' $1').trim()}
                            </h5>
                            <div className="space-y-1">
                              {activityData.applicant && (
                                <Badge variant="outline" className="text-xs">
                                  Applicant
                                </Badge>
                              )}
                              {activityData.spouse && (
                                <Badge variant="outline" className="text-xs">
                                  Spouse
                                </Badge>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Financial Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" />
                      Financial Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-600">Bank Institution</label>
                        <p className="text-slate-900">{member.applicationData.financialInfo.bankInstitutionName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Bank Contact</label>
                        <p className="text-slate-900">{member.applicationData.financialInfo.bankContactName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-600">Bank Location</label>
                        <p className="text-slate-900">{member.applicationData.financialInfo.bankCity}, {member.applicationData.financialInfo.bankState}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Background Check */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Background Verification
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm font-medium">Felony Conviction</span>
                        <Badge className={member.applicationData.backgroundCheck.felonyConviction ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}>
                          {member.applicationData.backgroundCheck.felonyConviction ? "Yes" : "No"}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm font-medium">Club Issues</span>
                        <Badge className={member.applicationData.backgroundCheck.clubIssues ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}>
                          {member.applicationData.backgroundCheck.clubIssues ? "Yes" : "No"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Legal Consents */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Legal Agreements & Consents
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(member.applicationData.legalConsents).map(([consent, value]) => (
                        <div key={consent} className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="text-sm font-medium capitalize">
                            {consent.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <Badge className={value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                            {value ? "Agreed" : "Not Agreed"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <FileText className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    No Application Data Available
                  </h3>
                  <p className="text-slate-600">
                    This member was created before the comprehensive application system was implemented.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Activity Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 border-l-4 border-blue-500 bg-blue-50">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                      <Wine className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">Wine Tasting Event</h4>
                      <p className="text-sm text-slate-600">Attended premium wine tasting in the cellar</p>
                      <p className="text-xs text-slate-500">2 hours ago</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 border-l-4 border-green-500 bg-green-50">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                      <Activity className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">Golf Round Completed</h4>
                      <p className="text-sm text-slate-600">Shot 76 on Championship Course</p>
                      <p className="text-xs text-slate-500">Yesterday</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 border-l-4 border-purple-500 bg-purple-50">
                    <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">Fitness Class</h4>
                      <p className="text-sm text-slate-600">Completed HIIT workout session</p>
                      <p className="text-xs text-slate-500">2 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Member Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-500" />
                      <span className="font-medium">Membership Agreement</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-green-500" />
                      <span className="font-medium">Payment History</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-purple-500" />
                      <span className="font-medium">Event Participation</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-amber-500" />
                      <span className="font-medium">Feedback History</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* PDF Preview Dialog */}
      <Dialog open={showPDFPreview} onOpenChange={setShowPDFPreview}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Export Member Profile</DialogTitle>
            <DialogDescription>
              Generate a comprehensive PDF report of {member.name}'s profile including all integration data and AI insights.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-slate-50">
              <h4 className="font-medium mb-2">PDF Report will include:</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Personal information and contact details</li>
                <li>• Integration data from Jonas POS, ForeTees, Power BI, and Pace Setter</li>
                <li>• AI insights and recommendations</li>
                <li>• Activity timeline and engagement metrics</li>
                <li>• Complete spending and usage analytics</li>
              </ul>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowPDFPreview(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setShowPDFPreview(false);
                // Simulate PDF generation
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
