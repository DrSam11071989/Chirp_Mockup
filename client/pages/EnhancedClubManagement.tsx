import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Building,
  Plus,
  Search,
  Edit3,
  Trash2,
  MapPin,
  Phone,
  Mail,
  Users,
  Calendar,
  DollarSign,
  Activity,
  Eye,
  Settings,
  Crown,
  Star,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  X,
  Globe,
  Camera,
  Upload,
  Save,
  Power,
  PowerOff,
  MoreHorizontal,
  Filter,
  Download,
  RefreshCw,
  Award,
  Trophy,
  Heart,
  Coffee,
  Wine,
  Utensils,
  Car,
  Plane,
  Waves,
  Mountain,
  TreePine,
  Dumbbell,
  Gamepad2,
  Music,
  Palette,
  BookOpen,
  GraduationCap,
  Briefcase,
  Shield,
  Zap,
  Wifi,
  Parking,
  Baby,
  Accessibility,
  PawPrint,
  Cigarette,
  CreditCard,
  Clock,
  CalendarDays,
  UserCheck,
  Target,
  BarChart3,
  PieChart,
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Minus,
  Info,
  ExternalLink,
  Copy,
  Share2,
  MessageSquare,
  Bell,
  Lock,
  Unlock,
  AlertTriangle,
  Sparkles,
  Diamond,
  Gem
} from "lucide-react";

interface Club {
  id: string;
  basicInfo: {
    name: string;
    tagline: string;
    description: string;
    address: {
      street: string;
      city: string;
      state: string;
      country: string;
      zipCode: string;
      coordinates: { lat: number; lng: number };
    };
    contact: {
      phone: string;
      email: string;
      website: string;
      socialMedia: {
        facebook?: string;
        instagram?: string;
        twitter?: string;
        linkedin?: string;
      };
    };
    images: {
      logo: string;
      hero: string;
      gallery: string[];
      virtual_tour?: string;
    };
  };
  operationalInfo: {
    established: number;
    clubType: string;
    tier: "Premium" | "Luxury" | "Ultra-Luxury" | "Exclusive" | "Standard";
    capacity: {
      total: number;
      current: number;
      waitlist: number;
    };
    membership: {
      types: string[];
      fees: {
        initiation: number;
        monthly: number;
        annual: number;
      };
      benefits: string[];
    };
    hours: {
      monday: { open: string; close: string; closed?: boolean };
      tuesday: { open: string; close: string; closed?: boolean };
      wednesday: { open: string; close: string; closed?: boolean };
      thursday: { open: string; close: string; closed?: boolean };
      friday: { open: string; close: string; closed?: boolean };
      saturday: { open: string; close: string; closed?: boolean };
      sunday: { open: string; close: string; closed?: boolean };
    };
    staff: {
      generalManager: string;
      membershipDirector: string;
      totalEmployees: number;
      departments: string[];
    };
  };
  facilities: {
    sports: string[];
    dining: string[];
    wellness: string[];
    business: string[];
    recreation: string[];
    accommodation: string[];
    events: string[];
    amenities: string[];
  };
  businessMetrics: {
    revenue: {
      monthly: number;
      annual: number;
      growth: number;
    };
    satisfaction: {
      overall: number;
      trends: { month: string; score: number }[];
    };
    retention: {
      rate: number;
      churnReasons: string[];
    };
    events: {
      monthly: number;
      attendance: number;
    };
  };
  status: "Active" | "Inactive" | "Pending Setup" | "Under Review" | "Suspended";
  lastActivity: string;
  createdAt: string;
  updatedAt: string;
  platformSettings: {
    featuresEnabled: string[];
    integrations: string[];
    customBranding: boolean;
    aiInsights: boolean;
    advancedAnalytics: boolean;
  };
}

