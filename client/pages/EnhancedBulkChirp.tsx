import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  MessageSquare,
  Users,
  Send,
  Sparkles,
  Calendar,
  Gift,
  Heart,
  Crown,
  Star,
  Filter,
  Search,
  Mail,
  Smartphone,
  MessageCircle,
  Brain,
  Wand2,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Target,
  Zap,
  Globe,
  Settings,
  Download,
  Upload,
  Plus,
  Edit,
  Trash2,
  Copy,
  Share2,
  Loader2,
  RefreshCw,
} from "lucide-react";

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: string;
  birthday?: string;
  anniversary?: string;
  joinDate: string;
  interests: string[];
  preferences: {
    communication: "email" | "sms" | "whatsapp" | "all";
    frequency: "daily" | "weekly" | "monthly";
    types: string[];
  };
  recentActivity: string[];
  spendingCategory: "high" | "medium" | "low";
  engagementLevel: "high" | "medium" | "low";
  avatar: string;
  lastVisit: string;
  favoriteServices: string[];
}

interface Campaign {
  id: string;
  name: string;
  type: "birthday" | "anniversary" | "event" | "promotion" | "announcement" | "custom";
  status: "draft" | "scheduled" | "sending" | "sent" | "failed";
  recipients: string[];
  channels: ("email" | "sms" | "whatsapp")[];
  message: {
    subject?: string;
    content: string;
    personalization: boolean;
  };
  scheduledDate?: string;
  sentDate?: string;
  statistics: {
    sent: number;
    delivered: number;
    opened: number;
    clicked: number;
    responses: number;
  };
  createdAt: string;
}

const mockMembers: Member[] = [
  {
    id: "1",
    name: "Alexander Pemberton III",
    email: "alexander@pemberton.estate",
    phone: "+1 (555) 987-6543",
    tier: "Platinum Elite",
    birthday: "2024-01-25",
    anniversary: "2024-01-30",
    joinDate: "2019-06-01",
    interests: ["Golf", "Wine Tasting", "Fine Dining", "Tennis"],
    preferences: {
      communication: "email",
      frequency: "weekly",
      types: ["events", "promotions", "newsletters"]
    },
    recentActivity: ["Golf round", "Wine tasting", "Spa appointment"],
    spendingCategory: "high",
    engagementLevel: "high",
    avatar: "AP",
    lastVisit: "2024-01-20",
    favoriteServices: ["Golf Course", "Wine Cellar", "Private Dining"]
  },
  {
    id: "2",
    name: "Victoria Ashworth",
    email: "victoria.ashworth@gmail.com",
    phone: "+1 (555) 456-7890",
    tier: "Gold Preferred",
    birthday: "2024-01-28",
    anniversary: "2024-02-14",
    joinDate: "2020-09-12",
    interests: ["Spa & Wellness", "Art Exhibitions", "Networking"],
    preferences: {
      communication: "all",
      frequency: "weekly",
      types: ["events", "wellness", "social"]
    },
    recentActivity: ["Spa treatment", "Business lunch", "Art gallery event"],
    spendingCategory: "medium",
    engagementLevel: "high",
    avatar: "VA",
    lastVisit: "2024-01-19",
    favoriteServices: ["Spa", "Business Center", "Art Gallery"]
  }
];

