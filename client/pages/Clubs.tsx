import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import {
  Building2,
  MapPin,
  Star,
  Users,
  DollarSign,
  Calendar,
  Trophy,
  Wine,
  Utensils,
  Waves,
  Car,
  Brain,
  Target,
  Heart,
  Search,
  Filter,
  SlidersHorizontal,
  ArrowRight,
  CheckCircle,
  Clock,
  Award,
  Sparkles,
  Crown,
  Shield,
  Activity,
  Eye,
  MessageSquare,
  Phone,
  Mail,
  Globe,
  Navigation,
  Zap,
  TrendingUp,
  BarChart3,
  Users2,
  Coffee,
  Camera,
  Music,
  Paintbrush,
  Dumbbell,
  Plane,
  Sailboat,
  TreePine,
  Flower2,
  ChefHat,
  GlassWater
} from "lucide-react";
import { type UserPersona } from "@/data/personas";

interface Club {
  id: string;
  name: string;
  location: string;
  city: string;
  state: string;
  distance: number;
  rating: number;
  memberCount: number;
  founded: number;
  description: string;
  images: string[];
  facilities: string[];
  membershipTiers: {
    name: string;
    price: string;
    initiation: string;
    features: string[];
  }[];
  events: {
    name: string;
    date: string;
    type: string;
  }[];
  aiMatchScore: number;
  aiInsights: {
    matchReasons: string[];
    recommendations: string[];
    memberProfile: string;
    bestFeatures: string[];
  };
  amenities: {
    golf: boolean;
    tennis: boolean;
    swimming: boolean;
    dining: boolean;
    spa: boolean;
    fitness: boolean;
    business: boolean;
    events: boolean;
    valet: boolean;
    concierge: boolean;
  };
  demographics: {
    averageAge: number;
    professions: string[];
    interests: string[];
  };
  socialScore: number;
  exclusivityScore: number;
  valueScore: number;
}

