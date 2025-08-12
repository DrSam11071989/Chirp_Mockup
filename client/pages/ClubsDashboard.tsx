import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Calendar,
  MapPin,
  Star,
  Activity,
  Crown,
  Building,
  Target,
  Award,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Filter,
  Download,
  RefreshCw,
  Zap,
  Brain,
  LineChart,
  PieChart,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

interface Club {
  id: string;
  name: string;
  location: string;
  type: string;
  memberCount: number;
  revenue: number;
  satisfaction: number;
  occupancy: number;
  growth: number;
  status: "excellent" | "good" | "warning" | "critical";
  onboardedDate: string;
  tier: "Premium" | "Standard" | "Basic";
  metrics: {
    events: number;
    applications: number;
    retention: number;
    avgSpend: number;
  };
}

const mockClubs: Club[] = [
  {
    id: "1",
    name: "Riverside Country Club",
    location: "Beverly Hills, CA",
    type: "Golf & Social",
    memberCount: 450,
    revenue: 2340000,
    satisfaction: 4.8,
    occupancy: 89,
    growth: 12,
    status: "excellent",
    onboardedDate: "2023-01-15",
    tier: "Premium",
    metrics: { events: 45, applications: 23, retention: 94, avgSpend: 5200 }
  },
  {
    id: "2", 
    name: "Ocean Vista Country Club",
    location: "Malibu, CA",
    type: "Golf & Marina",
    memberCount: 320,
    revenue: 1890000,
    satisfaction: 4.6,
    occupancy: 76,
    growth: 8,
    status: "good",
    onboardedDate: "2023-03-22",
    tier: "Premium",
    metrics: { events: 32, applications: 18, retention: 87, avgSpend: 5900 }
  },
  {
    id: "3",
    name: "Metropolitan Business Club",
    location: "Downtown LA, CA", 
    type: "Business & Dining",
    memberCount: 650,
    revenue: 1560000,
    satisfaction: 4.4,
    occupancy: 92,
    growth: -2,
    status: "warning",
    onboardedDate: "2022-11-08",
    tier: "Standard",
    metrics: { events: 28, applications: 35, retention: 82, avgSpend: 2400 }
  },
  {
    id: "4",
    name: "Sunset Hills Golf Club",
    location: "Pasadena, CA",
    type: "Golf",
    memberCount: 280,
    revenue: 980000,
    satisfaction: 4.2,
    occupancy: 68,
    growth: 15,
    status: "good",
    onboardedDate: "2023-06-10",
    tier: "Standard",
    metrics: { events: 22, applications: 12, retention: 89, avgSpend: 3500 }
  },
  {
    id: "5",
    name: "Elite Tennis Academy",
    location: "Santa Monica, CA",
    type: "Tennis & Fitness",
    memberCount: 180,
    revenue: 720000,
    satisfaction: 4.9,
    occupancy: 85,
    growth: 25,
    status: "excellent",
    onboardedDate: "2023-08-03",
    tier: "Basic",
    metrics: { events: 38, applications: 15, retention: 96, avgSpend: 4000 }
  },
  {
    id: "6",
    name: "Marina Bay Yacht Club",
    location: "Long Beach, CA",
    type: "Marina & Social",
    memberCount: 220,
    revenue: 1120000,
    satisfaction: 4.7,
    occupancy: 71,
    growth: 6,
    status: "good",
    onboardedDate: "2023-02-18",
    tier: "Premium",
    metrics: { events: 19, applications: 8, retention: 91, avgSpend: 5100 }
  }
];

const platformMetrics = {
  totalClubs: mockClubs.length,
  totalMembers: mockClubs.reduce((sum, club) => sum + club.memberCount, 0),
  totalRevenue: mockClubs.reduce((sum, club) => sum + club.revenue, 0),
  avgSatisfaction: mockClubs.reduce((sum, club) => sum + club.satisfaction, 0) / mockClubs.length,
  growth: {
    clubs: 23,
    members: 15,
    revenue: 18
  }
};

