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
import {
  Edit3,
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
  Star,
  Crown,
  Target,
  Zap,
  Heart,
  Building,
  Users,
  Calendar,
  Award,
  Gift,
  Coffee,
  Music,
  Camera,
  Book,
  Dumbbell,
  Palette,
  Gamepad2,
} from "lucide-react";

interface CustomField {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "phone" | "select" | "multiselect" | "textarea" | "date" | "number" | "file" | "url" | "rating";
  isRequired: boolean;
  isActive: boolean;
  placeholder?: string;
  description?: string;
  options?: string[];
  validation?: string;
  order: number;
  createdDate: string;
  usageCount: number;
}

const mockCustomFields: CustomField[] = [
  {
    id: "cf1",
    name: "golfHandicap",
    label: "Golf Handicap",
    type: "number",
    isRequired: false,
    isActive: true,
    placeholder: "Enter your golf handicap",
    description: "Current golf handicap for tournament placement",
    order: 1,
    createdDate: "2024-01-15",
    usageCount: 234,
  },
  {
    id: "cf2",
    name: "preferredTeeTime",
    label: "Preferred Tee Time",
    type: "select",
    isRequired: false,
    isActive: true,
    description: "Preferred time slots for golf reservations",
    options: ["Early Morning (6-8 AM)", "Morning (8-10 AM)", "Late Morning (10-12 PM)", "Afternoon (12-3 PM)", "Late Afternoon (3-6 PM)"],
    order: 2,
    createdDate: "2024-01-20",
    usageCount: 189,
  },
  {
    id: "cf3",
    name: "dietaryRestrictions",
    label: "Dietary Restrictions",
    type: "multiselect",
    isRequired: false,
    isActive: true,
    description: "Any dietary restrictions or allergies",
    options: ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Nut Allergies", "Shellfish Allergies", "None"],
    order: 3,
    createdDate: "2024-02-01",
    usageCount: 312,
  },
  {
    id: "cf4",
    name: "winePreference",
    label: "Wine Preference",
    type: "select",
    isRequired: false,
    isActive: true,
    description: "Preferred wine types for events and dining",
    options: ["Red Wine", "White Wine", "Champagne/Sparkling", "Rose", "Dessert Wine", "No Preference", "Non-Drinker"],
    order: 4,
    createdDate: "2024-02-10",
    usageCount: 156,
  },
  {
    id: "cf5",
    name: "socialMediaHandle",
    label: "LinkedIn Profile",
    type: "url",
    isRequired: false,
    isActive: true,
    placeholder: "https://linkedin.com/in/yourprofile",
    description: "Professional LinkedIn profile for networking",
    order: 5,
    createdDate: "2024-02-15",
    usageCount: 98,
  },
  {
    id: "cf6",
    name: "emergencyContact",
    label: "Emergency Contact",
    type: "text",
    isRequired: true,
    isActive: true,
    placeholder: "Name and phone number",
    description: "Emergency contact person and phone number",
    order: 6,
    createdDate: "2024-01-10",
    usageCount: 287,
  },
];

