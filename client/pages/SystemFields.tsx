import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Settings,
  Plus,
  Edit,
  Trash2,
  Save,
  Eye,
  EyeOff,
  Copy,
  Move,
  AlertCircle,
  CheckCircle,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Building,
  Briefcase,
  DollarSign,
  FileText,
  Image,
  Star,
  Heart,
  Crown,
  Users,
  Globe,
  Home,
  Car,
  GraduationCap,
  Trophy,
  Target,
  Zap,
} from "lucide-react";

interface SystemField {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "phone" | "select" | "multiselect" | "textarea" | "date" | "number" | "file" | "address" | "url";
  category: "personal" | "professional" | "financial" | "club" | "preferences" | "social" | "documents";
  isRequired: boolean;
  isActive: boolean;
  placeholder?: string;
  description?: string;
  options?: string[];
  validation?: string;
  order: number;
  usedByClubs: number;
  icon: any;
}

const defaultSystemFields: SystemField[] = [
  // Personal Information
  { 
    id: "firstName", 
    name: "firstName", 
    label: "First Name", 
    type: "text", 
    category: "personal", 
    isRequired: true, 
    isActive: true, 
    placeholder: "Enter your first name",
    description: "Legal first name as it appears on official documents",
    order: 1, 
    usedByClubs: 25,
    icon: User
  },
  { 
    id: "lastName", 
    name: "lastName", 
    label: "Last Name", 
    type: "text", 
    category: "personal", 
    isRequired: true, 
    isActive: true, 
    placeholder: "Enter your last name",
    description: "Legal last name as it appears on official documents",
    order: 2, 
    usedByClubs: 25,
    icon: User
  },
  { 
    id: "email", 
    name: "email", 
    label: "Email Address", 
    type: "email", 
    category: "personal", 
    isRequired: true, 
    isActive: true, 
    placeholder: "your.email@example.com",
    description: "Primary email address for communication",
    validation: "email",
    order: 3, 
    usedByClubs: 25,
    icon: Mail
  },
  { 
    id: "phone", 
    name: "phone", 
    label: "Phone Number", 
    type: "phone", 
    category: "personal", 
    isRequired: true, 
    isActive: true, 
    placeholder: "+1 (555) 123-4567",
    description: "Primary contact phone number",
    validation: "phone",
    order: 4, 
    usedByClubs: 25,
    icon: Phone
  },
  { 
    id: "dateOfBirth", 
    name: "dateOfBirth", 
    label: "Date of Birth", 
    type: "date", 
    category: "personal", 
    isRequired: true, 
    isActive: true,
    description: "Date of birth for age verification",
    order: 5, 
    usedByClubs: 22,
    icon: Calendar
  },
  { 
    id: "address", 
    name: "address", 
    label: "Home Address", 
    type: "address", 
    category: "personal", 
    isRequired: true, 
    isActive: true, 
    placeholder: "123 Main St, City, State, ZIP",
    description: "Primary residential address",
    order: 6, 
    usedByClubs: 24,
    icon: Home
  },
  
  // Professional Information
  { 
    id: "occupation", 
    name: "occupation", 
    label: "Occupation", 
    type: "text", 
    category: "professional", 
    isRequired: true, 
    isActive: true, 
    placeholder: "Your job title",
    description: "Current job title or profession",
    order: 7, 
    usedByClubs: 20,
    icon: Briefcase
  },
  { 
    id: "employer", 
    name: "employer", 
    label: "Employer", 
    type: "text", 
    category: "professional", 
    isRequired: false, 
    isActive: true, 
    placeholder: "Company name",
    description: "Current employer or company name",
    order: 8, 
    usedByClubs: 18,
    icon: Building
  },
  { 
    id: "industry", 
    name: "industry", 
    label: "Industry", 
    type: "select", 
    category: "professional", 
    isRequired: false, 
    isActive: true,
    description: "Primary industry sector",
    options: ["Technology", "Finance", "Healthcare", "Legal", "Real Estate", "Entertainment", "Education", "Manufacturing", "Consulting", "Other"],
    order: 9, 
    usedByClubs: 16,
    icon: Target
  },
  { 
    id: "education", 
    name: "education", 
    label: "Education Level", 
    type: "select", 
    category: "professional", 
    isRequired: false, 
    isActive: true,
    description: "Highest level of education completed",
    options: ["High School", "Bachelor's Degree", "Master's Degree", "PhD", "Professional Degree", "Other"],
    order: 10, 
    usedByClubs: 15,
    icon: GraduationCap
  },

  // Club & Preferences
  { 
    id: "membershipTier", 
    name: "membershipTier", 
    label: "Preferred Membership Tier", 
    type: "select", 
    category: "club", 
    isRequired: true, 
    isActive: true,
    description: "Desired membership level",
    options: ["Platinum Elite", "Gold Preferred", "Silver Club", "Basic"],
    order: 11, 
    usedByClubs: 25,
    icon: Crown
  },
  { 
    id: "interests", 
    name: "interests", 
    label: "Interests & Hobbies", 
    type: "multiselect", 
    category: "preferences", 
    isRequired: false, 
    isActive: true,
    description: "Select your interests and hobbies",
    options: ["Golf", "Tennis", "Swimming", "Fitness", "Dining", "Wine", "Art", "Music", "Travel", "Business Networking", "Social Events"],
    order: 12, 
    usedByClubs: 23,
    icon: Heart
  },
  { 
    id: "motivation", 
    name: "motivation", 
    label: "Why do you want to join?", 
    type: "textarea", 
    category: "club", 
    isRequired: true, 
    isActive: true, 
    placeholder: "Please tell us why you're interested in joining our club...",
    description: "Brief explanation of your interest in club membership",
    order: 13, 
    usedByClubs: 22,
    icon: Star
  },

  // Financial Information
  { 
    id: "incomeRange", 
    name: "incomeRange", 
    label: "Annual Income Range", 
    type: "select", 
    category: "financial", 
    isRequired: false, 
    isActive: true,
    description: "Annual household income range",
    options: ["Under $100K", "$100K - $250K", "$250K - $500K", "$500K - $1M", "Over $1M", "Prefer not to say"],
    order: 14, 
    usedByClubs: 12,
    icon: DollarSign
  },

  // Documents
  { 
    id: "profilePhoto", 
    name: "profilePhoto", 
    label: "Profile Photo", 
    type: "file", 
    category: "documents", 
    isRequired: false, 
    isActive: true,
    description: "Professional headshot photo",
    order: 15, 
    usedByClubs: 20,
    icon: Image
  },
  { 
    id: "resume", 
    name: "resume", 
    label: "Resume/CV", 
    type: "file", 
    category: "documents", 
    isRequired: false, 
    isActive: true,
    description: "Upload your resume or CV",
    order: 16, 
    usedByClubs: 8,
    icon: FileText
  },
];