const facilitiesOptions = {
  sports: [
    "18-Hole Golf Course", "9-Hole Golf Course", "Driving Range", "Tennis Courts", 
    "Pickleball Courts", "Swimming Pool", "Olympic Pool", "Fitness Center", 
    "Yoga Studio", "Basketball Court", "Squash Courts", "Racquetball Courts",
    "Bowling Alley", "Billiards Room", "Table Tennis", "Volleyball Court",
    "Soccer Field", "Baseball Field", "Track & Field", "Rock Climbing Wall"
  ],
  dining: [
    "Fine Dining Restaurant", "Casual Dining", "Sports Bar", "Lounge", 
    "Coffee Shop", "Wine Cellar", "Private Dining Rooms", "Outdoor Terrace",
    "Buffet Restaurant", "Sushi Bar", "Steakhouse", "Pizzeria", "Deli",
    "Juice Bar", "Rooftop Bar", "Pool Bar", "19th Hole Restaurant"
  ],
  wellness: [
    "Full-Service Spa", "Massage Therapy", "Facial Treatments", "Sauna", 
    "Steam Room", "Hot Tub", "Cold Plunge Pool", "Meditation Room",
    "Wellness Center", "Beauty Salon", "Barber Shop", "Nail Salon",
    "Physical Therapy", "Nutritionist", "Personal Training", "Pilates Studio"
  ],
  business: [
    "Business Center", "Conference Rooms", "Meeting Rooms", "Board Room",
    "Co-working Space", "Private Offices", "Video Conferencing", "Presentation Equipment",
    "Secretarial Services", "Printing Services", "High-Speed Internet", "Phone Services"
  ],
  recreation: [
    "Library", "Reading Room", "Game Room", "Card Room", "Cinema Room",
    "Kids Club", "Playground", "Teen Center", "Art Studio", "Music Room",
    "Dance Studio", "Craft Room", "Photography Studio", "Wine Tasting Room"
  ],
  accommodation: [
    "Guest Rooms", "Suites", "Cottages", "Villas", "Penthouse",
    "Corporate Housing", "Long-term Stays", "Concierge Services",
    "Room Service", "Housekeeping", "Laundry Services", "Babysitting Services"
  ],
  events: [
    "Grand Ballroom", "Wedding Venues", "Conference Center", "Exhibition Hall",
    "Outdoor Event Space", "Garden Pavilion", "Rooftop Venue", "Private Event Rooms",
    "Catering Kitchen", "Audio/Visual Equipment", "Event Planning Services", "Decoration Services"
  ],
  amenities: [
    "Valet Parking", "Self Parking", "Electric Car Charging", "Concierge Services",
    "Coat Check", "Shoe Shine", "ATM", "Pro Shop", "Gift Shop",
    "WiFi Throughout", "Cell Phone Charging Stations", "Lost & Found",
    "First Aid Station", "Security Services", "Member Storage Lockers"
  ]
};

const demoClubs: Club[] = [
  {
    id: "1",
    basicInfo: {
      name: "Riverside Country Club",
      tagline: "Where Elegance Meets Excellence",
      description: "An exclusive private country club offering world-class amenities, championship golf, and unparalleled service in the heart of Beverly Hills.",
      address: {
        street: "123 Club Drive",
        city: "Beverly Hills",
        state: "California",
        country: "United States",
        zipCode: "90210",
        coordinates: { lat: 34.0736, lng: -118.4004 }
      },
      contact: {
        phone: "+1 (555) 123-4567",
        email: "info@riverside.club",
        website: "www.riverside.club",
        socialMedia: {
          facebook: "RiversideCountryClub",
          instagram: "@riversidecc",
          twitter: "@RiversideClub"
        }
      },
      images: {
        logo: "/api/placeholder/200/200",
        hero: "/api/placeholder/1200/600",
        gallery: ["/api/placeholder/400/300", "/api/placeholder/400/300"],
        virtual_tour: "https://tour.riverside.club"
      }
    },
    operationalInfo: {
      established: 1925,
      clubType: "Country Club",
      tier: "Ultra-Luxury",
      capacity: {
        total: 3000,
        current: 2847,
        waitlist: 245
      },
      membership: {
        types: ["Full Golf", "Social", "Corporate", "Young Professional"],
        fees: {
          initiation: 75000,
          monthly: 850,
          annual: 10200
        },
        benefits: [
          "Championship Golf Course Access",
          "Dining Privileges",
          "Spa & Wellness Services",
          "Event Space Access",
          "Reciprocal Club Benefits"
        ]
      },
      hours: {
        monday: { open: "05:30", close: "22:00" },
        tuesday: { open: "05:30", close: "22:00" },
        wednesday: { open: "05:30", close: "22:00" },
        thursday: { open: "05:30", close: "22:00" },
        friday: { open: "05:30", close: "23:00" },
        saturday: { open: "05:30", close: "23:00" },
        sunday: { open: "06:00", close: "21:00" }
      },
      staff: {
        generalManager: "Sarah Martinez",
        membershipDirector: "David Kumar",
        totalEmployees: 145,
        departments: ["Golf Operations", "Food & Beverage", "Membership", "Events", "Spa", "Maintenance"]
      }
    },
    facilities: {
      sports: ["18-Hole Golf Course", "Tennis Courts", "Swimming Pool", "Fitness Center"],
      dining: ["Fine Dining Restaurant", "Sports Bar", "Private Dining Rooms"],
      wellness: ["Full-Service Spa", "Massage Therapy", "Sauna", "Steam Room"],
      business: ["Business Center", "Conference Rooms", "High-Speed Internet"],
      recreation: ["Library", "Game Room", "Wine Tasting Room"],
      accommodation: ["Guest Rooms", "Concierge Services"],
      events: ["Grand Ballroom", "Wedding Venues", "Outdoor Event Space"],
      amenities: ["Valet Parking", "Concierge Services", "Pro Shop", "WiFi Throughout"]
    },
    businessMetrics: {
      revenue: {
        monthly: 485000,
        annual: 5820000,
        growth: 12.5
      },
      satisfaction: {
        overall: 4.8,
        trends: [
          { month: "Jan", score: 4.7 },
          { month: "Feb", score: 4.8 },
          { month: "Mar", score: 4.8 }
        ]
      },
      retention: {
        rate: 96.5,
        churnReasons: ["Relocation", "Financial", "Lifestyle Change"]
      },
      events: {
        monthly: 24,
        attendance: 89.5
      }
    },
    status: "Active",
    lastActivity: "2024-01-20T16:30:00Z",
    createdAt: "2023-01-15T09:00:00Z",
    updatedAt: "2024-01-20T16:30:00Z",
    platformSettings: {
      featuresEnabled: ["AI Insights", "Advanced Analytics", "Bulk Communications", "Event Management"],
      integrations: ["Stripe", "Salesforce", "Mailchimp", "Zoom"],
      customBranding: true,
      aiInsights: true,
      advancedAnalytics: true
    }
  }
];