const mockClubs: Club[] = [
  {
    id: "riverside-cc",
    name: "Riverside Country Club",
    location: "1000 Riverside Drive, Beverly Hills, CA",
    city: "Beverly Hills",
    state: "CA",
    distance: 2.3,
    rating: 4.9,
    memberCount: 450,
    founded: 1926,
    description: "An exclusive private club offering world-class golf, tennis, and dining in the heart of Beverly Hills. Known for its prestigious membership and exceptional service.",
    images: [
      "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800",
      "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800"
    ],
    facilities: ["18-hole Championship Golf Course", "Olympic-size Pool", "Tennis Courts", "Fine Dining", "Spa & Wellness", "Business Center"],
    membershipTiers: [
      {
        name: "Platinum Elite",
        price: "$2,500/month",
        initiation: "$75,000",
        features: ["Unlimited Golf", "Private Dining Access", "Guest Privileges", "Concierge Service"]
      },
      {
        name: "Gold Preferred",
        price: "$1,800/month",
        initiation: "$45,000",
        features: ["Weekend Golf", "Dining Access", "Pool & Tennis", "Limited Guests"]
      }
    ],
    events: [
      { name: "Annual Golf Tournament", date: "2024-03-15", type: "Sports" },
      { name: "Wine Tasting Evening", date: "2024-02-20", type: "Social" },
      { name: "Business Networking Mixer", date: "2024-02-25", type: "Business" }
    ],
    aiMatchScore: 95,
    aiInsights: {
      matchReasons: [
        "Perfect match for golf enthusiasts with championship course",
        "Ideal location within 3 miles of your preferences",
        "Strong business networking opportunities align with your interests",
        "Premium dining options match your culinary preferences"
      ],
      recommendations: [
        "Schedule a tour during the weekday for a quieter experience",
        "Attend the upcoming wine tasting to meet potential member sponsors",
        "Consider Platinum Elite for maximum golf access and networking benefits"
      ],
      memberProfile: "Successful professionals aged 35-65, entrepreneurs, executives, and established business leaders",
      bestFeatures: ["Championship Golf Course", "Business Networking", "Michelin-starred Dining", "Exclusive Events"]
    },
    amenities: {
      golf: true,
      tennis: true,
      swimming: true,
      dining: true,
      spa: true,
      fitness: true,
      business: true,
      events: true,
      valet: true,
      concierge: true
    },
    demographics: {
      averageAge: 52,
      professions: ["Business Executive", "Entrepreneur", "Investment Banker", "Real Estate Developer"],
      interests: ["Golf", "Business Networking", "Fine Dining", "Wine Collection"]
    },
    socialScore: 92,
    exclusivityScore: 96,
    valueScore: 88
  },
  {
    id: "ocean-vista-cc",
    name: "Ocean Vista Country Club",
    location: "500 Coastal Highway, Malibu, CA",
    city: "Malibu",
    state: "CA",
    distance: 15.7,
    rating: 4.8,
    memberCount: 320,
    founded: 1954,
    description: "Spectacular oceanfront club featuring world-class golf with Pacific Ocean views, luxury spa, and California's finest coastal dining experience.",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800"
    ],
    facilities: ["Ocean View Golf Course", "Infinity Pool", "World-class Spa", "Beachfront Dining", "Marina Access", "Helicopter Pad"],
    membershipTiers: [
      {
        name: "Ocean Elite",
        price: "$3,200/month",
        initiation: "$125,000",
        features: ["Unlimited Access", "Marina Privileges", "Beach Cabana", "Helicopter Service"]
      },
      {
        name: "Coastal Member",
        price: "$2,100/month",
        initiation: "$65,000",
        features: ["Golf & Dining", "Pool Access", "Spa Privileges", "Weekend Priority"]
      }
    ],
    events: [
      { name: "Sunset Golf Classic", date: "2024-03-10", type: "Sports" },
      { name: "Coastal Cuisine Festival", date: "2024-02-28", type: "Culinary" },
      { name: "Ocean Conservation Gala", date: "2024-04-05", type: "Charity" }
    ],
    aiMatchScore: 87,
    aiInsights: {
      matchReasons: [
        "Stunning ocean views and coastal setting match your lifestyle preferences",
        "Excellent spa and wellness facilities for relaxation",
        "High-end dining with renowned coastal cuisine",
        "Exclusive marina access for yachting enthusiasts"
      ],
      recommendations: [
        "Visit during sunset for the most impressive views",
        "Ocean Elite membership recommended for full marina privileges",
        "Connect with members during the upcoming Coastal Cuisine Festival"
      ],
      memberProfile: "Affluent coastal lifestyle enthusiasts, entertainment industry professionals, tech entrepreneurs",
      bestFeatures: ["Ocean Views", "Marina Access", "Luxury Spa", "Coastal Dining"]
    },
    amenities: {
      golf: true,
      tennis: true,
      swimming: true,
      dining: true,
      spa: true,
      fitness: true,
      business: false,
      events: true,
      valet: true,
      concierge: true
    },
    demographics: {
      averageAge: 48,
      professions: ["Tech Executive", "Entertainment Industry", "Real Estate Investor", "Venture Capitalist"],
      interests: ["Golf", "Yachting", "Wellness", "Fine Dining", "Ocean Sports"]
    },
    socialScore: 89,
    exclusivityScore: 94,
    valueScore: 82
  },
  {
    id: "metropolitan-club",
    name: "Metropolitan Business Club",
    location: "100 Financial District, Downtown LA, CA",
    city: "Los Angeles",
    state: "CA",
    distance: 8.2,
    rating: 4.7,
    memberCount: 650,
    founded: 1883,
    description: "The premier business club in downtown Los Angeles, featuring elegant dining, state-of-the-art meeting facilities, and unparalleled networking opportunities.",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
    ],
    facilities: ["Executive Dining Rooms", "Business Centers", "Library & Study", "Rooftop Terrace", "Wine Cellar", "Cigar Lounge"],
    membershipTiers: [
      {
        name: "Executive",
        price: "$1,200/month",
        initiation: "$25,000",
        features: ["Dining Access", "Meeting Rooms", "Reciprocal Clubs", "Guest Privileges"]
      },
      {
        name: "Corporate",
        price: "$2,800/month",
        initiation: "$15,000",
        features: ["Company Access", "Multiple Users", "Event Hosting", "Premium Services"]
      }
    ],
    events: [
      { name: "CEO Roundtable", date: "2024-02-22", type: "Business" },
      { name: "Investment Forum", date: "2024-03-05", type: "Finance" },
      { name: "Annual Awards Dinner", date: "2024-04-15", type: "Social" }
    ],
    aiMatchScore: 78,
    aiInsights: {
      matchReasons: [
        "Excellent for business networking and professional development",
        "Prime downtown location convenient for business meetings",
        "Rich history and traditional club atmosphere",
        "Strong focus on executive dining and business services"
      ],
      recommendations: [
        "Executive membership ideal for individual professionals",
        "Attend CEO Roundtable to connect with industry leaders",
        "Utilize reciprocal club privileges for travel"
      ],
      memberProfile: "C-level executives, investment professionals, lawyers, consultants, and business leaders",
      bestFeatures: ["Business Networking", "Executive Dining", "Meeting Facilities", "Downtown Location"]
    },
    amenities: {
      golf: false,
      tennis: false,
      swimming: false,
      dining: true,
      spa: false,
      fitness: true,
      business: true,
      events: true,
      valet: true,
      concierge: true
    },
    demographics: {
      averageAge: 55,
      professions: ["CEO", "Investment Banker", "Attorney", "Management Consultant"],
      interests: ["Business Strategy", "Finance", "Networking", "Fine Dining", "Politics"]
    },
    socialScore: 85,
    exclusivityScore: 88,
    valueScore: 92
  }
];