const aiMessageTemplates = {
  birthday: {
    email: {
      subject: "🎂 Happy Birthday from [CLUB_NAME]!",
      content: `Dear [MEMBER_NAME],

🎉 Wishing you a wonderful birthday from all of us at [CLUB_NAME]!

As one of our valued [TIER] members, we want to make your special day even more memorable. We've prepared a special birthday gift for you:

🎁 Complimentary [FAVORITE_SERVICE] experience
🍷 Welcome drink at [FAVORITE_DINING]
⭐ Exclusive birthday member privileges

Your favorite activities include [INTERESTS], so we've also reserved priority access to [RELEVANT_ACTIVITIES] throughout your birthday week.

Celebrate with us and create lasting memories!

Warmest birthday wishes,
The [CLUB_NAME] Team`
    },
    sms: "🎂 Happy Birthday [MEMBER_NAME]! Your [CLUB_NAME] family wishes you joy and celebration. Enjoy your complimentary [FAVORITE_SERVICE] - it's our gift to you! 🎁",
    whatsapp: "🎉 Happy Birthday [MEMBER_NAME]! 🎂\n\nYour [CLUB_NAME] family is celebrating with you today! We've prepared something special:\n\n🎁 Complimentary [FAVORITE_SERVICE]\n🍷 Birthday welcome drink\n⭐ VIP treatment all week\n\nLet's make this birthday unforgettable! 🌟"
  },
  anniversary: {
    email: {
      subject: "💕 Celebrating Your [YEARS] Years with [CLUB_NAME]!",
      content: `Dear [MEMBER_NAME],

💖 Today marks a very special milestone - your [YEARS] year anniversary with [CLUB_NAME]!

Your journey as a [TIER] member has been remarkable, and we're honored to have been part of your story. From your first visit to [FIRST_ACTIVITY] to your recent [RECENT_ACTIVITY], every moment has enriched our community.

To celebrate this special anniversary:
🥂 Complimentary anniversary dinner for two
💐 Exclusive anniversary gift package
📸 Professional anniversary photo session
🎊 Special recognition at our next member event

Your favorite experiences with us include [INTERESTS], and we look forward to creating many more memorable moments together.

Here's to many more years of exceptional experiences!

With heartfelt appreciation,
The [CLUB_NAME] Team`
    },
    sms: "💕 Happy [YEARS] Year Anniversary [MEMBER_NAME]! Thank you for being an amazing [TIER] member. Enjoy your complimentary anniversary dinner! 🥂",
    whatsapp: "💖 [YEARS] Years Strong! 🎊\n\nDear [MEMBER_NAME], celebrating your incredible journey with [CLUB_NAME]!\n\n🥂 Complimentary anniversary dinner\n💐 Special gift package\n📸 Professional photo session\n\nThank you for being part of our family! 💕"
  },
  event: {
    email: {
      subject: "🌟 Exclusive [EVENT_TYPE] Event - Just for You!",
      content: `Dear [MEMBER_NAME],

✨ You're personally invited to an exclusive [EVENT_TYPE] event designed for our distinguished [TIER] members!

Based on your interests in [INTERESTS], we believe you'll love this special experience:

📅 Date: [EVENT_DATE]
⏰ Time: [EVENT_TIME]
📍 Location: [VENUE]
👥 Limited to [GUEST_COUNT] select members

What to expect:
🎯 [ACTIVITY_1] tailored to your preferences
🍷 Premium refreshments and networking
🎁 Exclusive member benefits and surprises
📞 Personal concierge service

Your recent activities like [RECENT_ACTIVITY] show your appreciation for quality experiences, and this event promises to exceed expectations.

Reserve your spot today - spaces are filling quickly!

Looking forward to seeing you there,
The [CLUB_NAME] Events Team`
    },
    sms: "🌟 Exclusive [EVENT_TYPE] event on [EVENT_DATE] just for [TIER] members like you! Perfect for your [INTERESTS] passion. RSVP now! 🎯",
    whatsapp: "✨ VIP Invitation! ✨\n\n[MEMBER_NAME], you're invited to our exclusive [EVENT_TYPE] event!\n\n📅 [EVENT_DATE] at [EVENT_TIME]\n🎯 Perfect for your [INTERESTS]\n👥 Limited [TIER] member experience\n\nThis is tailored just for you! RSVP? 🌟"
  }
};

