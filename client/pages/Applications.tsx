import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  FileText,
  Edit,
  Eye,
  Trash2,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building2,
  Calendar,
  MapPin,
  Star,
  TrendingUp,
  MessageSquare,
  Phone,
  Mail,
  Download,
  Upload,
  Save,
  RefreshCw,
  ArrowRight,
  Brain,
  Target,
  Award,
  Users,
  DollarSign,
  Crown,
  Sparkles,
  Heart,
  Trophy,
  Wine,
  Plane,
  Waves,
  Mountain
} from "lucide-react";
import { type UserPersona } from "@/data/personas";

interface ClubInvitation {
  id: string;
  clubName: string;
  clubId: string;
  invitationType: 'membership' | 'event' | 'tour' | 'trial';
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  receivedDate: string;
  expiryDate: string;
  invitedBy: string;
  inviterTitle: string;
  priority: 'high' | 'medium' | 'low';
  membershipTier?: string;
  benefits: string[];
  clubDetails: {
    location: string;
    memberCount: number;
    founded: number;
    rating: number;
    facilities: string[];
    description: string;
    exclusivity: 'ultra-exclusive' | 'exclusive' | 'selective' | 'open';
  };
  specialOffer?: {
    title: string;
    description: string;
    validUntil: string;
    discountPercent?: number;
  };
}