export default function EnhancedClubManagement() {
  const [clubs, setClubs] = useState<Club[]>(demoClubs);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [showAddClub, setShowAddClub] = useState(false);
  const [showClubDetails, setShowClubDetails] = useState(false);
  const [editingClub, setEditingClub] = useState<Club | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newClub, setNewClub] = useState<Partial<Club>>({
    basicInfo: {
      name: "",
      tagline: "",
      description: "",
      address: {
        street: "",
        city: "",
        state: "",
        country: "United States",
        zipCode: "",
        coordinates: { lat: 0, lng: 0 }
      },
      contact: {
        phone: "",
        email: "",
        website: "",
        socialMedia: {}
      },
      images: {
        logo: "",
        hero: "",
        gallery: []
      }
    },
    operationalInfo: {
      established: new Date().getFullYear(),
      clubType: "",
      tier: "Standard",
      capacity: { total: 0, current: 0, waitlist: 0 },
      membership: {
        types: [],
        fees: { initiation: 0, monthly: 0, annual: 0 },
        benefits: []
      },
      hours: {
        monday: { open: "06:00", close: "22:00" },
        tuesday: { open: "06:00", close: "22:00" },
        wednesday: { open: "06:00", close: "22:00" },
        thursday: { open: "06:00", close: "22:00" },
        friday: { open: "06:00", close: "23:00" },
        saturday: { open: "06:00", close: "23:00" },
        sunday: { open: "07:00", close: "21:00" }
      },
      staff: {
        generalManager: "",
        membershipDirector: "",
        totalEmployees: 0,
        departments: []
      }
    },
    facilities: {
      sports: [],
      dining: [],
      wellness: [],
      business: [],
      recreation: [],
      accommodation: [],
      events: [],
      amenities: []
    },
    status: "Pending Setup",
    platformSettings: {
      featuresEnabled: [],
      integrations: [],
      customBranding: false,
      aiInsights: false,
      advancedAnalytics: false
    }
  });

  const filteredClubs = clubs.filter((club) => {
    const matchesSearch =
      club.basicInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      club.basicInfo.address.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      club.basicInfo.address.state.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      selectedStatus === "all" || club.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle className="w-3 h-3 mr-1" />
          Active
        </Badge>;
      case "Inactive":
        return <Badge className="bg-red-100 text-red-800 border-red-200">
          <PowerOff className="w-3 h-3 mr-1" />
          Inactive
        </Badge>;
      case "Pending Setup":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
          <Clock className="w-3 h-3 mr-1" />
          Pending Setup
        </Badge>;
      case "Under Review":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">
          <Eye className="w-3 h-3 mr-1" />
          Under Review
        </Badge>;
      case "Suspended":
        return <Badge className="bg-red-100 text-red-800 border-red-200">
          <AlertTriangle className="w-3 h-3 mr-1" />
          Suspended
        </Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "Ultra-Luxury": return <Diamond className="w-4 h-4 text-purple-600" />;
      case "Luxury": return <Gem className="w-4 h-4 text-blue-600" />;
      case "Premium": return <Crown className="w-4 h-4 text-yellow-600" />;
      case "Exclusive": return <Star className="w-4 h-4 text-orange-600" />;
      default: return <Building className="w-4 h-4 text-slate-600" />;
    }
  };

  const handleClubAction = (clubId: string, action: "activate" | "deactivate" | "remove") => {
    setClubs(prev => prev.map(club => {
      if (club.id === clubId) {
        switch (action) {
          case "activate":
            return { ...club, status: "Active" as const };
          case "deactivate":
            return { ...club, status: "Inactive" as const };
          case "remove":
            return { ...club, status: "Suspended" as const };
          default:
            return club;
        }
      }
      return club;
    }));
  };

  const handleSaveClub = () => {
    if (editingClub) {
      setClubs(prev => prev.map(club => club.id === editingClub.id ? editingClub : club));
      setEditingClub(null);
    } else if (newClub.basicInfo?.name) {
      const clubToAdd: Club = {
        id: Date.now().toString(),
        ...newClub as Club,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastActivity: new Date().toISOString()
      };
      setClubs(prev => [...prev, clubToAdd]);
      setNewClub({} as Partial<Club>);
      setShowAddClub(false);
    }
  };

  const handleFacilityToggle = (category: keyof Club['facilities'], facility: string) => {
    const target = editingClub || newClub;
    const setter = editingClub ? setEditingClub : setNewClub;
    
    setter(prev => ({
      ...prev,
      facilities: {
        ...prev.facilities,
        [category]: prev.facilities?.[category]?.includes(facility)
          ? prev.facilities[category].filter(f => f !== facility)
          : [...(prev.facilities?.[category] || []), facility]
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Building className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
                    Club Management
                  </h1>
                  <p className="text-xl text-blue-100">
                    Comprehensive club administration and operations
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Building className="w-4 h-4 mr-2" />
                  {clubs.length} Total Clubs
                </Badge>
                <Button 
                  onClick={() => setShowAddClub(true)}
                  className="bg-white/20 border border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Club
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search clubs by name, location, or features..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="Pending Setup">Pending Setup</SelectItem>
                <SelectItem value="Under Review">Under Review</SelectItem>
                <SelectItem value="Suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <Card key={club.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Building className="w-16 h-16 text-white" />
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  {getStatusBadge(club.status)}
                  <Badge className="bg-white/90 text-slate-700">
                    {getTierIcon(club.operationalInfo.tier)}
                    <span className="ml-1">{club.operationalInfo.tier}</span>
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-1">{club.basicInfo.name}</CardTitle>
                    <p className="text-sm text-slate-600">{club.basicInfo.tagline}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {club.basicInfo.address.city}, {club.basicInfo.address.state}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Est. {club.operationalInfo.established}
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-600">Members:</span>
                    <div className="font-semibold">{club.operationalInfo.capacity.current.toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-slate-600">Revenue:</span>
                    <div className="font-semibold">${(club.businessMetrics.revenue.monthly / 1000).toFixed(0)}K/mo</div>
                  </div>
                  <div>
                    <span className="text-slate-600">Satisfaction:</span>
                    <div className="font-semibold flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      {club.businessMetrics.satisfaction.overall}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-600">Growth:</span>
                    <div className="font-semibold text-green-600">+{club.businessMetrics.revenue.growth}%</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-slate-600">Top Facilities:</p>
                  <div className="flex flex-wrap gap-1">
                    {[...club.facilities.sports, ...club.facilities.dining].slice(0, 4).map(facility => (
                      <Badge key={facility} variant="outline" className="text-xs">
                        {facility}
                      </Badge>
                    ))}
                    {([...club.facilities.sports, ...club.facilities.dining].length > 4) && (
                      <Badge variant="outline" className="text-xs">
                        +{([...club.facilities.sports, ...club.facilities.dining].length - 4)} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button 
                    onClick={() => {
                      setSelectedClub(club);
                      setShowClubDetails(true);
                    }}
                    variant="outline" 
                    className="flex-1"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Details
                  </Button>
                  <Button 
                    onClick={() => setEditingClub(club)}
                    variant="outline"
                    className="flex-1"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Club Actions</DialogTitle>
                        <DialogDescription>
                          Manage {club.basicInfo.name} status and settings
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        {club.status === "Active" ? (
                          <Button 
                            onClick={() => handleClubAction(club.id, "deactivate")}
                            variant="outline"
                            className="w-full text-yellow-600"
                          >
                            <PowerOff className="w-4 h-4 mr-2" />
                            Deactivate Club
                          </Button>
                        ) : (
                          <Button 
                            onClick={() => handleClubAction(club.id, "activate")}
                            variant="outline"
                            className="w-full text-green-600"
                          >
                            <Power className="w-4 h-4 mr-2" />
                            Activate Club
                          </Button>
                        )}
                        <Button 
                          onClick={() => handleClubAction(club.id, "remove")}
                          variant="outline"
                          className="w-full text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Suspend Club
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <Building className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No Clubs Found</h3>
              <p className="text-slate-600 mb-4">
                {searchTerm || selectedStatus !== "all" 
                  ? "No clubs match your current filters."
                  : "Get started by adding your first club to the platform."
                }
              </p>
              {!searchTerm && selectedStatus === "all" && (
                <Button onClick={() => setShowAddClub(true)} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Club
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add/Edit Club Dialog */}
      <Dialog open={showAddClub || !!editingClub} onOpenChange={(open) => {
        if (!open) {
          setShowAddClub(false);
          setEditingClub(null);
        }
      }}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingClub ? `Edit ${editingClub.basicInfo.name}` : "Add New Club"}
            </DialogTitle>
            <DialogDescription>
              Complete club information for comprehensive platform integration
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="basic" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">Basic Info</TabsTrigger>
              <TabsTrigger value="operations">Operations</TabsTrigger>
              <TabsTrigger value="facilities">Facilities</TabsTrigger>
              <TabsTrigger value="platform">Platform</TabsTrigger>
            </TabsList>

            {/* Basic Info Tab */}
            <TabsContent value="basic" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Club Name *</Label>
                    <Input
                      id="name"
                      value={editingClub?.basicInfo.name || newClub.basicInfo?.name || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { ...prev.basicInfo, name: e.target.value }
                        }));
                      }}
                      placeholder="Enter club name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                      id="tagline"
                      value={editingClub?.basicInfo.tagline || newClub.basicInfo?.tagline || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { ...prev.basicInfo, tagline: e.target.value }
                        }));
                      }}
                      placeholder="Enter club tagline"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={editingClub?.basicInfo.description || newClub.basicInfo?.description || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { ...prev.basicInfo, description: e.target.value }
                        }));
                      }}
                      placeholder="Enter club description"
                      rows={4}
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={editingClub?.basicInfo.contact.phone || newClub.basicInfo?.contact?.phone || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { 
                            ...prev.basicInfo, 
                            contact: { ...prev.basicInfo?.contact, phone: e.target.value }
                          }
                        }));
                      }}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editingClub?.basicInfo.contact.email || newClub.basicInfo?.contact?.email || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { 
                            ...prev.basicInfo, 
                            contact: { ...prev.basicInfo?.contact, email: e.target.value }
                          }
                        }));
                      }}
                      placeholder="info@club.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      value={editingClub?.basicInfo.contact.website || newClub.basicInfo?.contact?.website || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { 
                            ...prev.basicInfo, 
                            contact: { ...prev.basicInfo?.contact, website: e.target.value }
                          }
                        }));
                      }}
                      placeholder="www.club.com"
                    />
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div className="space-y-4">
                <h4 className="font-semibold">Address Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="street">Street Address</Label>
                    <Input
                      id="street"
                      value={editingClub?.basicInfo.address.street || newClub.basicInfo?.address?.street || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { 
                            ...prev.basicInfo, 
                            address: { ...prev.basicInfo?.address, street: e.target.value }
                          }
                        }));
                      }}
                      placeholder="123 Club Drive"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={editingClub?.basicInfo.address.city || newClub.basicInfo?.address?.city || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { 
                            ...prev.basicInfo, 
                            address: { ...prev.basicInfo?.address, city: e.target.value }
                          }
                        }));
                      }}
                      placeholder="Beverly Hills"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State/Province</Label>
                    <Input
                      id="state"
                      value={editingClub?.basicInfo.address.state || newClub.basicInfo?.address?.state || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { 
                            ...prev.basicInfo, 
                            address: { ...prev.basicInfo?.address, state: e.target.value }
                          }
                        }));
                      }}
                      placeholder="California"
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={editingClub?.basicInfo.address.zipCode || newClub.basicInfo?.address?.zipCode || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          basicInfo: { 
                            ...prev.basicInfo, 
                            address: { ...prev.basicInfo?.address, zipCode: e.target.value }
                          }
                        }));
                      }}
                      placeholder="90210"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Operations Tab */}
            <TabsContent value="operations" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="established">Year Established</Label>
                    <Input
                      id="established"
                      type="number"
                      value={editingClub?.operationalInfo.established || newClub.operationalInfo?.established || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          operationalInfo: { ...prev.operationalInfo, established: parseInt(e.target.value) }
                        }));
                      }}
                      placeholder="1925"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clubType">Club Type</Label>
                    <Select 
                      value={editingClub?.operationalInfo.clubType || newClub.operationalInfo?.clubType || ""}
                      onValueChange={(value) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          operationalInfo: { ...prev.operationalInfo, clubType: value }
                        }));
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select club type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Country Club">Country Club</SelectItem>
                        <SelectItem value="Golf Club">Golf Club</SelectItem>
                        <SelectItem value="Tennis Club">Tennis Club</SelectItem>
                        <SelectItem value="Yacht Club">Yacht Club</SelectItem>
                        <SelectItem value="City Club">City Club</SelectItem>
                        <SelectItem value="Athletic Club">Athletic Club</SelectItem>
                        <SelectItem value="Social Club">Social Club</SelectItem>
                        <SelectItem value="Business Club">Business Club</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="tier">Club Tier</Label>
                    <Select 
                      value={editingClub?.operationalInfo.tier || newClub.operationalInfo?.tier || "Standard"}
                      onValueChange={(value) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          operationalInfo: { ...prev.operationalInfo, tier: value as any }
                        }));
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select tier" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Standard">Standard</SelectItem>
                        <SelectItem value="Premium">Premium</SelectItem>
                        <SelectItem value="Luxury">Luxury</SelectItem>
                        <SelectItem value="Ultra-Luxury">Ultra-Luxury</SelectItem>
                        <SelectItem value="Exclusive">Exclusive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="totalCapacity">Total Capacity</Label>
                    <Input
                      id="totalCapacity"
                      type="number"
                      value={editingClub?.operationalInfo.capacity.total || newClub.operationalInfo?.capacity?.total || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          operationalInfo: { 
                            ...prev.operationalInfo, 
                            capacity: { ...prev.operationalInfo?.capacity, total: parseInt(e.target.value) }
                          }
                        }));
                      }}
                      placeholder="3000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="currentMembers">Current Members</Label>
                    <Input
                      id="currentMembers"
                      type="number"
                      value={editingClub?.operationalInfo.capacity.current || newClub.operationalInfo?.capacity?.current || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          operationalInfo: { 
                            ...prev.operationalInfo, 
                            capacity: { ...prev.operationalInfo?.capacity, current: parseInt(e.target.value) }
                          }
                        }));
                      }}
                      placeholder="2847"
                    />
                  </div>
                  <div>
                    <Label htmlFor="generalManager">General Manager</Label>
                    <Input
                      id="generalManager"
                      value={editingClub?.operationalInfo.staff.generalManager || newClub.operationalInfo?.staff?.generalManager || ""}
                      onChange={(e) => {
                        const setter = editingClub ? setEditingClub : setNewClub;
                        setter(prev => ({
                          ...prev,
                          operationalInfo: { 
                            ...prev.operationalInfo, 
                            staff: { ...prev.operationalInfo?.staff, generalManager: e.target.value }
                          }
                        }));
                      }}
                      placeholder="Sarah Martinez"
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Facilities Tab */}
            <TabsContent value="facilities" className="space-y-6">
              {Object.entries(facilitiesOptions).map(([category, options]) => (
                <div key={category} className="space-y-4">
                  <h4 className="font-semibold capitalize flex items-center gap-2">
                    {category === 'sports' && <Trophy className="w-5 h-5 text-blue-600" />}
                    {category === 'dining' && <Utensils className="w-5 h-5 text-green-600" />}
                    {category === 'wellness' && <Heart className="w-5 h-5 text-pink-600" />}
                    {category === 'business' && <Briefcase className="w-5 h-5 text-slate-600" />}
                    {category === 'recreation' && <Gamepad2 className="w-5 h-5 text-purple-600" />}
                    {category === 'accommodation' && <Building className="w-5 h-5 text-orange-600" />}
                    {category === 'events' && <Calendar className="w-5 h-5 text-indigo-600" />}
                    {category === 'amenities' && <Star className="w-5 h-5 text-yellow-600" />}
                    {category} Facilities
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {options.map((facility) => {
                      const isSelected = (editingClub?.facilities || newClub.facilities)?.[category as keyof Club['facilities']]?.includes(facility);
                      return (
                        <div key={facility} className="flex items-center space-x-2">
                          <Checkbox
                            id={`${category}-${facility}`}
                            checked={isSelected}
                            onCheckedChange={() => handleFacilityToggle(category as keyof Club['facilities'], facility)}
                          />
                          <label htmlFor={`${category}-${facility}`} className="text-sm cursor-pointer">
                            {facility}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* Platform Tab */}
            <TabsContent value="platform" className="space-y-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">Platform Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      "AI Insights", "Advanced Analytics", "Bulk Communications", 
                      "Event Management", "Member Portal", "Mobile App",
                      "Custom Branding", "API Access", "White Label"
                    ].map((feature) => {
                      const isEnabled = (editingClub?.platformSettings || newClub.platformSettings)?.featuresEnabled?.includes(feature);
                      return (
                        <div key={feature} className="flex items-center space-x-2">
                          <Checkbox
                            id={`feature-${feature}`}
                            checked={isEnabled}
                            onCheckedChange={(checked) => {
                              const setter = editingClub ? setEditingClub : setNewClub;
                              setter(prev => ({
                                ...prev,
                                platformSettings: {
                                  ...prev.platformSettings,
                                  featuresEnabled: checked
                                    ? [...(prev.platformSettings?.featuresEnabled || []), feature]
                                    : prev.platformSettings?.featuresEnabled?.filter(f => f !== feature) || []
                                }
                              }));
                            }}
                          />
                          <label htmlFor={`feature-${feature}`} className="text-sm cursor-pointer">
                            {feature}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Available Integrations</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      "Stripe Payment Processing", "Salesforce CRM", "Mailchimp Email", 
                      "Zoom Video Conferencing", "QuickBooks Accounting", "Slack Communication",
                      "Google Workspace", "Microsoft Office 365", "Zapier Automation"
                    ].map((integration) => {
                      const isConnected = (editingClub?.platformSettings || newClub.platformSettings)?.integrations?.includes(integration);
                      return (
                        <div key={integration} className="flex items-center space-x-2">
                          <Checkbox
                            id={`integration-${integration}`}
                            checked={isConnected}
                            onCheckedChange={(checked) => {
                              const setter = editingClub ? setEditingClub : setNewClub;
                              setter(prev => ({
                                ...prev,
                                platformSettings: {
                                  ...prev.platformSettings,
                                  integrations: checked
                                    ? [...(prev.platformSettings?.integrations || []), integration]
                                    : prev.platformSettings?.integrations?.filter(i => i !== integration) || []
                                }
                              }));
                            }}
                          />
                          <label htmlFor={`integration-${integration}`} className="text-sm cursor-pointer">
                            {integration}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-end gap-3 pt-6 border-t">
            <Button variant="outline" onClick={() => {
              setShowAddClub(false);
              setEditingClub(null);
            }}>
              Cancel
            </Button>
            <Button onClick={handleSaveClub} className="bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4 mr-2" />
              {editingClub ? "Save Changes" : "Create Club"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Club Details Dialog */}
      <Dialog open={showClubDetails} onOpenChange={setShowClubDetails}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                {getTierIcon(selectedClub?.operationalInfo.tier || "Standard")}
              </div>
              <div>
                <h2 className="text-2xl">{selectedClub?.basicInfo.name}</h2>
                <p className="text-sm text-slate-600">{selectedClub?.basicInfo.tagline}</p>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          {selectedClub && (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="facilities">Facilities</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="operations">Operations</TabsTrigger>
                <TabsTrigger value="platform">Platform</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Info className="w-5 h-5 text-blue-600" />
                        Club Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-slate-600">Description</p>
                        <p className="text-sm">{selectedClub.basicInfo.description}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-slate-600">Established</p>
                          <p className="font-semibold">{selectedClub.operationalInfo.established}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Club Type</p>
                          <p className="font-semibold">{selectedClub.operationalInfo.clubType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Tier</p>
                          <div className="flex items-center gap-2">
                            {getTierIcon(selectedClub.operationalInfo.tier)}
                            <span className="font-semibold">{selectedClub.operationalInfo.tier}</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Status</p>
                          {getStatusBadge(selectedClub.status)}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-green-600" />
                        Membership Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            {selectedClub.operationalInfo.capacity.current.toLocaleString()}
                          </div>
                          <div className="text-sm text-slate-600">Current Members</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {selectedClub.operationalInfo.capacity.waitlist}
                          </div>
                          <div className="text-sm text-slate-600">Waitlist</div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Capacity Utilization</span>
                          <span>{Math.round((selectedClub.operationalInfo.capacity.current / selectedClub.operationalInfo.capacity.total) * 100)}%</span>
                        </div>
                        <Progress 
                          value={(selectedClub.operationalInfo.capacity.current / selectedClub.operationalInfo.capacity.total) * 100} 
                          className="h-2" 
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-red-600" />
                      Location & Contact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-slate-600">Address</p>
                          <p className="text-sm">
                            {selectedClub.basicInfo.address.street}<br />
                            {selectedClub.basicInfo.address.city}, {selectedClub.basicInfo.address.state} {selectedClub.basicInfo.address.zipCode}<br />
                            {selectedClub.basicInfo.address.country}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-slate-400" />
                          <span className="text-sm">{selectedClub.basicInfo.contact.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-slate-400" />
                          <span className="text-sm">{selectedClub.basicInfo.contact.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Globe className="w-4 h-4 text-slate-400" />
                          <span className="text-sm">{selectedClub.basicInfo.contact.website}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="facilities" className="space-y-6">
                {Object.entries(selectedClub.facilities).map(([category, facilities]) => {
                  if (facilities.length === 0) return null;
                  
                  return (
                    <Card key={category}>
                      <CardHeader>
                        <CardTitle className="capitalize flex items-center gap-2">
                          {category === 'sports' && <Trophy className="w-5 h-5 text-blue-600" />}
                          {category === 'dining' && <Utensils className="w-5 h-5 text-green-600" />}
                          {category === 'wellness' && <Heart className="w-5 h-5 text-pink-600" />}
                          {category === 'business' && <Briefcase className="w-5 h-5 text-slate-600" />}
                          {category === 'recreation' && <Gamepad2 className="w-5 h-5 text-purple-600" />}
                          {category === 'accommodation' && <Building className="w-5 h-5 text-orange-600" />}
                          {category === 'events' && <Calendar className="w-5 h-5 text-indigo-600" />}
                          {category === 'amenities' && <Star className="w-5 h-5 text-yellow-600" />}
                          {category} Facilities
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                          {facilities.map((facility) => (
                            <Badge key={facility} variant="outline" className="justify-center p-2">
                              {facility}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        Revenue Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            ${(selectedClub.businessMetrics.revenue.monthly / 1000).toFixed(0)}K
                          </div>
                          <div className="text-sm text-slate-600">Monthly Revenue</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            +{selectedClub.businessMetrics.revenue.growth}%
                          </div>
                          <div className="text-sm text-slate-600">Growth Rate</div>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600">
                          ${(selectedClub.businessMetrics.revenue.annual / 1000000).toFixed(1)}M
                        </div>
                        <div className="text-sm text-slate-600">Annual Revenue</div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-600" />
                        Member Satisfaction
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-yellow-600 flex items-center justify-center gap-2">
                          <Star className="w-8 h-8 fill-current" />
                          {selectedClub.businessMetrics.satisfaction.overall}
                        </div>
                        <div className="text-sm text-slate-600">Overall Rating</div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Member Retention</span>
                          <span className="font-semibold">{selectedClub.businessMetrics.retention.rate}%</span>
                        </div>
                        <Progress value={selectedClub.businessMetrics.retention.rate} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-600" />
                        Events & Engagement
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-indigo-600">
                            {selectedClub.businessMetrics.events.monthly}
                          </div>
                          <div className="text-sm text-slate-600">Monthly Events</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            {selectedClub.businessMetrics.events.attendance}%
                          </div>
                          <div className="text-sm text-slate-600">Attendance Rate</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        Performance Trends
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedClub.businessMetrics.satisfaction.trends.map((trend, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <span className="text-sm text-slate-600">{trend.month}</span>
                            <div className="flex items-center gap-2">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="font-semibold">{trend.score}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="operations" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-blue-600" />
                        Operating Hours
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {Object.entries(selectedClub.operationalInfo.hours).map(([day, hours]) => (
                          <div key={day} className="flex justify-between items-center">
                            <span className="capitalize font-medium">{day}</span>
                            <span className="text-sm text-slate-600">
                              {hours.closed ? "Closed" : `${hours.open} - ${hours.close}`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <UserCheck className="w-5 h-5 text-purple-600" />
                        Staff Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-slate-600">General Manager</p>
                        <p className="font-semibold">{selectedClub.operationalInfo.staff.generalManager}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Membership Director</p>
                        <p className="font-semibold">{selectedClub.operationalInfo.staff.membershipDirector}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Total Employees</p>
                        <p className="font-semibold">{selectedClub.operationalInfo.staff.totalEmployees}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 mb-2">Departments</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedClub.operationalInfo.staff.departments.map(dept => (
                            <Badge key={dept} variant="outline">
                              {dept}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-green-600" />
                        Membership Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-slate-600 mb-2">Membership Types</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedClub.operationalInfo.membership.types.map(type => (
                            <Badge key={type} variant="outline">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-slate-600">Initiation Fee</p>
                          <p className="font-semibold">${selectedClub.operationalInfo.membership.fees.initiation.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Monthly Dues</p>
                          <p className="font-semibold">${selectedClub.operationalInfo.membership.fees.monthly.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Annual Dues</p>
                          <p className="font-semibold">${selectedClub.operationalInfo.membership.fees.annual.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-orange-600" />
                        Member Benefits
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {selectedClub.operationalInfo.membership.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="platform" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-yellow-600" />
                        Enabled Features
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 gap-3">
                        {selectedClub.platformSettings.featuresEnabled.map((feature) => (
                          <div key={feature} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="font-medium text-green-900">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5 text-blue-600" />
                        Active Integrations
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 gap-3">
                        {selectedClub.platformSettings.integrations.map((integration) => (
                          <div key={integration} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            <span className="font-medium text-blue-900">{integration}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-slate-600" />
                      Platform Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium">Custom Branding</p>
                          <p className="text-sm text-slate-600">Club-specific theming</p>
                        </div>
                        {selectedClub.platformSettings.customBranding ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <X className="w-6 h-6 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium">AI Insights</p>
                          <p className="text-sm text-slate-600">Advanced analytics</p>
                        </div>
                        {selectedClub.platformSettings.aiInsights ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <X className="w-6 h-6 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium">Advanced Analytics</p>
                          <p className="text-sm text-slate-600">Detailed reporting</p>
                        </div>
                        {selectedClub.platformSettings.advancedAnalytics ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <X className="w-6 h-6 text-red-500" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