const categories = [
  { id: "personal", name: "Personal Information", icon: User, color: "blue" },
  { id: "professional", name: "Professional Background", icon: Briefcase, color: "purple" },
  { id: "financial", name: "Financial Information", icon: DollarSign, color: "green" },
  { id: "club", name: "Club Membership", icon: Crown, color: "amber" },
  { id: "preferences", name: "Interests & Preferences", icon: Heart, color: "pink" },
  { id: "social", name: "Family & Social", icon: Users, color: "indigo" },
  { id: "documents", name: "Documentation", icon: FileText, color: "slate" },
];

export default function SystemFields() {
  const [fields, setFields] = useState<SystemField[]>(defaultSystemFields);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingField, setEditingField] = useState<SystemField | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFields = fields.filter(field => {
    const matchesCategory = selectedCategory === "all" || field.category === selectedCategory;
    const matchesSearch = field.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         field.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleEditField = (field: SystemField) => {
    setEditingField(field);
    setIsEditDialogOpen(true);
  };

  const handleSaveField = () => {
    if (editingField) {
      setFields(prevFields => 
        prevFields.map(field => 
          field.id === editingField.id ? editingField : field
        )
      );
      setIsEditDialogOpen(false);
      setEditingField(null);
    }
  };

  const handleToggleActive = (fieldId: string) => {
    setFields(prevFields =>
      prevFields.map(field =>
        field.id === fieldId ? { ...field, isActive: !field.isActive } : field
      )
    );
  };

  const handleToggleRequired = (fieldId: string) => {
    setFields(prevFields =>
      prevFields.map(field =>
        field.id === fieldId ? { ...field, isRequired: !field.isRequired } : field
      )
    );
  };

  const getCategoryColor = (category: string) => {
    const categoryData = categories.find(c => c.id === category);
    return categoryData?.color || "slate";
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "text": return User;
      case "email": return Mail;
      case "phone": return Phone;
      case "date": return Calendar;
      case "select": return Target;
      case "multiselect": return Zap;
      case "textarea": return FileText;
      case "file": return Image;
      case "address": return MapPin;
      default: return User;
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
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">System Fields Management</h1>
                  <p className="text-blue-200">Configure applicant form fields across all clubs</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
                  <Plus className="w-4 h-4 mr-2" />
                  Add System Field
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
                  <Save className="w-4 h-4 mr-2" />
                  Save All Changes
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-6 mt-8">
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{fields.length}</div>
                  <div className="text-blue-200 text-sm">Total Fields</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{fields.filter(f => f.isActive).length}</div>
                  <div className="text-blue-200 text-sm">Active Fields</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{fields.filter(f => f.isRequired).length}</div>
                  <div className="text-blue-200 text-sm">Required Fields</div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">25</div>
                  <div className="text-blue-200 text-sm">Using Clubs</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Filters */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Input
                    placeholder="Search fields..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                  
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="text-sm text-slate-600">
                  Showing {filteredFields.length} of {fields.length} fields
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Categories Overview */}
          <div className="grid grid-cols-7 gap-4">
            {categories.map(category => {
              const categoryFields = fields.filter(f => f.category === category.id);
              const activeFields = categoryFields.filter(f => f.isActive);
              const CategoryIcon = category.icon;
              
              return (
                <Card 
                  key={category.id} 
                  className={`border-0 shadow-lg cursor-pointer transition-all hover:shadow-xl ${
                    selectedCategory === category.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 rounded-lg bg-${category.color}-100 flex items-center justify-center mx-auto mb-3`}>
                      <CategoryIcon className={`w-6 h-6 text-${category.color}-600`} />
                    </div>
                    <h3 className="font-medium text-slate-900 text-sm mb-2">{category.name}</h3>
                    <div className="text-xs text-slate-600">
                      {activeFields.length}/{categoryFields.length} active
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Fields List */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-600" />
                System Fields Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredFields.map((field) => {
                  const FieldIcon = field.icon;
                  const TypeIcon = getTypeIcon(field.type);
                  
                  return (
                    <div key={field.id} className={`p-6 border rounded-lg transition-all ${
                      field.isActive ? 'bg-white' : 'bg-slate-50 opacity-75'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className={`w-12 h-12 rounded-lg bg-${getCategoryColor(field.category)}-100 flex items-center justify-center`}>
                            <FieldIcon className={`w-6 h-6 text-${getCategoryColor(field.category)}-600`} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-slate-900">{field.label}</h3>
                              <Badge variant="outline" className="text-xs">
                                <TypeIcon className="w-3 h-3 mr-1" />
                                {field.type}
                              </Badge>
                              <Badge 
                                variant="outline" 
                                className={`text-xs bg-${getCategoryColor(field.category)}-50 text-${getCategoryColor(field.category)}-700 border-${getCategoryColor(field.category)}-200`}
                              >
                                {categories.find(c => c.id === field.category)?.name}
                              </Badge>
                              {field.isRequired && (
                                <Badge className="bg-red-100 text-red-800 text-xs">Required</Badge>
                              )}
                            </div>
                            
                            <p className="text-sm text-slate-600 mb-2">{field.description}</p>
                            
                            <div className="flex items-center gap-4 text-sm text-slate-500">
                              <span>Field name: <code className="bg-slate-100 px-1 rounded">{field.name}</code></span>
                              <span>Used by {field.usedByClubs} clubs</span>
                              <span>Order: {field.order}</span>
                            </div>
                            
                            {field.options && (
                              <div className="mt-2">
                                <span className="text-sm text-slate-600">Options: </span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {field.options.slice(0, 5).map((option, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {option}
                                    </Badge>
                                  ))}
                                  {field.options.length > 5 && (
                                    <Badge variant="outline" className="text-xs">
                                      +{field.options.length - 5} more
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <Label htmlFor={`required-${field.id}`} className="text-sm">Required</Label>
                            <Switch
                              id={`required-${field.id}`}
                              checked={field.isRequired}
                              onCheckedChange={() => handleToggleRequired(field.id)}
                            />
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Label htmlFor={`active-${field.id}`} className="text-sm">Active</Label>
                            <Switch
                              id={`active-${field.id}`}
                              checked={field.isActive}
                              onCheckedChange={() => handleToggleActive(field.id)}
                            />
                          </div>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditField(field)}
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Field Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit System Field</DialogTitle>
          </DialogHeader>
          
          {editingField && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Field Label</Label>
                  <Input
                    value={editingField.label}
                    onChange={(e) => setEditingField({...editingField, label: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Field Name</Label>
                  <Input
                    value={editingField.name}
                    onChange={(e) => setEditingField({...editingField, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Field Type</Label>
                  <Select value={editingField.type} onValueChange={(value) => setEditingField({...editingField, type: value as any})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="phone">Phone</SelectItem>
                      <SelectItem value="date">Date</SelectItem>
                      <SelectItem value="select">Select</SelectItem>
                      <SelectItem value="multiselect">Multi-Select</SelectItem>
                      <SelectItem value="textarea">Textarea</SelectItem>
                      <SelectItem value="file">File Upload</SelectItem>
                      <SelectItem value="address">Address</SelectItem>
                      <SelectItem value="url">URL</SelectItem>
                      <SelectItem value="number">Number</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={editingField.category} onValueChange={(value) => setEditingField({...editingField, category: value as any})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  value={editingField.description || ""}
                  onChange={(e) => setEditingField({...editingField, description: e.target.value})}
                  placeholder="Field description for applicants"
                />
              </div>

              <div>
                <Label>Placeholder Text</Label>
                <Input
                  value={editingField.placeholder || ""}
                  onChange={(e) => setEditingField({...editingField, placeholder: e.target.value})}
                  placeholder="Placeholder text for the field"
                />
              </div>

              {(editingField.type === "select" || editingField.type === "multiselect") && (
                <div>
                  <Label>Options (one per line)</Label>
                  <Textarea
                    value={editingField.options?.join('\n') || ""}
                    onChange={(e) => setEditingField({
                      ...editingField, 
                      options: e.target.value.split('\n').filter(Boolean)
                    })}
                    placeholder="Option 1&#10;Option 2&#10;Option 3"
                    rows={5}
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={editingField.isRequired}
                      onCheckedChange={(checked) => setEditingField({...editingField, isRequired: checked})}
                    />
                    <Label>Required Field</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={editingField.isActive}
                      onCheckedChange={(checked) => setEditingField({...editingField, isActive: checked})}
                    />
                    <Label>Active</Label>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSaveField}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