interface Application {
  id: string;
  clubName: string;
  clubId: string;
  status: 'pending' | 'under_review' | 'interview_scheduled' | 'approved' | 'rejected' | 'waitlisted';
  submittedDate: string;
  lastUpdated: string;
  progress: number;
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

const mockApplications: Application[] = [
  {
    id: 'app-001',
    clubName: 'Riverside Country Club',
    clubId: 'riverside-cc',
    status: 'under_review',
    submittedDate: '2024-01-15',
    lastUpdated: '2024-01-20',
    progress: 75,
    nextStep: 'Interview Scheduling',
    membershipTier: 'Platinum Elite',
    estimatedResponse: '2024-02-15',
    notes: 'Strong application with excellent references. Scheduling interview for next week.',
    clubDetails: {
      location: 'Beverly Hills, CA',
      memberCount: 450,
      founded: 1926,
      rating: 4.9,
      facilities: ['Golf Course', 'Tennis Courts', 'Fine Dining', 'Spa', 'Pool']
    },
    applicationData: {
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael@example.com',
      phone: '+1 (555) 123-4567',
      motivation: 'Looking to join a prestigious club for business networking and golf.',
      experience: 'Member of Metropolitan Club NYC for 5 years.',
      references: 'John Smith (Member #1234), Sarah Wilson (Member #5678)'
    }
  },
  {
    id: 'app-002',
    clubName: 'Ocean Vista Country Club',
    clubId: 'ocean-vista-cc',
    status: 'pending',
    submittedDate: '2024-01-20',
    lastUpdated: '2024-01-20',
    progress: 25,
    nextStep: 'Document Review',
    membershipTier: 'Ocean Elite',
    estimatedResponse: '2024-02-20',
    notes: 'Application received and under initial review.',
    clubDetails: {
      location: 'Malibu, CA',
      memberCount: 320,
      founded: 1954,
      rating: 4.8,
      facilities: ['Ocean Golf', 'Marina', 'Spa', 'Fine Dining', 'Beach Access']
    },
    applicationData: {
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael@example.com',
      phone: '+1 (555) 123-4567',
      motivation: 'Seeking coastal lifestyle and yachting opportunities.',
      experience: 'Active in sailing and coastal sports.',
      references: 'Robert Davis (Yacht Club Member), Lisa Chen (Business Partner)'
    }
  },
  {
    id: 'app-003',
    clubName: 'Metropolitan Business Club',
    clubId: 'metro-business',
    status: 'approved',
    submittedDate: '2024-01-10',
    lastUpdated: '2024-01-25',
    progress: 100,
    nextStep: 'Welcome Package',
    membershipTier: 'Executive',
    estimatedResponse: 'Completed',
    notes: 'Congratulations! Application approved. Welcome package will be sent shortly.',
    clubDetails: {
      location: 'Downtown LA, CA',
      memberCount: 650,
      founded: 1883,
      rating: 4.7,
      facilities: ['Dining Rooms', 'Business Centers', 'Library', 'Cigar Lounge']
    },
    applicationData: {
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael@example.com',
      phone: '+1 (555) 123-4567',
      motivation: 'Business networking and professional development.',
      experience: 'CEO of tech startup, extensive business network.',
      references: 'David Kumar (Member #9876), Angela Moore (Board Member)'
    }
  }
];

const mockClubInvitations: ClubInvitation[] = [
  {
    id: 'inv-001',
    clubName: 'Montecito Elite Golf & Spa',
    clubId: 'montecito-elite',
    invitationType: 'membership',
    status: 'pending',
    receivedDate: '2024-01-25',
    expiryDate: '2024-03-25',
    invitedBy: 'Robert Sterling',
    inviterTitle: 'Club President',
    priority: 'high',
    membershipTier: 'Platinum Founding Member',
    benefits: [
      'Unlimited golf privileges',
      'World-class spa access',
      'Private dining room privileges',
      'Guest accommodation benefits',
      'Exclusive event invitations'
    ],
    clubDetails: {
      location: 'Montecito, California',
      memberCount: 350,
      founded: 1924,
      rating: 4.9,
      facilities: ['Championship Golf Course', 'Luxury Spa', 'Fine Dining', 'Tennis Courts', 'Private Beach Club'],
      description: 'An ultra-exclusive oceanfront club featuring world-renowned golf and unparalleled luxury amenities.',
      exclusivity: 'ultra-exclusive'
    },
    specialOffer: {
      title: 'Founding Member Special',
      description: 'Waived initiation fee for distinguished applicants',
      validUntil: '2024-03-25',
      discountPercent: 100
    }
  },
  {
    id: 'inv-002',
    clubName: 'Aspen Mountain Country Club',
    clubId: 'aspen-mountain',
    invitationType: 'trial',
    status: 'pending',
    receivedDate: '2024-01-22',
    expiryDate: '2024-02-22',
    invitedBy: 'Margaret Whitman',
    inviterTitle: 'Membership Director',
    priority: 'medium',
    membershipTier: 'Seasonal Member',
    benefits: [
      '30-day trial membership',
      'All mountain activities',
      'Ski-in/Ski-out privileges',
      'Après-ski dining',
      'Guest passes included'
    ],
    clubDetails: {
      location: 'Aspen, Colorado',
      memberCount: 280,
      founded: 1946,
      rating: 4.8,
      facilities: ['Ski Slopes', 'Mountain Lodge', 'Wellness Center', 'Outdoor Adventures', 'Luxury Accommodations'],
      description: 'Premier mountain club offering year-round recreation and unmatched alpine experiences.',
      exclusivity: 'exclusive'
    },
    specialOffer: {
      title: 'Winter Season Trial',
      description: 'Experience the full winter season with complimentary amenities',
      validUntil: '2024-02-22'
    }
  },
  {
    id: 'inv-003',
    clubName: 'Manhattan Yacht & Social Club',
    clubId: 'manhattan-yacht',
    invitationType: 'event',
    status: 'pending',
    receivedDate: '2024-01-20',
    expiryDate: '2024-02-15',
    invitedBy: 'Victoria Chen',
    inviterTitle: 'Social Committee Chair',
    priority: 'medium',
    benefits: [
      'Exclusive gala invitation',
      'Networking opportunities',
      'Premium harbor views',
      'Gourmet dining experience',
      'Membership information session'
    ],
    clubDetails: {
      location: 'Manhattan, New York',
      memberCount: 450,
      founded: 1889,
      rating: 4.7,
      facilities: ['Private Marina', 'Rooftop Terraces', 'Business Center', 'Wine Cellar', 'Event Spaces'],
      description: 'Historic yacht club in the heart of Manhattan, combining maritime tradition with urban sophistication.',
      exclusivity: 'selective'
    }
  },
  {
    id: 'inv-004',
    clubName: 'Palm Beach Polo & Equestrian',
    clubId: 'palm-beach-polo',
    invitationType: 'tour',
    status: 'accepted',
    receivedDate: '2024-01-18',
    expiryDate: '2024-02-18',
    invitedBy: 'Charles Wellington',
    inviterTitle: 'Head of Equestrian',
    priority: 'low',
    membershipTier: 'Equestrian Member',
    benefits: [
      'Private facility tour',
      'Meet with trainers',
      'Observe polo practice',
      'Lunch at clubhouse',
      'Membership consultation'
    ],
    clubDetails: {
      location: 'Palm Beach, Florida',
      memberCount: 320,
      founded: 1972,
      rating: 4.6,
      facilities: ['Polo Fields', 'Horse Stables', 'Training Grounds', 'Clubhouse', 'Pro Shop'],
      description: 'Premier polo and equestrian facility with world-class horses and professional instruction.',
      exclusivity: 'selective'
    }
  }
];

export default function Applications() {
  const [currentUser, setCurrentUser] = useState<UserPersona | null>(null);
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [clubInvitations, setClubInvitations] = useState<ClubInvitation[]>(mockClubInvitations);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [selectedInvitation, setSelectedInvitation] = useState<ClubInvitation | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Application | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [invitationFilter, setInvitationFilter] = useState<string>('all');

  useEffect(() => {
    const stored = localStorage.getItem("chirp-user");
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-50 border-green-200';
      case 'under_review': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'pending': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'rejected': return 'text-red-600 bg-red-50 border-red-200';
      case 'waitlisted': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'interview_scheduled': return 'text-indigo-600 bg-indigo-50 border-indigo-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'under_review': return Clock;
      case 'pending': return FileText;
      case 'rejected': return XCircle;
      case 'waitlisted': return AlertCircle;
      case 'interview_scheduled': return Calendar;
      default: return Clock;
    }
  };

  const handleEditApplication = (application: Application) => {
    setEditForm({ ...application });
    setIsEditing(true);
  };

  const handleSaveApplication = () => {
    if (editForm) {
      setApplications(prev => 
        prev.map(app => app.id === editForm.id ? editForm : app)
      );
      setIsEditing(false);
      setEditForm(null);
    }
  };

  const filteredApplications = filterStatus === 'all' 
    ? applications 
    : applications.filter(app => app.status === filterStatus);

  const statusCounts = {
    total: applications.length,
    pending: applications.filter(app => app.status === 'pending').length,
    under_review: applications.filter(app => app.status === 'under_review').length,
    approved: applications.filter(app => app.status === 'approved').length,
    rejected: applications.filter(app => app.status === 'rejected').length,
  };

  const getInvitationStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'text-green-600 bg-green-50 border-green-200';
      case 'pending': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'declined': return 'text-red-600 bg-red-50 border-red-200';
      case 'expired': return 'text-gray-600 bg-gray-50 border-gray-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const handleInvitationAction = (invitationId: string, action: 'accept' | 'decline') => {
    setClubInvitations(prev =>
      prev.map(inv => inv.id === invitationId ? { ...inv, status: action === 'accept' ? 'accepted' : 'declined' } : inv)
    );
  };