const facilities = [
  { id: "golf", label: "Golf Course", icon: Trophy },
  { id: "tennis", label: "Tennis Courts", icon: Activity },
  { id: "swimming", label: "Swimming Pool", icon: Waves },
  { id: "dining", label: "Fine Dining", icon: Utensils },
  { id: "spa", label: "Spa & Wellness", icon: Flower2 },
  { id: "fitness", label: "Fitness Center", icon: Dumbbell },
  { id: "business", label: "Business Center", icon: Building2 },
  { id: "events", label: "Event Spaces", icon: Calendar },
  { id: "valet", label: "Valet Service", icon: Car },
  { id: "concierge", label: "Concierge", icon: Crown }
];

const interests = [
  "Golf", "Tennis", "Swimming", "Fine Dining", "Business Networking", 
  "Wine Collection", "Art", "Music", "Fitness", "Spa & Wellness",
  "Yachting", "Travel", "Philanthropy", "Culture", "Technology"
];

export default function Clubs() {
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [clubs, setClubs] = useState<Club[]>(mockClubs);
  const [filteredClubs, setFilteredClubs] = useState<Club[]>(mockClubs);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [maxDistance, setMaxDistance] = useState([50]);
  const [priceRange, setPriceRange] = useState([5000]);
  const [sortBy, setSortBy] = useState("ai-match");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    let filtered = clubs.filter(club => {
      // Search filter
      if (searchTerm && !club.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !club.location.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Distance filter
      if (club.distance > maxDistance[0]) {
        return false;
      }

      // Facilities filter
      if (selectedFacilities.length > 0) {
        const hasRequiredFacilities = selectedFacilities.every(facility => 
          club.amenities[facility as keyof typeof club.amenities]
        );
        if (!hasRequiredFacilities) {
          return false;
        }
      }

      // Interest matching (simplified)
      if (selectedInterests.length > 0) {
        const hasMatchingInterests = selectedInterests.some(interest =>
          club.demographics.interests.includes(interest) ||
          club.facilities.some(facility => facility.toLowerCase().includes(interest.toLowerCase()))
        );
        if (!hasMatchingInterests) {
          return false;
        }
      }

      return true;
    });

    // Sort filtered results
    switch (sortBy) {
      case "ai-match":
        filtered.sort((a, b) => b.aiMatchScore - a.aiMatchScore);
        break;
      case "distance":
        filtered.sort((a, b) => a.distance - b.distance);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "price-low":
        filtered.sort((a, b) => {
          const aPrice = parseInt(a.membershipTiers[0].price.replace(/[^0-9]/g, ''));
          const bPrice = parseInt(b.membershipTiers[0].price.replace(/[^0-9]/g, ''));
          return aPrice - bPrice;
        });
        break;
      case "exclusivity":
        filtered.sort((a, b) => b.exclusivityScore - a.exclusivityScore);
        break;
    }

    setFilteredClubs(filtered);
  }, [searchTerm, selectedFacilities, selectedInterests, maxDistance, priceRange, sortBy, clubs]);

  const handleRequestInvitation = (clubId: string) => {
    // Handle invitation request
    console.log("Requesting invitation for club:", clubId);
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-50";
    if (score >= 80) return "text-blue-600 bg-blue-50";
    if (score >= 70) return "text-yellow-600 bg-yellow-50";
    return "text-slate-600 bg-slate-50";
  };

  const ClubCard = ({ club }: { club: Club }) => (
    <Card className="group hover:shadow-2xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
      <div className="relative">
        <img
          src={club.images[0]}
          alt={club.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <Badge className={`${getMatchScoreColor(club.aiMatchScore)} border-0 font-semibold`}>
            <Brain className="w-3 h-3 mr-1" />
            {club.aiMatchScore}% Match
          </Badge>
          <Badge className="bg-white/90 text-slate-700 border-0">
            <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
            {club.rating}
          </Badge>
        </div>
        <div className="absolute top-4 left-4">
          <Badge className="bg-blue-600 text-white border-0">
            <MapPin className="w-3 h-3 mr-1" />
            {club.distance} mi
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              {club.name}
            </h3>
            <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
              <MapPin className="w-3 h-3" />
              {club.city}, {club.state}
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-slate-900">
              {club.membershipTiers[0].price}
            </div>
            <div className="text-xs text-slate-500">from</div>
          </div>
        </div>

        <p className="text-sm text-slate-600 mb-4 line-clamp-2">
          {club.description}
        </p>

        {/* AI Insights Preview */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-slate-900">AI Insights</span>
          </div>
          <div className="text-xs text-slate-700">
            <strong>Best Match:</strong> {club.aiInsights.matchReasons[0]}
          </div>
        </div>

        {/* Key Amenities */}
        <div className="flex flex-wrap gap-1 mb-4">
          {Object.entries(club.amenities)
            .filter(([key, value]) => value)
            .slice(0, 4)
            .map(([key]) => {
              const facility = facilities.find(f => f.id === key);
              const Icon = facility?.icon || Activity;
              return (
                <Badge key={key} variant="outline" className="text-xs">
                  <Icon className="w-3 h-3 mr-1" />
                  {facility?.label}
                </Badge>
              );
            })}
        </div>

        {/* Club Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4 text-center">
          <div>
            <div className="text-sm font-semibold text-slate-900">{club.memberCount}</div>
            <div className="text-xs text-slate-500">Members</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">{club.founded}</div>
            <div className="text-xs text-slate-500">Founded</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">{club.exclusivityScore}%</div>
            <div className="text-xs text-slate-500">Exclusive</div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => handleRequestInvitation(club.id)}
          >
            <Target className="w-4 h-4 mr-2" />
            Request Invitation
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Discover Elite Clubs</h1>
                  <p className="text-blue-100 mt-1">AI-powered club recommendations tailored to your lifestyle and preferences</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Brain className="w-4 h-4 mr-2" />
                  AI-Powered
                </Badge>
                <Badge className="bg-emerald-500/20 text-emerald-100 px-4 py-2 border border-emerald-400/30">
                  <Sparkles className="w-4 h-4 mr-2" />
                  {filteredClubs.length} Clubs
                </Badge>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">{filteredClubs.length}</div>
                <div className="text-sm text-blue-100">Available Clubs</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">
                  {Math.round(filteredClubs.reduce((acc, club) => acc + club.aiMatchScore, 0) / filteredClubs.length)}%
                </div>
                <div className="text-sm text-blue-100">Avg AI Match</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">
                  {Math.min(...filteredClubs.map(club => club.distance)).toFixed(1)} mi
                </div>
                <div className="text-sm text-blue-100">Closest Club</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">
                  ${Math.min(...filteredClubs.map(club => parseInt(club.membershipTiers[0].price.replace(/[^0-9]/g, ''))))}
                </div>
                <div className="text-sm text-blue-100">Starting From</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="px-8 py-6 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search clubs by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 border-2 focus:border-blue-500"
              />
            </div>
            <Button 
              variant="outline" 
              onClick={() => setShowFilters(!showFilters)}
              className={`h-12 ${showFilters ? 'bg-blue-50 border-blue-300' : ''}`}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 h-12">
                <SelectValue placeholder="Sort by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ai-match">AI Match Score</SelectItem>
                <SelectItem value="distance">Distance</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="price-low">Price (Low to High)</SelectItem>
                <SelectItem value="exclusivity">Exclusivity</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <Card className="border-2 border-blue-200 bg-blue-50/50">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Distance Filter */}
                  <div>
                    <Label className="text-sm font-semibold text-slate-900 mb-3 block">
                      Distance (up to {maxDistance[0]} miles)
                    </Label>
                    <Slider
                      value={maxDistance}
                      onValueChange={setMaxDistance}
                      max={100}
                      min={1}
                      step={1}
                      className="mt-2"
                    />
                  </div>

                  {/* Facilities Filter */}
                  <div>
                    <Label className="text-sm font-semibold text-slate-900 mb-3 block">
                      Facilities
                    </Label>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {facilities.slice(0, 6).map(facility => (
                        <div key={facility.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={facility.id}
                            checked={selectedFacilities.includes(facility.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedFacilities([...selectedFacilities, facility.id]);
                              } else {
                                setSelectedFacilities(selectedFacilities.filter(f => f !== facility.id));
                              }
                            }}
                          />
                          <Label htmlFor={facility.id} className="text-sm text-slate-700">
                            {facility.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interests Filter */}
                  <div>
                    <Label className="text-sm font-semibold text-slate-900 mb-3 block">
                      Interests
                    </Label>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {interests.slice(0, 6).map(interest => (
                        <div key={interest} className="flex items-center space-x-2">
                          <Checkbox
                            id={interest}
                            checked={selectedInterests.includes(interest)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedInterests([...selectedInterests, interest]);
                              } else {
                                setSelectedInterests(selectedInterests.filter(i => i !== interest));
                              }
                            }}
                          />
                          <Label htmlFor={interest} className="text-sm text-slate-700">
                            {interest}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <Label className="text-sm font-semibold text-slate-900 mb-3 block">
                      Quick Actions
                    </Label>
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => {
                          setSelectedFacilities([]);
                          setSelectedInterests([]);
                          setMaxDistance([50]);
                          setSearchTerm("");
                        }}
                      >
                        Clear All Filters
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => {
                          setSelectedFacilities(['golf', 'dining', 'business']);
                          setSelectedInterests(['Golf', 'Business Networking']);
                        }}
                      >
                        <Brain className="w-3 h-3 mr-2" />
                        AI Recommended
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {filteredClubs.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredClubs.map(club => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          ) : (
            <Card className="border-0 shadow-xl">
              <CardContent className="p-12 text-center">
                <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No clubs found</h3>
                <p className="text-slate-600 mb-6">
                  Try adjusting your filters or search criteria to find clubs that match your preferences.
                </p>
                <Button 
                  onClick={() => {
                    setSelectedFacilities([]);
                    setSelectedInterests([]);
                    setMaxDistance([50]);
                    setSearchTerm("");
                  }}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* AI Recommendations */}
      {currentUser && (
        <div className="px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                      <Brain className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-slate-900 mb-2">AI Club Recommendations</h3>
                      <p className="text-slate-600 text-lg">
                        Get personalized club suggestions based on your profile, interests, and preferences.
                      </p>
                    </div>
                  </div>
                  <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 text-lg">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Get AI Recommendations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
