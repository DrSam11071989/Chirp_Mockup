import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Star,
  Heart,
  Search,
  Filter,
  Bell,
  CheckCircle,
  XCircle,
  Eye,
  UserPlus,
  UserMinus,
  Wine,
  Utensils,
  Music,
  Trophy,
  Camera,
  Gift,
  Sparkles,
  Brain,
  Target,
  TrendingUp,
  AlertCircle,
  Info,
  Zap,
  Crown,
  Diamond,
  Award,
  Coffee,
  Car,
  Plane,
  Building2,
  Phone,
  Mail,
  Globe,
  Share2,
  BookmarkPlus,
  Bookmark,
  MessageCircle,
  ThumbsUp,
  Send,
  ArrowRight,
  RefreshCw
} from "lucide-react";
import { type UserPersona } from "@/data/personas";

interface ClubEvent {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  endTime: string;
  venue: string;
  capacity: number;
  registrations: number;
  waitlist: number;
  price: number;
  memberPrice: number;
  isPrivate: boolean;
  requiresApproval: boolean;
  tags: string[];
  organizer: string;
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  image?: string;
  amenities: string[];
  dressCode: string;
  rsvpDeadline: string;
  registrationStatus: "not_registered" | "registered" | "waitlisted" | "declined";
  invitationStatus: "invited" | "not_invited" | "special_invite";
  aiRecommendationScore: number;
  matchingInterests: string[];
  similarMembers: string[];
  weatherSuitability: "excellent" | "good" | "fair" | "poor";
  popularityTrend: "rising" | "stable" | "declining";
  lastYearAttendance?: number;
  memberFeedback: {
    rating: number;
    reviews: number;
  };
  exclusivityLevel: "members_only" | "tier_exclusive" | "invitation_only" | "public";
  contactInfo: {
    name: string;
    email: string;
    phone: string;
  };
}

interface AIInsight {
  id: string;
  type: "recommendation" | "trending" | "opportunity" | "reminder";
  title: string;
  description: string;
  eventIds: string[];
  priority: "high" | "medium" | "low";
  actionable: boolean;
  icon: any;
}