export default function ClubsDashboard() {
  const [timeFilter, setTimeFilter] = useState("12months");
  const [statusFilter, setStatusFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [sortBy, setSortBy] = useState("revenue");
  const [viewMode, setViewMode] = useState("grid");

  const filteredClubs = mockClubs.filter(club => {
    if (statusFilter !== "all" && club.status !== statusFilter) return false;
    if (tierFilter !== "all" && club.tier !== tierFilter) return false;
    return true;
  }).sort((a, b) => {
    switch (sortBy) {
      case "revenue": return b.revenue - a.revenue;
      case "members": return b.memberCount - a.memberCount;
      case "satisfaction": return b.satisfaction - a.satisfaction;
      case "growth": return b.growth - a.growth;
      default: return 0;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-green-600 bg-green-50 border-green-200";
      case "good": return "text-blue-600 bg-blue-50 border-blue-200";
      case "warning": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "critical": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Premium": return "text-purple-600 bg-purple-50 border-purple-200";
      case "Standard": return "text-blue-600 bg-blue-50 border-blue-200";
      case "Basic": return "text-slate-600 bg-slate-50 border-slate-200";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Building className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Clubs Dashboard</h1>
                  <p className="text-blue-200">Platform-wide club performance analytics</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh Data
                </Button>
              </div>
            </div>

            {/* Platform Overview Cards */}
            <div className="grid grid-cols-4 gap-6 mt-8">
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-200 text-sm">Total Clubs</p>
                      <p className="text-3xl font-bold text-white">{platformMetrics.totalClubs}</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm">+{platformMetrics.growth.clubs}% growth</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-200 text-sm">Total Members</p>
                      <p className="text-3xl font-bold text-white">{platformMetrics.totalMembers.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-emerald-600 flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm">+{platformMetrics.growth.members}% growth</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-200 text-sm">Total Revenue</p>
                      <p className="text-3xl font-bold text-white">${(platformMetrics.totalRevenue / 1000000).toFixed(1)}M</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-purple-600 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm">+{platformMetrics.growth.revenue}% growth</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-200 text-sm">Avg Satisfaction</p>
                      <p className="text-3xl font-bold text-white">{platformMetrics.avgSatisfaction.toFixed(1)}</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-amber-600 flex items-center justify-center">
                      <Star className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-400 text-sm">Excellent rating</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Filters and Controls */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">Filters:</span>
                  </div>
                  
                  <Select value={timeFilter} onValueChange={setTimeFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3months">Last 3 months</SelectItem>
                      <SelectItem value="6months">Last 6 months</SelectItem>
                      <SelectItem value="12months">Last 12 months</SelectItem>
                      <SelectItem value="24months">Last 2 years</SelectItem>
                      <SelectItem value="all">All time</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="excellent">Excellent</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={tierFilter} onValueChange={setTierFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tiers</SelectItem>
                      <SelectItem value="Premium">Premium</SelectItem>
                      <SelectItem value="Standard">Standard</SelectItem>
                      <SelectItem value="Basic">Basic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-4">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="revenue">Sort by Revenue</SelectItem>
                      <SelectItem value="members">Sort by Members</SelectItem>
                      <SelectItem value="satisfaction">Sort by Rating</SelectItem>
                      <SelectItem value="growth">Sort by Growth</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex border rounded-lg">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                    >
                      <BarChart3 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                    >
                      <LineChart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Clubs Grid/List */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredClubs.map((club) => (
                <Card key={club.id} className="border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg font-bold text-slate-900">{club.name}</CardTitle>
                        <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {club.location}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge className={getStatusColor(club.status)} variant="outline">
                          {club.status}
                        </Badge>
                        <Badge className={getTierColor(club.tier)} variant="outline">
                          {club.tier}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-xl font-bold text-blue-600">{club.memberCount}</div>
                        <div className="text-xs text-slate-600">Members</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-xl font-bold text-green-600">
                          ${(club.revenue / 1000000).toFixed(1)}M
                        </div>
                        <div className="text-xs text-slate-600">Revenue</div>
                      </div>
                    </div>

                    {/* Performance Indicators */}
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Satisfaction</span>
                          <span className="font-medium">{club.satisfaction}/5.0</span>
                        </div>
                        <Progress value={(club.satisfaction / 5) * 100} className="h-2" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Occupancy</span>
                          <span className="font-medium">{club.occupancy}%</span>
                        </div>
                        <Progress value={club.occupancy} className="h-2" />
                      </div>
                    </div>

                    {/* Growth Indicator */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <span className="text-sm text-slate-600">Growth (YoY)</span>
                      <div className="flex items-center gap-1">
                        {club.growth > 0 ? (
                          <ArrowUpRight className="w-4 h-4 text-green-600" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-red-600" />
                        )}
                        <span className={`font-bold ${club.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.abs(club.growth)}%
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Analytics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Club Performance List</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3">Club</th>
                        <th className="text-left p-3">Location</th>
                        <th className="text-left p-3">Tier</th>
                        <th className="text-left p-3">Members</th>
                        <th className="text-left p-3">Revenue</th>
                        <th className="text-left p-3">Rating</th>
                        <th className="text-left p-3">Growth</th>
                        <th className="text-left p-3">Status</th>
                        <th className="text-left p-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClubs.map((club) => (
                        <tr key={club.id} className="border-b hover:bg-slate-50">
                          <td className="p-3">
                            <div>
                              <div className="font-medium">{club.name}</div>
                              <div className="text-sm text-slate-600">{club.type}</div>
                            </div>
                          </td>
                          <td className="p-3 text-sm">{club.location}</td>
                          <td className="p-3">
                            <Badge className={getTierColor(club.tier)} variant="outline">
                              {club.tier}
                            </Badge>
                          </td>
                          <td className="p-3 font-medium">{club.memberCount.toLocaleString()}</td>
                          <td className="p-3 font-medium">${(club.revenue / 1000000).toFixed(1)}M</td>
                          <td className="p-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-amber-400" />
                              <span className="font-medium">{club.satisfaction}</span>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-1">
                              {club.growth > 0 ? (
                                <TrendingUp className="w-4 h-4 text-green-600" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-600" />
                              )}
                              <span className={`font-medium ${club.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {Math.abs(club.growth)}%
                              </span>
                            </div>
                          </td>
                          <td className="p-3">
                            <Badge className={getStatusColor(club.status)} variant="outline">
                              {club.status}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <BarChart3 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Performance Insights */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                AI Performance Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                  <h4 className="font-semibold text-green-800 mb-2">Top Performers</h4>
                  <p className="text-sm text-green-700">
                    Elite Tennis Academy shows exceptional 25% growth with 4.9 satisfaction rating
                  </p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                  <h4 className="font-semibold text-yellow-800 mb-2">Attention Needed</h4>
                  <p className="text-sm text-yellow-700">
                    Metropolitan Business Club showing decline - recommend member engagement review
                  </p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-semibold text-blue-800 mb-2">Growth Opportunity</h4>
                  <p className="text-sm text-blue-700">
                    Marina Bay shows excellent member satisfaction and engagement trends
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