export default function EnhancedBulkChirp() {
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [currentCampaign, setCurrentCampaign] = useState<Partial<Campaign>>({
    type: "custom",
    channels: ["email"],
    message: { content: "", personalization: true },
    recipients: []
  });
  const [showCampaignBuilder, setShowCampaignBuilder] = useState(false);
  const [isGeneratingMessage, setIsGeneratingMessage] = useState(false);
  const [activeTab, setActiveTab] = useState("compose");
  const [messageVariations, setMessageVariations] = useState<string[]>([]);
  const [currentVariationIndex, setCurrentVariationIndex] = useState(0);

  // Auto-populate AI message on page load
  useEffect(() => {
    const autoGenerateMessage = async () => {
      if (members.length > 0) {
        const firstMember = members[0];
        const defaultMessage = await generateAIMessage("event", firstMember);
        setCurrentCampaign(prev => ({
          ...prev,
          message: {
            ...prev.message,
            content: defaultMessage
          }
        }));
      }
    };

    autoGenerateMessage();
  }, []);

  // Generate multiple message variations
  const generateMessageVariations = async (type: string, member: Member) => {
    const variations = [];
    const templates = [
      { tone: "friendly", style: "casual" },
      { tone: "professional", style: "formal" },
      { tone: "enthusiastic", style: "exciting" },
      { tone: "warm", style: "personal" },
      { tone: "sophisticated", style: "elegant" }
    ];

    for (let i = 0; i < 3; i++) {
      const template = templates[i];
      const variation = await generateAIMessageWithStyle(type, member, template);
      variations.push(variation);
    }

    setMessageVariations(variations);
    return variations;
  };

  const generateAIMessageWithStyle = async (type: string, member: Member, style: any) => {
    // Enhanced AI generation with style variations
    const baseTemplate = aiMessageTemplates[type as keyof typeof aiMessageTemplates];
    if (!baseTemplate) return "Custom message template not found.";

    const channel = currentCampaign.channels?.[0] || "email";
    let message = baseTemplate[channel as keyof typeof baseTemplate];

    if (typeof message === "object" && "content" in message) {
      message = message.content;
    }

    // Style-based message variations
    let styledMessage = message as string;

    if (style.tone === "enthusiastic") {
      styledMessage = styledMessage.replace(/!/g, "! 🎉").replace(/\./g, "! ✨");
    } else if (style.tone === "sophisticated") {
      styledMessage = styledMessage.replace(/awesome/gi, "exceptional").replace(/great/gi, "distinguished");
    } else if (style.tone === "warm") {
      styledMessage = "We're delighted to reach out to you personally, " + styledMessage;
    }

    // Personalization with enhanced tokens
    styledMessage = styledMessage
      .replace(/\[MEMBER_NAME\]/g, member.name)
      .replace(/\[CLUB_NAME\]/g, "Windstar Club")
      .replace(/\[TIER\]/g, member.tier)
      .replace(/\[INTERESTS\]/g, member.interests.slice(0, 2).join(" and "))
      .replace(/\[RECENT_ACTIVITY\]/g, member.recentActivity[0] || "recent visit")
      .replace(/\[FAVORITE_SERVICE\]/g, member.favoriteServices[0] || "spa treatment")
      .replace(/\[FAVORITE_DINING\]/g, "our signature restaurant")
      .replace(/\[YEARS\]/g, "5")
      .replace(/\[EVENT_TYPE\]/g, "Wine Tasting")
      .replace(/\[EVENT_DATE\]/g, "February 15th")
      .replace(/\[EVENT_TIME\]/g, "7:00 PM")
      .replace(/\[VENUE\]/g, "Grand Ballroom")
      .replace(/\[GUEST_COUNT\]/g, "50")
      .replace(/\[ACTIVITY_1\]/g, "Expert-led wine tasting")
      .replace(/\[FIRST_ACTIVITY\]/g, "golf lesson")
      .replace(/\[RELEVANT_ACTIVITIES\]/g, member.interests.join(", "));

    return styledMessage;
  };

  // Filter members based on criteria
  const filteredMembers = useMemo(() => {
    let filtered = members;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(member =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.interests.some(interest => 
          interest.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Type filter
    switch (filterType) {
      case "birthday_7days":
        filtered = filtered.filter(member => {
          if (!member.birthday) return false;
          const today = new Date();
          const birthday = new Date(member.birthday);
          const diffTime = birthday.getTime() - today.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return diffDays >= 0 && diffDays <= 7;
        });
        break;
      case "anniversary_7days":
        filtered = filtered.filter(member => {
          if (!member.anniversary) return false;
          const today = new Date();
          const anniversary = new Date(member.anniversary);
          const diffTime = anniversary.getTime() - today.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return diffDays >= 0 && diffDays <= 7;
        });
        break;
      case "high_spenders":
        filtered = filtered.filter(member => member.spendingCategory === "high");
        break;
      case "high_engagement":
        filtered = filtered.filter(member => member.engagementLevel === "high");
        break;
      case "platinum":
        filtered = filtered.filter(member => member.tier === "Platinum Elite");
        break;
      case "gold":
        filtered = filtered.filter(member => member.tier === "Gold Preferred");
        break;
      default:
        break;
    }

    return filtered;
  }, [members, searchTerm, filterType]);

  const handleMemberSelection = (memberId: string, selected: boolean) => {
    if (selected) {
      setSelectedMembers(prev => [...prev, memberId]);
    } else {
      setSelectedMembers(prev => prev.filter(id => id !== memberId));
    }
  };

  const selectAllFilteredMembers = () => {
    const allIds = filteredMembers.map(m => m.id);
    setSelectedMembers(allIds);
  };

  const clearSelection = () => {
    setSelectedMembers([]);
  };

  const generateAIMessage = async (type: string, member: Member) => {
    setIsGeneratingMessage(true);

    // Simulate AI generation with realistic delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const template = aiMessageTemplates[type as keyof typeof aiMessageTemplates];
    if (!template) {
      setIsGeneratingMessage(false);
      return "Custom message template not found.";
    }

    const channel = currentCampaign.channels?.[0] || "email";
    let message = template[channel as keyof typeof template];

    if (typeof message === "object" && "content" in message) {
      message = message.content;
    }

    // Enhanced personalization with more tokens
    const personalizedMessage = (message as string)
      .replace(/\[MEMBER_NAME\]/g, member.name)
      .replace(/\[CLUB_NAME\]/g, "Windstar Club")
      .replace(/\[TIER\]/g, member.tier)
      .replace(/\[INTERESTS\]/g, member.interests.slice(0, 2).join(" and "))
      .replace(/\[RECENT_ACTIVITY\]/g, member.recentActivity[0] || "recent visit")
      .replace(/\[FAVORITE_SERVICE\]/g, member.favoriteServices[0] || "spa treatment")
      .replace(/\[FAVORITE_DINING\]/g, "our signature restaurant")
      .replace(/\[YEARS\]/g, "5")
      .replace(/\[EVENT_TYPE\]/g, "Wine Tasting")
      .replace(/\[EVENT_DATE\]/g, "February 15th")
      .replace(/\[EVENT_TIME\]/g, "7:00 PM")
      .replace(/\[VENUE\]/g, "Grand Ballroom")
      .replace(/\[GUEST_COUNT\]/g, "50")
      .replace(/\[ACTIVITY_1\]/g, "Expert-led wine tasting")
      .replace(/\[FIRST_ACTIVITY\]/g, "golf lesson")
      .replace(/\[RELEVANT_ACTIVITIES\]/g, member.interests.join(", "));

    setIsGeneratingMessage(false);
    return personalizedMessage;
  };

  const handleGeneratePersonalizedMessages = async () => {
    setIsGeneratingMessage(true);

    // Use first member or selected member for generation
    const targetMember = selectedMembers.length > 0
      ? members.find(m => m.id === selectedMembers[0])
      : members[0];

    if (!targetMember) {
      setIsGeneratingMessage(false);
      return;
    }

    // Generate multiple variations
    const variations = await generateMessageVariations(currentCampaign.type || "event", targetMember);

    // Set the first variation as the current message
    if (variations.length > 0) {
      setCurrentCampaign(prev => ({
        ...prev,
        message: {
          ...prev.message,
          content: variations[0]
        }
      }));
      setCurrentVariationIndex(0);
    }

    setIsGeneratingMessage(false);
  };

  const handleNextVariation = () => {
    if (messageVariations.length > 0) {
      const nextIndex = (currentVariationIndex + 1) % messageVariations.length;
      setCurrentVariationIndex(nextIndex);
      setCurrentCampaign(prev => ({
        ...prev,
        message: {
          ...prev.message,
          content: messageVariations[nextIndex]
        }
      }));
    }
  };

  const sendCampaign = async () => {
    if (selectedMembers.length === 0 || !currentCampaign.message?.content) {
      alert("Please select members and write a message");
      return;
    }

    const newCampaign: Campaign = {
      id: `campaign_${Date.now()}`,
      name: currentCampaign.name || `Campaign ${Date.now()}`,
      type: currentCampaign.type as any || "custom",
      status: "sending",
      recipients: selectedMembers,
      channels: currentCampaign.channels || ["email"],
      message: currentCampaign.message as any,
      sentDate: new Date().toISOString(),
      statistics: {
        sent: selectedMembers.length,
        delivered: 0,
        opened: 0,
        clicked: 0,
        responses: 0
      },
      createdAt: new Date().toISOString()
    };

    setCampaigns(prev => [newCampaign, ...prev]);
    
    // Simulate sending
    setTimeout(() => {
      setCampaigns(prev => prev.map(c => 
        c.id === newCampaign.id 
          ? { ...c, status: "sent", statistics: { ...c.statistics, delivered: selectedMembers.length } }
          : c
      ));
    }, 3000);

    // Reset form
    setCurrentCampaign({
      type: "custom",
      channels: ["email"],
      message: { content: "", personalization: true },
      recipients: []
    });
    setSelectedMembers([]);
    setShowCampaignBuilder(false);
    setActiveTab("campaigns");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 shadow-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-blue-500/30 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 px-12 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-2xl">
                    <MessageSquare className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                      Bulk Chirp Intelligence
                    </h1>
                    <p className="text-xl text-blue-100">
                      AI-Powered Member Communication & Engagement Platform
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-blue-200">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    <span className="text-sm font-medium">AI Message Generation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    <span className="text-sm font-medium">Smart Targeting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    <span className="text-sm font-medium">Advanced Analytics</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
                  onClick={() => setActiveTab("analytics")}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
                <Button 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white shadow-lg"
                  onClick={() => {
                    setShowCampaignBuilder(true);
                    setActiveTab("compose");
                  }}
                >
                  <Wand2 className="w-4 h-4 mr-2" />
                  Create AI Campaign
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="compose" className="flex items-center gap-2">
              <Wand2 className="w-4 h-4" />
              Compose
            </TabsTrigger>
            <TabsTrigger value="members" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Smart Targeting
            </TabsTrigger>
            <TabsTrigger value="campaigns" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Campaigns
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Compose Tab */}
          <TabsContent value="compose" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-6 h-6 text-purple-600" />
                  AI-Powered Campaign Builder
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Campaign Type Selection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { type: "birthday", icon: Gift, label: "Birthday Celebrations", desc: "Personalized birthday wishes" },
                    { type: "anniversary", icon: Heart, label: "Membership Anniversaries", desc: "Celebrate member milestones" },
                    { type: "event", icon: Calendar, label: "Event Invitations", desc: "Exclusive member events" }
                  ].map((campaign) => {
                    const Icon = campaign.icon;
                    return (
                      <Card 
                        key={campaign.type}
                        className={`cursor-pointer transition-all ${
                          currentCampaign.type === campaign.type 
                            ? "ring-2 ring-purple-500 bg-purple-50" 
                            : "hover:shadow-lg"
                        }`}
                        onClick={() => setCurrentCampaign(prev => ({ ...prev, type: campaign.type as any }))}
                      >
                        <CardContent className="p-4 text-center">
                          <Icon className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                          <h3 className="font-semibold">{campaign.label}</h3>
                          <p className="text-sm text-slate-600">{campaign.desc}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                {/* Channel Selection */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-3 block">Communication Channels</label>
                  <div className="flex gap-4">
                    {[
                      { id: "email", icon: Mail, label: "Email" },
                      { id: "sms", icon: Smartphone, label: "SMS" },
                      { id: "whatsapp", icon: MessageCircle, label: "WhatsApp" }
                    ].map((channel) => {
                      const Icon = channel.icon;
                      return (
                        <div key={channel.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={channel.id}
                            checked={currentCampaign.channels?.includes(channel.id as any)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setCurrentCampaign(prev => ({
                                  ...prev,
                                  channels: [...(prev.channels || []), channel.id as any]
                                }));
                              } else {
                                setCurrentCampaign(prev => ({
                                  ...prev,
                                  channels: prev.channels?.filter(c => c !== channel.id) || []
                                }));
                              }
                            }}
                          />
                          <label htmlFor={channel.id} className="flex items-center gap-2 cursor-pointer">
                            <Icon className="w-4 h-4" />
                            {channel.label}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* AI Message Generation */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">Message Content</label>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleGeneratePersonalizedMessages}
                        disabled={isGeneratingMessage}
                        variant="outline"
                        className="text-purple-600 border-purple-300 hover:bg-purple-50"
                      >
                        {isGeneratingMessage ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Sparkles className="w-4 h-4 mr-2" />
                        )}
                        Generate AI Message
                      </Button>
                      {messageVariations.length > 1 && (
                        <Button
                          onClick={handleNextVariation}
                          variant="outline"
                          className="text-blue-600 border-blue-300 hover:bg-blue-50"
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Next Variation ({currentVariationIndex + 1}/{messageVariations.length})
                        </Button>
                      )}
                    </div>
                  </div>
                  <Textarea
                    value={currentCampaign.message?.content || ""}
                    onChange={(e) => setCurrentCampaign(prev => ({
                      ...prev,
                      message: { ...prev.message, content: e.target.value }
                    }))}
                    placeholder="Your AI-generated personalized message will appear here..."
                    rows={8}
                    className="resize-none"
                  />
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="personalization"
                      checked={currentCampaign.message?.personalization}
                      onCheckedChange={(checked) => setCurrentCampaign(prev => ({
                        ...prev,
                        message: { ...prev.message, personalization: checked as boolean }
                      }))}
                    />
                    <label htmlFor="personalization" className="text-sm">
                      Enable AI personalization for each member
                    </label>
                  </div>
                </div>

                {/* Selected Members Summary */}
                {selectedMembers.length > 0 && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">
                      Campaign Recipients ({selectedMembers.length} members)
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedMembers.slice(0, 5).map(id => {
                        const member = members.find(m => m.id === id);
                        return member ? (
                          <Badge key={id} variant="outline" className="bg-white">
                            {member.name}
                          </Badge>
                        ) : null;
                      })}
                      {selectedMembers.length > 5 && (
                        <Badge variant="outline" className="bg-white">
                          +{selectedMembers.length - 5} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                {/* Send Campaign */}
                <div className="flex gap-4">
                  <Button
                    onClick={sendCampaign}
                    disabled={selectedMembers.length === 0 || !currentCampaign.message?.content}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Campaign to {selectedMembers.length} Members
                  </Button>
                  <Button variant="outline">
                    <Clock className="w-4 h-4 mr-2" />
                    Schedule for Later
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Smart Targeting Tab */}
          <TabsContent value="members" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-6 h-6 text-blue-600" />
                  Smart Member Targeting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Filters and Search */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search members..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Members</SelectItem>
                      <SelectItem value="birthday_7days">🎂 Birthdays (Next 7 Days)</SelectItem>
                      <SelectItem value="anniversary_7days">💕 Anniversaries (Next 7 Days)</SelectItem>
                      <SelectItem value="high_spenders">💰 High Spenders</SelectItem>
                      <SelectItem value="high_engagement">⭐ High Engagement</SelectItem>
                      <SelectItem value="platinum">👑 Platinum Members</SelectItem>
                      <SelectItem value="gold">🥇 Gold Members</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={selectAllFilteredMembers}
                    variant="outline"
                    disabled={filteredMembers.length === 0}
                  >
                    Select All ({filteredMembers.length})
                  </Button>
                  <Button
                    onClick={clearSelection}
                    variant="outline"
                    disabled={selectedMembers.length === 0}
                  >
                    Clear Selection
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Gift className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <div className="text-2xl font-bold">
                        {members.filter(m => {
                          if (!m.birthday) return false;
                          const today = new Date();
                          const birthday = new Date(m.birthday);
                          const diffTime = birthday.getTime() - today.getTime();
                          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                          return diffDays >= 0 && diffDays <= 7;
                        }).length}
                      </div>
                      <div className="text-sm text-slate-600">Birthdays This Week</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Heart className="w-8 h-8 mx-auto mb-2 text-red-600" />
                      <div className="text-2xl font-bold">
                        {members.filter(m => {
                          if (!m.anniversary) return false;
                          const today = new Date();
                          const anniversary = new Date(m.anniversary);
                          const diffTime = anniversary.getTime() - today.getTime();
                          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                          return diffDays >= 0 && diffDays <= 7;
                        }).length}
                      </div>
                      <div className="text-sm text-slate-600">Anniversaries This Week</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Crown className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                      <div className="text-2xl font-bold">
                        {members.filter(m => m.engagementLevel === "high").length}
                      </div>
                      <div className="text-sm text-slate-600">High Engagement</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Star className="w-8 h-8 mx-auto mb-2 text-amber-600" />
                      <div className="text-2xl font-bold">{selectedMembers.length}</div>
                      <div className="text-sm text-slate-600">Selected Members</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Members List */}
                <div className="space-y-4">
                  {filteredMembers.map((member) => (
                    <Card key={member.id} className="hover:shadow-lg transition-all">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Checkbox
                              checked={selectedMembers.includes(member.id)}
                              onCheckedChange={(checked) => handleMemberSelection(member.id, checked as boolean)}
                            />
                            <Avatar className="w-12 h-12">
                              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                                {member.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold">{member.name}</h3>
                              <p className="text-sm text-slate-600">{member.email}</p>
                              <div className="flex gap-1 mt-1">
                                <Badge className="text-xs">{member.tier}</Badge>
                                <Badge variant="outline" className="text-xs">
                                  {member.engagementLevel} engagement
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex gap-2 mb-2">
                              {member.birthday && (
                                <Badge className="bg-green-100 text-green-800 text-xs">
                                  🎂 {new Date(member.birthday).toLocaleDateString()}
                                </Badge>
                              )}
                              {member.anniversary && (
                                <Badge className="bg-red-100 text-red-800 text-xs">
                                  💕 {new Date(member.anniversary).toLocaleDateString()}
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-slate-600">
                              Interests: {member.interests.slice(0, 2).join(", ")}
                            </div>
                            <div className="text-xs text-slate-500">
                              Last visit: {new Date(member.lastVisit).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-green-600" />
                  Campaign History & Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                {campaigns.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="w-16 h-16 mx-auto mb-4 text-slate-400" />
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">No campaigns yet</h3>
                    <p className="text-slate-600 mb-4">Create your first AI-powered campaign to get started</p>
                    <Button
                      onClick={() => setActiveTab("compose")}
                      className="bg-gradient-to-r from-purple-600 to-blue-600"
                    >
                      <Wand2 className="w-4 h-4 mr-2" />
                      Create Campaign
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {campaigns.map((campaign) => (
                      <Card key={campaign.id} className="border border-slate-200">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold">{campaign.name}</h3>
                              <div className="flex items-center gap-4 mt-1">
                                <Badge className="capitalize">{campaign.type}</Badge>
                                <Badge 
                                  className={`capitalize ${
                                    campaign.status === "sent" ? "bg-green-100 text-green-800" :
                                    campaign.status === "sending" ? "bg-blue-100 text-blue-800" :
                                    campaign.status === "failed" ? "bg-red-100 text-red-800" :
                                    "bg-gray-100 text-gray-800"
                                  }`}
                                >
                                  {campaign.status}
                                </Badge>
                                <span className="text-sm text-slate-600">
                                  {campaign.channels.join(", ")}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm text-slate-600">
                                Sent to {campaign.recipients.length} members
                              </div>
                              <div className="text-xs text-slate-500">
                                {new Date(campaign.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-blue-600">{campaign.statistics.sent}</div>
                              <div className="text-xs text-slate-600">Sent</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-600">{campaign.statistics.delivered}</div>
                              <div className="text-xs text-slate-600">Delivered</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-purple-600">{campaign.statistics.opened}</div>
                              <div className="text-xs text-slate-600">Opened</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-orange-600">{campaign.statistics.clicked}</div>
                              <div className="text-xs text-slate-600">Clicked</div>
                            </div>
                            <div className="text-center">
                              <div className="text-2xl font-bold text-red-600">{campaign.statistics.responses}</div>
                              <div className="text-xs text-slate-600">Responses</div>
                            </div>
                          </div>

                          <div className="bg-slate-50 p-3 rounded text-sm">
                            <strong>Message Preview:</strong>
                            <p className="mt-1 text-slate-700 line-clamp-2">
                              {campaign.message.content.substring(0, 200)}...
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <Send className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                  <div className="text-3xl font-bold text-slate-900">
                    {campaigns.reduce((acc, c) => acc + c.statistics.sent, 0)}
                  </div>
                  <div className="text-slate-600">Total Messages Sent</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Eye className="w-12 h-12 mx-auto mb-4 text-green-600" />
                  <div className="text-3xl font-bold text-slate-900">
                    {campaigns.reduce((acc, c) => acc + c.statistics.opened, 0)}
                  </div>
                  <div className="text-slate-600">Messages Opened</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <Target className="w-12 h-12 mx-auto mb-4 text-purple-600" />
                  <div className="text-3xl font-bold text-slate-900">
                    {campaigns.length > 0 
                      ? Math.round((campaigns.reduce((acc, c) => acc + c.statistics.opened, 0) / campaigns.reduce((acc, c) => acc + c.statistics.sent, 0)) * 100)
                      : 0
                    }%
                  </div>
                  <div className="text-slate-600">Average Open Rate</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-slate-500">
                  📊 Advanced analytics dashboard coming soon with detailed insights, engagement trends, and ROI metrics.
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