const mockEvents: ClubEvent[] = [
  {
    id: "evt-001",
    title: "Annual Wine & Cheese Gala",
    description: "An elegant evening celebrating our finest wine collection paired with artisanal cheeses from around the world. Join us for live jazz music and networking with fellow wine enthusiasts.",
    category: "Social",
    date: "2024-02-15",
    time: "18:00",
    endTime: "22:00",
    venue: "Grand Ballroom",
    capacity: 150,
    registrations: 78,
    waitlist: 12,
    price: 150,
    memberPrice: 120,
    isPrivate: false,
    requiresApproval: false,
    tags: ["Wine", "Gourmet", "Networking", "Music"],
    organizer: "Sarah Martinez",
    status: "upcoming",
    image: "/api/placeholder/600/300",
    amenities: ["Valet Parking", "Coat Check", "Photography", "Live Music"],
    dressCode: "Cocktail Attire",
    rsvpDeadline: "2024-02-10",
    registrationStatus: "not_registered",
    invitationStatus: "invited",
    aiRecommendationScore: 95,
    matchingInterests: ["Wine Tasting", "Fine Dining", "Music"],
    similarMembers: ["Victoria Sterling", "Robert Chen", "Margaret Williams"],
    weatherSuitability: "excellent",
    popularityTrend: "rising",
    lastYearAttendance: 142,
    memberFeedback: { rating: 4.8, reviews: 24 },
    exclusivityLevel: "members_only",
    contactInfo: {
      name: "Events Team",
      email: "events@riverside.club",
      phone: "+1 (555) 123-4567"
    }
  },
  {
    id: "evt-002", 
    title: "Championship Golf Tournament",
    description: "Compete in our monthly championship golf tournament. Open to all skill levels with handicap divisions. Winner receives the coveted Crystal Eagle trophy.",
    category: "Sports",
    date: "2024-02-18",
    time: "07:00",
    endTime: "16:00",
    venue: "Championship Golf Course",
    capacity: 60,
    registrations: 45,
    waitlist: 8,
    price: 75,
    memberPrice: 45,
    isPrivate: false,
    requiresApproval: false,
    tags: ["Golf", "Competition", "Sports", "Outdoors"],
    organizer: "Michael Thompson",
    status: "upcoming",
    amenities: ["Golf Cart", "Refreshments", "Scorecard", "Prize Ceremony"],
    dressCode: "Golf Attire",
    rsvpDeadline: "2024-02-15",
    registrationStatus: "registered",
    invitationStatus: "invited",
    aiRecommendationScore: 88,
    matchingInterests: ["Golf", "Competition", "Sports"],
    similarMembers: ["David Kumar", "James Anderson"],
    weatherSuitability: "good",
    popularityTrend: "stable",
    lastYearAttendance: 58,
    memberFeedback: { rating: 4.6, reviews: 18 },
    exclusivityLevel: "members_only",
    contactInfo: {
      name: "Golf Pro Shop",
      email: "golf@riverside.club", 
      phone: "+1 (555) 123-4568"
    }
  },
  {
    id: "evt-003",
    title: "Sunset Yoga & Meditation",
    description: "Find your inner peace with our weekly sunset yoga session on the terrace. Suitable for all levels. Mats and props provided.",
    category: "Wellness",
    date: "2024-02-16",
    time: "17:30",
    endTime: "19:00", 
    venue: "Terrace Garden",
    capacity: 25,
    registrations: 18,
    waitlist: 3,
    price: 25,
    memberPrice: 15,
    isPrivate: false,
    requiresApproval: false,
    tags: ["Yoga", "Meditation", "Wellness", "Sunset"],
    organizer: "Emma Rodriguez",
    status: "upcoming",
    amenities: ["Yoga Mats", "Props", "Herbal Tea", "Sunset Views"],
    dressCode: "Comfortable Athletic Wear",
    rsvpDeadline: "2024-02-15",
    registrationStatus: "not_registered",
    invitationStatus: "not_invited",
    aiRecommendationScore: 92,
    matchingInterests: ["Yoga", "Wellness", "Meditation"],
    similarMembers: ["Lisa Chen", "Amanda Johnson"],
    weatherSuitability: "excellent",
    popularityTrend: "rising",
    memberFeedback: { rating: 4.9, reviews: 12 },
    exclusivityLevel: "members_only",
    contactInfo: {
      name: "Wellness Center",
      email: "wellness@riverside.club",
      phone: "+1 (555) 123-4569"
    }
  },
  {
    id: "evt-004",
    title: "Platinum Elite Private Dinner", 
    description: "An exclusive dining experience for our Platinum Elite members. Seven-course tasting menu prepared by our executive chef with wine pairings.",
    category: "Dining",
    date: "2024-02-20",
    time: "19:00",
    endTime: "22:30",
    venue: "Private Dining Room",
    capacity: 16,
    registrations: 14,
    waitlist: 5,
    price: 0,
    memberPrice: 0,
    isPrivate: true,
    requiresApproval: true,
    tags: ["Fine Dining", "Exclusive", "Wine Pairing", "Gourmet"],
    organizer: "Chef Antoine Dubois",
    status: "upcoming",
    amenities: ["Wine Pairings", "Personal Service", "Custom Menu", "Photography"],
    dressCode: "Formal",
    rsvpDeadline: "2024-02-17",
    registrationStatus: "waitlisted",
    invitationStatus: "special_invite",
    aiRecommendationScore: 98,
    matchingInterests: ["Fine Dining", "Wine Tasting", "Exclusive Events"],
    similarMembers: ["Alexander Sterling", "Victoria Pemberton"],
    weatherSuitability: "excellent",
    popularityTrend: "stable",
    memberFeedback: { rating: 5.0, reviews: 8 },
    exclusivityLevel: "tier_exclusive",
    contactInfo: {
      name: "Culinary Team",
      email: "dining@riverside.club",
      phone: "+1 (555) 123-4570"
    }
  },
  {
    id: "evt-005",
    title: "Junior Tennis Clinic",
    description: "Professional tennis instruction for young members aged 8-16. Equipment provided. Parent participation welcome.",
    category: "Youth",
    date: "2024-02-17",
    time: "10:00", 
    endTime: "12:00",
    venue: "Tennis Courts 1-3",
    capacity: 20,
    registrations: 16,
    waitlist: 2,
    price: 40,
    memberPrice: 25,
    isPrivate: false,
    requiresApproval: false,
    tags: ["Tennis", "Youth", "Sports", "Instruction"],
    organizer: "Tennis Pro Maria Santos",
    status: "upcoming",
    amenities: ["Equipment Provided", "Refreshments", "Progress Tracking"],
    dressCode: "Tennis Attire",
    rsvpDeadline: "2024-02-16",
    registrationStatus: "not_registered",
    invitationStatus: "not_invited",
    aiRecommendationScore: 75,
    matchingInterests: ["Tennis", "Family Activities"],
    similarMembers: ["Parent Members"],
    weatherSuitability: "good",
    popularityTrend: "stable",
    memberFeedback: { rating: 4.7, reviews: 9 },
    exclusivityLevel: "members_only",
    contactInfo: {
      name: "Tennis Pro Shop",
      email: "tennis@riverside.club",
      phone: "+1 (555) 123-4571"
    }
  }
];