export default function CustomFields() {
  const [fields, setFields] = useState<CustomField[]>(mockCustomFields);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingField, setEditingField] = useState<CustomField | null>(null);
  const [newField, setNewField] = useState<Partial<CustomField>>({
    type: "text",
    isRequired: false,
    isActive: true,
    options: [],
  });
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFields = fields.filter(field =>
    field.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    field.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateField = () => {
    if (newField.name && newField.label) {
      const field: CustomField = {
        id: `cf${Date.now()}`,
        name: newField.name,
        label: newField.label,
        type: newField.type || "text",
        isRequired: newField.isRequired || false,
        isActive: newField.isActive !== false,
        placeholder: newField.placeholder,
        description: newField.description,
        options: newField.options,
        validation: newField.validation,
        order: fields.length + 1,
        createdDate: new Date().toISOString().split('T')[0],
        usageCount: 0,
      };
      
      setFields([...fields, field]);
      setIsCreateDialogOpen(false);
      setNewField({
        type: "text",
        isRequired: false,
        isActive: true,
        options: [],
      });
    }
  };

  const handleEditField = (field: CustomField) => {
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

  const handleDeleteField = (fieldId: string) => {
    if (confirm("Are you sure you want to delete this custom field? This action cannot be undone.")) {
      setFields(prevFields => prevFields.filter(field => field.id !== fieldId));
    }
  };

  const handleToggleActive = (fieldId: string) => {
    setFields(prevFields =>
      prevFields.map(field =>
        field.id === fieldId ? { ...field, isActive: !field.isActive } : field
      )
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "text": return Edit3;
      case "email": return Building;
      case "phone": return Users;
      case "date": return Calendar;
      case "select": return Target;
      case "multiselect": return Zap;
      case "textarea": return Book;
      case "file": return Camera;
      case "url": return Crown;
      case "number": return Award;
      case "rating": return Star;
      default: return Edit3;
    }
  };

  const getUsageColor = (count: number) => {
    if (count > 200) return "text-green-600 bg-green-50";
    if (count > 100) return "text-blue-600 bg-blue-50";
    if (count > 50) return "text-yellow-600 bg-yellow-50";
    return "text-slate-600 bg-slate-50";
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
                  <Edit3 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Custom Fields</h1>
                  <p className="text-blue-200">Add custom fields to your club's application form</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setIsCreateDialogOpen(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Custom Field
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-6 mt-8">
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-white">{fields.length}</div>
                  <div className="text-blue-200 text-sm">Custom Fields</div>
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
                  <div className="text-2xl font-bold text-white">
                    {fields.reduce((sum, field) => sum + field.usageCount, 0)}
                  </div>
                  <div className="text-blue-200 text-sm">Total Responses</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Search and Filters */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Input
                    placeholder="Search custom fields..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-64"
                  />
                </div>

                <div className="text-sm text-slate-600">
                  Showing {filteredFields.length} custom fields
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Custom Fields List */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-emerald-600" />
                Your Custom Fields
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredFields.map((field) => {
                  const TypeIcon = getTypeIcon(field.type);
                  
                  return (
                    <div key={field.id} className={`p-6 border rounded-lg transition-all ${
                      field.isActive ? 'bg-white' : 'bg-slate-50 opacity-75'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <TypeIcon className="w-6 h-6 text-emerald-600" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-slate-900">{field.label}</h3>
                              <Badge variant="outline" className="text-xs">
                                <TypeIcon className="w-3 h-3 mr-1" />
                                {field.type}
                              </Badge>
                              {field.isRequired && (
                                <Badge className="bg-red-100 text-red-800 text-xs">Required</Badge>
                              )}
                              <Badge className={`text-xs ${getUsageColor(field.usageCount)}`}>
                                {field.usageCount} responses
                              </Badge>
                            </div>
                            
                            <p className="text-sm text-slate-600 mb-2">{field.description}</p>
                            
                            <div className="flex items-center gap-4 text-sm text-slate-500">
                              <span>Field name: <code className="bg-slate-100 px-1 rounded">{field.name}</code></span>
                              <span>Created: {new Date(field.createdDate).toLocaleDateString()}</span>
                              <span>Order: {field.order}</span>
                            </div>
                            
                            {field.options && field.options.length > 0 && (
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

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteField(field.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {filteredFields.length === 0 && (
                  <div className="text-center py-12">
                    <Edit3 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-slate-600 mb-2">No custom fields yet</h3>
                    <p className="text-slate-500 mb-6">Create your first custom field to enhance your application form</p>
                    <Button onClick={() => setIsCreateDialogOpen(true)} className="bg-emerald-600 hover:bg-emerald-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Custom Field
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Create Field Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Custom Field</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Field Label *</Label>
                <Input
                  value={newField.label || ""}
                  onChange={(e) => setNewField({...newField, label: e.target.value})}
                  placeholder="e.g., Golf Handicap"
                />
              </div>
              <div>
                <Label>Field Name *</Label>
                <Input
                  value={newField.name || ""}
                  onChange={(e) => setNewField({...newField, name: e.target.value.replace(/\s+/g, '').toLowerCase()})}
                  placeholder="e.g., golfHandicap"
                />
              </div>
            </div>

            <div>
              <Label>Field Type</Label>
              <Select value={newField.type} onValueChange={(value) => setNewField({...newField, type: value as any})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Text</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="phone">Phone</SelectItem>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="select">Dropdown Select</SelectItem>
                  <SelectItem value="multiselect">Multi-Select</SelectItem>
                  <SelectItem value="textarea">Long Text</SelectItem>
                  <SelectItem value="file">File Upload</SelectItem>
                  <SelectItem value="url">Website URL</SelectItem>
                  <SelectItem value="rating">Star Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={newField.description || ""}
                onChange={(e) => setNewField({...newField, description: e.target.value})}
                placeholder="Help text for applicants"
              />
            </div>

            <div>
              <Label>Placeholder Text</Label>
              <Input
                value={newField.placeholder || ""}
                onChange={(e) => setNewField({...newField, placeholder: e.target.value})}
                placeholder="Placeholder text for the field"
              />
            </div>

            {(newField.type === "select" || newField.type === "multiselect") && (
              <div>
                <Label>Options (one per line)</Label>
                <Textarea
                  value={newField.options?.join('\n') || ""}
                  onChange={(e) => setNewField({
                    ...newField, 
                    options: e.target.value.split('\n').filter(Boolean)
                  })}
                  placeholder="Option 1&#10;Option 2&#10;Option 3"
                  rows={5}
                />
              </div>
            )}

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={newField.isRequired}
                  onCheckedChange={(checked) => setNewField({...newField, isRequired: checked})}
                />
                <Label>Required Field</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={newField.isActive !== false}
                  onCheckedChange={(checked) => setNewField({...newField, isActive: checked})}
                />
                <Label>Active</Label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreateField}
                disabled={!newField.name || !newField.label}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Field
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Field Dialog - Similar to Create but with editingField */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Custom Field</DialogTitle>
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
                    <SelectItem value="number">Number</SelectItem>
                    <SelectItem value="select">Dropdown Select</SelectItem>
                    <SelectItem value="multiselect">Multi-Select</SelectItem>
                    <SelectItem value="textarea">Long Text</SelectItem>
                    <SelectItem value="file">File Upload</SelectItem>
                    <SelectItem value="url">Website URL</SelectItem>
                    <SelectItem value="rating">Star Rating</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  value={editingField.description || ""}
                  onChange={(e) => setEditingField({...editingField, description: e.target.value})}
                  placeholder="Help text for applicants"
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
                  <Button onClick={handleSaveField} className="bg-emerald-600 hover:bg-emerald-700">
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