  const filteredInvitations = invitationFilter === 'all'
    ? clubInvitations
    : clubInvitations.filter(inv => inv.status === invitationFilter);

  const invitationCounts = {
    total: clubInvitations.length,
    pending: clubInvitations.filter(inv => inv.status === 'pending').length,
    accepted: clubInvitations.filter(inv => inv.status === 'accepted').length,
    declined: clubInvitations.filter(inv => inv.status === 'declined').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="px-8 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Applications & Invitations</h1>
                  <p className="text-blue-100 mt-1">Track applications and manage exclusive club invitations</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-white/20 text-white px-4 py-2 border border-white/30">
                  <Target className="w-4 h-4 mr-2" />
                  {applications.length} Applications
                </Badge>
                <Button 
                  onClick={() => window.location.href = '/onboarding'}
                  className="bg-white/20 border border-white/30 text-white hover:bg-white/30 backdrop-blur-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Application
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <Tabs defaultValue="applications" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="applications">My Applications</TabsTrigger>
              <TabsTrigger value="invitations">Club Invitations</TabsTrigger>
            </TabsList>

            <TabsContent value="applications" className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-slate-900">{statusCounts.total}</div>
                <div className="text-sm text-slate-600">Total Applications</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-yellow-600">{statusCounts.pending}</div>
                <div className="text-sm text-slate-600">Pending</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-blue-600">{statusCounts.under_review}</div>
                <div className="text-sm text-slate-600">Under Review</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-green-600">{statusCounts.approved}</div>
                <div className="text-sm text-slate-600">Approved</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-red-600">{statusCounts.rejected}</div>
                <div className="text-sm text-slate-600">Rejected</div>
              </CardContent>
            </Card>
          </div>

          {/* Filter Bar */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-700">Filter by status:</span>
                <div className="flex gap-2">
                  {[
                    { value: 'all', label: 'All' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'under_review', label: 'Under Review' },
                    { value: 'approved', label: 'Approved' },
                    { value: 'rejected', label: 'Rejected' }
                  ].map(filter => (
                    <Button
                      key={filter.value}
                      variant={filterStatus === filter.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterStatus(filter.value)}
                    >
                      {filter.label}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Applications List */}
          <div className="space-y-6">
            {filteredApplications.map(application => {
              const StatusIcon = getStatusIcon(application.status);
              return (
                <Card key={application.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-slate-900">{application.clubName}</h3>
                          <div className="flex items-center gap-4 mt-1 text-sm text-slate-600">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {application.clubDetails.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Applied {new Date(application.submittedDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Crown className="w-3 h-3" />
                              {application.membershipTier}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge className={`${getStatusColor(application.status)} px-3 py-1 border font-medium`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {application.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700">Application Progress</span>
                          <span className="text-sm text-slate-600">{application.progress}%</span>
                        </div>
                        <Progress value={application.progress} className="h-2" />
                      </div>
                      <div>
                        <div className="text-sm text-slate-600">Next Step:</div>
                        <div className="font-medium text-slate-900">{application.nextStep}</div>
                      </div>
                    </div>

                    {application.notes && (
                      <div className="bg-slate-50 rounded-lg p-4 mb-4">
                        <div className="text-sm font-medium text-slate-700 mb-1">Latest Update:</div>
                        <div className="text-sm text-slate-600">{application.notes}</div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <span>Expected Response: {application.estimatedResponse}</span>
                        <span>•</span>
                        <span>Last Updated: {new Date(application.lastUpdated).toLocaleDateString()}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Store application data in localStorage for the dashboard
                            localStorage.setItem('selectedApplication', JSON.stringify(application));
                            // Redirect to applicant dashboard
                            window.location.href = '/applicant-dashboard';
                          }}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditApplication(application)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact Club
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {filteredApplications.length === 0 && (
              <div className="space-y-8">
                {filterStatus === 'all' ? (
                  <>
                    {/* Welcome Message for New Applicants */}
                    <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50">
                      <CardContent className="p-8 text-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mx-auto mb-6">
                          <Sparkles className="w-10 h-10 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">Welcome to Your Application Journey!</h2>
                        <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
                          You're about to join the most exclusive club network. Our AI-powered application system will guide you through every step.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                          <div className="text-center p-4">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                              <Brain className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2">AI-Powered Guidance</h3>
                            <p className="text-sm text-slate-600">Our intelligent chatbot helps you craft the perfect application</p>
                          </div>
                          <div className="text-center p-4">
                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                              <Target className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2">Smart Matching</h3>
                            <p className="text-sm text-slate-600">Find clubs that perfectly match your interests and lifestyle</p>
                          </div>
                          <div className="text-center p-4">
                            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
                              <Award className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2">Premium Access</h3>
                            <p className="text-sm text-slate-600">Join exclusive communities of successful professionals</p>
                          </div>
                        </div>
                        <div className="flex gap-4 justify-center">
                          <Button
                            onClick={() => window.location.href = '/onboarding'}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 text-lg"
                          >
                            <Plus className="w-5 h-5 mr-2" />
                            Start Your First Application
                          </Button>
                          <Button
                            onClick={() => window.location.href = '/clubs'}
                            variant="outline"
                            className="px-8 py-3 text-lg"
                          >
                            <Building2 className="w-5 h-5 mr-2" />
                            Discover Clubs First
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Start Guide */}
                    <Card className="border-0 shadow-lg">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Star className="w-5 h-5 text-yellow-500" />
                          Quick Start Guide
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                              1
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900">Discover Your Perfect Clubs</h4>
                              <p className="text-sm text-slate-600">Browse our AI-curated club recommendations based on your interests</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold">
                              2
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900">Complete Your Application</h4>
                              <p className="text-sm text-slate-600">Use our AI chatbot to create compelling, personalized applications</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-bold">
                              3
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900">Track Your Progress</h4>
                              <p className="text-sm text-slate-600">Monitor application status and receive real-time updates</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card className="border-2 border-dashed border-slate-300">
                    <CardContent className="p-12 text-center">
                      <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">No applications found</h3>
                      <p className="text-slate-600 mb-6">
                        No applications with status "{filterStatus.replace('_', ' ')}" found.
                      </p>
                      <Button
                        onClick={() => setFilterStatus('all')}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Show All Applications
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </div>

          {/* Edit Application Dialog */}
          <Dialog open={isEditing} onOpenChange={setIsEditing}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Application</DialogTitle>
                <DialogDescription>
                  Update your application information
                </DialogDescription>
              </DialogHeader>
              {editForm && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>First Name</Label>
                      <Input 
                        value={editForm.applicationData.firstName}
                        onChange={(e) => setEditForm({
                          ...editForm,
                          applicationData: { ...editForm.applicationData, firstName: e.target.value }
                        })}
                      />
                    </div>
                    <div>
                      <Label>Last Name</Label>
                      <Input 
                        value={editForm.applicationData.lastName}
                        onChange={(e) => setEditForm({
                          ...editForm,
                          applicationData: { ...editForm.applicationData, lastName: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input 
                      value={editForm.applicationData.email}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        applicationData: { ...editForm.applicationData, email: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input 
                      value={editForm.applicationData.phone}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        applicationData: { ...editForm.applicationData, phone: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label>Motivation</Label>
                    <Textarea 
                      value={editForm.applicationData.motivation}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        applicationData: { ...editForm.applicationData, motivation: e.target.value }
                      })}
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label>Experience</Label>
                    <Textarea 
                      value={editForm.applicationData.experience}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        applicationData: { ...editForm.applicationData, experience: e.target.value }
                      })}
                      rows={2}
                    />
                  </div>
                  <div>
                    <Label>References</Label>
                    <Textarea 
                      value={editForm.applicationData.references}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        applicationData: { ...editForm.applicationData, references: e.target.value }
                      })}
                      rows={2}
                    />
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Button onClick={handleSaveApplication} className="bg-green-600 hover:bg-green-700 text-white">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Help Section */}
          <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">Need Help with Your Applications?</h3>
                    <p className="text-slate-600">Get AI-powered assistance and tips for improving your applications</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Chat Support
                  </Button>
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Get AI Tips
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
            </TabsContent>

            <TabsContent value="invitations" className="space-y-8">
              {/* Invitation Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-slate-900">{invitationCounts.total}</div>
                    <div className="text-sm text-slate-600">Total Invitations</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-blue-600">{invitationCounts.pending}</div>
                    <div className="text-sm text-slate-600">Pending</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-green-600">{invitationCounts.accepted}</div>
                    <div className="text-sm text-slate-600">Accepted</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-red-600">{invitationCounts.declined}</div>
                    <div className="text-sm text-slate-600">Declined</div>
                  </CardContent>
                </Card>
              </div>

              {/* Invitation Filter Bar */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-slate-700">Filter by status:</span>
                    <div className="flex gap-2">
                      {[
                        { value: 'all', label: 'All' },
                        { value: 'pending', label: 'Pending' },
                        { value: 'accepted', label: 'Accepted' },
                        { value: 'declined', label: 'Declined' }
                      ].map(filter => (
                        <Button
                          key={filter.value}
                          variant={invitationFilter === filter.value ? "default" : "outline"}
                          size="sm"
                          onClick={() => setInvitationFilter(filter.value)}
                        >
                          {filter.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Club Invitations Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredInvitations.map((invitation) => {
                  const isHighPriority = invitation.priority === 'high';
                  return (
                    <Card key={invitation.id} className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${isHighPriority ? 'ring-2 ring-amber-200 bg-gradient-to-br from-amber-50 to-yellow-50' : ''}`}>
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                              <Building2 className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{invitation.clubName}</CardTitle>
                              <p className="text-sm text-slate-600">{invitation.clubDetails.location}</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <Badge className={getPriorityColor(invitation.priority)}>
                              {invitation.priority} priority
                            </Badge>
                            <Badge className={getInvitationStatusColor(invitation.status)}>
                              {invitation.status}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">Invitation Type:</span>
                          <span className="font-medium capitalize">{invitation.invitationType}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">Invited By:</span>
                          <span className="font-medium">{invitation.invitedBy}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">Expires:</span>
                          <span className="font-medium">{new Date(invitation.expiryDate).toLocaleDateString()}</span>
                        </div>

                        {invitation.specialOffer && (
                          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                            <h4 className="font-semibold text-green-900 mb-1">{invitation.specialOffer.title}</h4>
                            <p className="text-sm text-green-800">{invitation.specialOffer.description}</p>
                            {invitation.specialOffer.discountPercent && (
                              <Badge className="mt-2 bg-green-600 text-white">
                                {invitation.specialOffer.discountPercent}% Off
                              </Badge>
                            )}
                          </div>
                        )}

                        <div className="space-y-2">
                          <h4 className="font-semibold text-slate-900">Benefits Included:</h4>
                          <ul className="text-sm text-slate-600 space-y-1">
                            {invitation.benefits.slice(0, 3).map((benefit, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                {benefit}
                              </li>
                            ))}
                            {invitation.benefits.length > 3 && (
                              <li className="text-slate-500">+{invitation.benefits.length - 3} more benefits</li>
                            )}
                          </ul>
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t">
                          <div className="flex gap-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < invitation.clubDetails.rating ? 'text-yellow-400 fill-current' : 'text-slate-300'}`} />
                            ))}
                          </div>
                          <span className="text-sm text-slate-600">•</span>
                          <span className="text-sm text-slate-600">{invitation.clubDetails.memberCount} members</span>
                          <span className="text-sm text-slate-600">•</span>
                          <span className="text-sm text-slate-600">Est. {invitation.clubDetails.founded}</span>
                        </div>

                        {invitation.status === 'pending' && (
                          <div className="flex gap-3 pt-4 border-t">
                            <Button
                              onClick={() => handleInvitationAction(invitation.id, 'accept')}
                              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Accept
                            </Button>
                            <Button
                              onClick={() => handleInvitationAction(invitation.id, 'decline')}
                              variant="outline"
                              className="flex-1"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Decline
                            </Button>
                            <Button
                              onClick={() => setSelectedInvitation(invitation)}
                              variant="outline"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {filteredInvitations.length === 0 && (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-12 text-center">
                    <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No Invitations Found</h3>
                    <p className="text-slate-600">You don't have any club invitations at the moment.</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