const mockAIInsights: AIInsight[] = [
  {
    id: "ai-001",
    type: "recommendation",
    title: "Perfect Match: Wine Gala",
    description: "Based on your interests in wine tasting and fine dining, you have a 95% compatibility with the Wine & Cheese Gala. Similar members with your profile rated this event 4.8/5.",
    eventIds: ["evt-001"],
    priority: "high",
    actionable: true,
    icon: Sparkles
  },
  {
    id: "ai-002", 
    type: "trending",
    title: "Yoga Sessions Gaining Popularity",
    description: "Sunset Yoga has seen 40% increase in attendance. Members with wellness interests are highly engaged. Early registration recommended.",
    eventIds: ["evt-003"],
    priority: "medium",
    actionable: true,
    icon: TrendingUp
  },
  {
    id: "ai-003",
    type: "opportunity",
    title: "Platinum Elite Waitlist Opportunity",
    description: "You're #2 on the waitlist for the exclusive Platinum dinner. Historical data shows 80% chance of availability 24-48 hours before the event.",
    eventIds: ["evt-004"],
    priority: "high", 
    actionable: false,
    icon: Crown
  },
  {
    id: "ai-004",
    type: "reminder",
    title: "Golf Tournament Registration Closes Soon",
    description: "Only 3 days left to register for the Championship Golf Tournament. Your handicap group still has 6 spots available.",
    eventIds: ["evt-002"],
    priority: "medium",
    actionable: true,
    icon: AlertCircle
  }
];

export default function MemberEvents() {
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [events, setEvents] = useState<ClubEvent[]>(mockEvents);
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTab, setSelectedTab] = useState("discover");
  const [notificationSettings, setNotificationSettings] = useState({
    newEvents: true,
    reminders: true,
    recommendations: true,
    waitlistUpdates: true
  });

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  const handleEventAction = (eventId: string, action: "register" | "unregister" | "waitlist") => {
    setEvents(prev => prev.map(event => {
      if (event.id === eventId) {
        switch (action) {
          case "register":
            return {
              ...event,
              registrationStatus: "registered" as const,
              registrations: event.registrations + 1
            };
          case "unregister":
            return {
              ...event,
              registrationStatus: "not_registered" as const,
              registrations: Math.max(0, event.registrations - 1)
            };
          case "waitlist":
            return {
              ...event,
              registrationStatus: "waitlisted" as const,
              waitlist: event.waitlist + 1
            };
        }
      }
      return event;
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "registered": return "bg-green-100 text-green-800 border-green-200";
      case "waitlisted": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "not_registered": return "bg-slate-100 text-slate-800 border-slate-200";
      case "declined": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "registered": return CheckCircle;
      case "waitlisted": return Clock;
      case "declined": return XCircle;
      default: return Users;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "social": return Wine;
      case "sports": return Trophy;
      case "wellness": return Heart;
      case "dining": return Utensils;
      case "youth": return Users;
      case "business": return Building2;
      case "entertainment": return Music;
      default: return Calendar;
    }
  };

  const getRecommendationColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-50 border-green-200";
    if (score >= 80) return "text-blue-600 bg-blue-50 border-blue-200";
    if (score >= 70) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-slate-600 bg-slate-50 border-slate-200";
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || event.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const myEvents = events.filter(event => event.registrationStatus === "registered" || event.registrationStatus === "waitlisted");
  const invitedEvents = events.filter(event => event.invitationStatus === "invited" || event.invitationStatus === "special_invite");
  const recommendedEvents = events.filter(event => event.aiRecommendationScore >= 85).sort((a, b) => b.aiRecommendationScore - a.aiRecommendationScore);

  const categories = ["all", "social", "sports", "wellness", "dining", "youth", "business", "entertainment"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
                    Club Events
                  </h1>
                  <p className="text-xl text-blue-100">
                    Discover, connect, and create memorable experiences
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Star className="w-4 h-4 mr-2" />
                  {myEvents.length} Registered
                </Badge>
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Bell className="w-4 h-4 mr-2" />
                  {invitedEvents.length} Invitations
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Banner */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockAIInsights.slice(0, 2).map((insight) => {
              const IconComponent = insight.icon;
              return (
                <div key={insight.id} className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{insight.title}</h4>
                    <p className="text-sm text-slate-600">{insight.description}</p>
                  </div>
                  {insight.actionable && (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      View Event
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="discover">Discover Events</TabsTrigger>
            <TabsTrigger value="my-events">My Events</TabsTrigger>
            <TabsTrigger value="invitations">Invitations</TabsTrigger>
            <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
          </TabsList>

          {/* Discover Events Tab */}
          <TabsContent value="discover" className="space-y-8">
            {/* Search and Filter */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search events by name, description, or interests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="capitalize"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredEvents.map((event) => {
                const CategoryIcon = getCategoryIcon(event.category);
                const StatusIcon = getStatusIcon(event.registrationStatus);
                
                return (
                  <Card key={event.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="relative">
                      {event.aiRecommendationScore >= 90 && (
                        <Badge className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white z-10">
                          <Sparkles className="w-3 h-3 mr-1" />
                          AI Pick
                        </Badge>
                      )}
                      {event.invitationStatus === "special_invite" && (
                        <Badge className="absolute top-3 right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white z-10">
                          <Crown className="w-3 h-3 mr-1" />
                          Exclusive
                        </Badge>
                      )}
                      <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <CategoryIcon className="w-16 h-16 text-white" />
                      </div>
                    </div>
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg mb-1">{event.title}</CardTitle>
                          <div className="flex items-center gap-4 text-sm text-slate-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(event.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {event.time}
                            </span>
                          </div>
                        </div>
                        <Badge className={getStatusColor(event.registrationStatus)}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {event.registrationStatus.replace("_", " ")}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-sm text-slate-600 line-clamp-2">{event.description}</p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1 text-slate-600">
                          <MapPin className="w-4 h-4" />
                          {event.venue}
                        </span>
                        <span className="flex items-center gap-1 text-slate-600">
                          <Users className="w-4 h-4" />
                          {event.registrations}/{event.capacity}
                        </span>
                      </div>

                      {event.memberFeedback.reviews > 0 && (
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < event.memberFeedback.rating ? 'text-yellow-400 fill-current' : 'text-slate-300'}`} />
                            ))}
                          </div>
                          <span className="text-sm text-slate-600">({event.memberFeedback.reviews} reviews)</span>
                        </div>
                      )}

                      {event.matchingInterests.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-slate-700">Matches your interests:</p>
                          <div className="flex flex-wrap gap-1">
                            {event.matchingInterests.slice(0, 3).map(interest => (
                              <Badge key={interest} variant="outline" className="text-xs">
                                {interest}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2 pt-4 border-t">
                        {event.registrationStatus === "not_registered" && (
                          <>
                            {event.registrations < event.capacity ? (
                              <Button 
                                onClick={() => handleEventAction(event.id, "register")}
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                              >
                                <UserPlus className="w-4 h-4 mr-2" />
                                Register
                              </Button>
                            ) : (
                              <Button 
                                onClick={() => handleEventAction(event.id, "waitlist")}
                                variant="outline" 
                                className="flex-1"
                              >
                                <Clock className="w-4 h-4 mr-2" />
                                Join Waitlist
                              </Button>
                            )}
                          </>
                        )}
                        
                        {event.registrationStatus === "registered" && (
                          <Button 
                            onClick={() => handleEventAction(event.id, "unregister")}
                            variant="outline" 
                            className="flex-1 text-red-600 hover:text-red-700"
                          >
                            <UserMinus className="w-4 h-4 mr-2" />
                            Unregister
                          </Button>
                        )}

                        <Button 
                          onClick={() => setSelectedEvent(event)}
                          variant="outline"
                          className="flex-1"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* My Events Tab */}
          <TabsContent value="my-events" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {myEvents.map((event) => {
                const CategoryIcon = getCategoryIcon(event.category);
                const StatusIcon = getStatusIcon(event.registrationStatus);
                
                return (
                  <Card key={event.id} className="border-0 shadow-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <CategoryIcon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <CardTitle>{event.title}</CardTitle>
                            <p className="text-sm text-slate-600">{new Date(event.date).toLocaleDateString()} at {event.time}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(event.registrationStatus)}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {event.registrationStatus.replace("_", " ")}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 mb-4">{event.description}</p>
                      <div className="flex justify-between">
                        <Button onClick={() => setSelectedEvent(event)} variant="outline">
                          View Details
                        </Button>
                        {event.registrationStatus === "registered" && (
                          <Button 
                            onClick={() => handleEventAction(event.id, "unregister")}
                            variant="outline"
                            className="text-red-600"
                          >
                            Cancel Registration
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Invitations Tab */}
          <TabsContent value="invitations" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {invitedEvents.map((event) => {
                const CategoryIcon = getCategoryIcon(event.category);
                
                return (
                  <Card key={event.id} className={`border-0 shadow-lg ${event.invitationStatus === "special_invite" ? "ring-2 ring-purple-200 bg-gradient-to-br from-purple-50 to-pink-50" : ""}`}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <CategoryIcon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {event.title}
                              {event.invitationStatus === "special_invite" && (
                                <Crown className="w-5 h-5 text-purple-600" />
                              )}
                            </CardTitle>
                            <p className="text-sm text-slate-600">Invited by {event.organizer}</p>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600 mb-4">{event.description}</p>
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => handleEventAction(event.id, "register")}
                          className="flex-1 bg-green-600 hover:bg-green-700"
                        >
                          Accept Invitation
                        </Button>
                        <Button variant="outline" className="flex-1">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* AI Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-8">
            <div className="grid grid-cols-1 gap-6">
              {recommendedEvents.map((event) => {
                const CategoryIcon = getCategoryIcon(event.category);
                
                return (
                  <Card key={event.id} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-6">
                        <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                          <CategoryIcon className="w-12 h-12 text-white" />
                        </div>
                        
                        <div className="flex-1 space-y-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-xl font-semibold text-slate-900">{event.title}</h3>
                              <p className="text-slate-600">{event.description}</p>
                            </div>
                            <Badge className={getRecommendationColor(event.aiRecommendationScore)}>
                              <Brain className="w-3 h-3 mr-1" />
                              {event.aiRecommendationScore}% Match
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-slate-400" />
                              <span>{new Date(event.date).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-slate-400" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              <span>{event.venue}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-slate-400" />
                              <span>{event.registrations}/{event.capacity} registered</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-sm font-medium text-slate-700">Why this matches you:</p>
                            <div className="flex flex-wrap gap-2">
                              {event.matchingInterests.map(interest => (
                                <Badge key={interest} className="bg-green-100 text-green-800">
                                  <Heart className="w-3 h-3 mr-1" />
                                  {interest}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <Button 
                              onClick={() => handleEventAction(event.id, "register")}
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              <UserPlus className="w-4 h-4 mr-2" />
                              Register Now
                            </Button>
                            <Button variant="outline" onClick={() => setSelectedEvent(event)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Event Details Dialog */}
      {selectedEvent && (
        <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl">{selectedEvent.title}</DialogTitle>
              <DialogDescription className="text-base">
                {selectedEvent.description}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Event Details</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-slate-400" />
                      <span>{new Date(selectedEvent.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-slate-400" />
                      <span>{selectedEvent.time} - {selectedEvent.endTime}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-slate-400" />
                      <span>{selectedEvent.venue}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-slate-400" />
                      <span>{selectedEvent.registrations}/{selectedEvent.capacity} registered</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Additional Information</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium">Dress Code:</span>
                      <span className="ml-2">{selectedEvent.dressCode}</span>
                    </div>
                    <div>
                      <span className="font-medium">Price:</span>
                      <span className="ml-2">
                        {selectedEvent.price === 0 ? "Complimentary" : `$${selectedEvent.memberPrice} (Member Price)`}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium">RSVP Deadline:</span>
                      <span className="ml-2">{new Date(selectedEvent.rsvpDeadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {selectedEvent.amenities.length > 0 && (
                <div>
                  <h4 className="font-semibold text-lg mb-3">Included Amenities</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {selectedEvent.amenities.map(amenity => (
                      <Badge key={amenity} variant="outline" className="justify-center">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t">
                {selectedEvent.registrationStatus === "not_registered" && (
                  <Button 
                    onClick={() => handleEventAction(selectedEvent.id, "register")}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Register for Event
                  </Button>
                )}
                
                {selectedEvent.registrationStatus === "registered" && (
                  <Button 
                    onClick={() => handleEventAction(selectedEvent.id, "unregister")}
                    variant="outline"
                    className="text-red-600"
                  >
                    <UserMinus className="w-4 h-4 mr-2" />
                    Cancel Registration
                  </Button>
                )}

                <Button variant="outline">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Event
                </Button>
                
                <Button variant="outline">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact Organizer
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
