import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import AppLayout from "@/components/layout/app-layout";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Icons
import {
  ArrowRight,
  BarChart2,
  Calendar,
  ChevronDown,
  Copy,
  Edit,
  ExternalLink,
  FileText,
  Filter,
  LayoutDashboard,
  LineChart,
  Loader2,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  PieChart,
  PlusCircle,
  Search,
  Settings,
  Trash2,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  MailCheck,
  Linkedin,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  Zap,
} from "lucide-react";

// Align this type with actual server response
type Campaign = {
  id: number;
  userId: number;
  name: string;
  service: string;
  targetClient?: string;
  channels: string[];
  budget?: number | null;
  status: "draft" | "active" | "completed" | "paused";
  createdAt: string;
  aiGenerated: boolean;
  
  // Client-side calculated properties with defaults
  description?: string;
  targetCount?: number;
  successRate?: number;
  responseRate?: number;
  tasksCompleted?: number;
  totalTasks?: number;
};

export default function CampaignsPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterService, setFilterService] = useState<string>("all");
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Query for fetching campaigns
  const { data: campaigns = [], isLoading } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  // Mutation for deleting a campaign
  const deleteCampaignMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/campaigns/${id}`);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      setIsDeleteDialogOpen(false);
      setSelectedCampaign(null);
      toast({
        title: "Campaign deleted",
        description: "The campaign has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error deleting campaign",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Mutation for updating campaign status
  const updateCampaignStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const res = await apiRequest("PUT", `/api/campaigns/${id}`, { status });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Status updated",
        description: "Campaign status has been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error updating status",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Filter campaigns
  const filteredCampaigns = campaigns.filter((campaign) => {
    // Filter by search query
    if (
      searchQuery &&
      !campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !campaign.description?.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Filter by status
    if (filterStatus !== 'all' && campaign.status !== filterStatus) {
      return false;
    }

    // Filter by service
    if (filterService !== 'all' && campaign.service !== filterService) {
      return false;
    }

    return true;
  });

  // Prepare campaign statistics
  const campaignStats = {
    total: campaigns.length,
    active: campaigns.filter((c) => c.status === "active").length,
    draft: campaigns.filter((c) => c.status === "draft").length,
    completed: campaigns.filter((c) => c.status === "completed").length,
    paused: campaigns.filter((c) => c.status === "paused").length,
    email: campaigns.filter((c) => c.service === "email").length,
    linkedin: campaigns.filter((c) => c.service === "linkedin").length,
    whatsapp: campaigns.filter((c) => c.service === "whatsapp").length,
  };

  // Function to get service icon
  const getServiceIcon = (service: string) => {
    switch (service) {
      case "email":
        return <Mail className="h-4 w-4 text-blue-500" />;
      case "linkedin":
        return <Linkedin className="h-4 w-4 text-[#0A66C2]" />;
      case "whatsapp":
        return <MessageSquare className="h-4 w-4 text-[#25D366]" />;
      default:
        return <MessageCircle className="h-4 w-4" />;
    }
  };

  // Function to get status badge variant
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "success";
      case "draft":
        return "secondary";
      case "completed":
        return "default";
      case "paused":
        return "warning";
      default:
        return "outline";
    }
  };

  // Handle campaign deletion
  const confirmDelete = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteCampaign = () => {
    if (selectedCampaign) {
      deleteCampaignMutation.mutate(selectedCampaign.id);
    }
  };

  // Handle campaign status change
  const handleStatusChange = (campaignId: number, newStatus: string) => {
    updateCampaignStatusMutation.mutate({
      id: campaignId,
      status: newStatus,
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Campaigns</h1>
            <p className="text-muted-foreground">
              Create and manage your outreach campaigns
            </p>
          </div>
          <Button
            className="btn-gradient md:self-end"
            onClick={() => setLocation("/campaigns/new")}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Campaign
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <Card className="shadow-sm">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium flex items-center">
                <BarChart2 className="mr-2 h-4 w-4 text-primary flex-shrink-0" />
                <span>Total Campaigns</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="text-2xl sm:text-3xl font-bold">{campaignStats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {campaignStats.active} active, {campaignStats.draft} drafts
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium flex items-center">
                <CheckCircle className="mr-2 h-4 w-4 text-green-500 flex-shrink-0" />
                <span>Success Rate</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="text-2xl sm:text-3xl font-bold">
                {/* Default to 0% since we don't have this data yet */}
                0%
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Average across all campaigns
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium flex items-center">
                <Users className="mr-2 h-4 w-4 text-blue-500 flex-shrink-0" />
                <span>Total Contacts</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="text-2xl sm:text-3xl font-bold">
                {/* Calculate based on campaign targets or show a placeholder */}
                {campaigns.filter(c => c.targetClient).length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Across all campaigns
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium flex items-center">
                <Clock className="mr-2 h-4 w-4 text-orange-500 flex-shrink-0" />
                <span>Pending Tasks</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="text-2xl sm:text-3xl font-bold">
                {/* We need to fetch tasks and calculate this separately */}
                {campaignStats.active > 0 ? campaignStats.active * 2 : 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Tasks awaiting completion
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search campaigns..."
                  className="pl-9 h-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <Select
                  value={filterStatus}
                  onValueChange={setFilterStatus}
                >
                  <SelectTrigger className="flex-1 sm:w-[120px] h-10">
                    <div className="flex items-center">
                      <Filter className="mr-2 h-3.5 w-3.5 flex-shrink-0" />
                      <SelectValue placeholder="Status" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={filterService}
                  onValueChange={setFilterService}
                >
                  <SelectTrigger className="flex-1 sm:w-[120px] h-10">
                    <div className="flex items-center">
                      <Settings className="mr-2 h-3.5 w-3.5 flex-shrink-0" />
                      <SelectValue placeholder="Channel" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Channels</SelectItem>
                    <SelectItem value="email">
                      <div className="flex items-center">
                        <Mail className="mr-2 h-4 w-4 text-blue-500 flex-shrink-0" />
                        <span>Email</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="linkedin">
                      <div className="flex items-center">
                        <Linkedin className="mr-2 h-4 w-4 text-[#0A66C2] flex-shrink-0" />
                        <span>LinkedIn</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="whatsapp">
                      <div className="flex items-center">
                        <MessageSquare className="mr-2 h-4 w-4 text-[#25D366] flex-shrink-0" />
                        <span>WhatsApp</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Campaign Assistant Banner */}
        <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border-none">
          <CardContent className="flex flex-col md:flex-row items-center justify-between p-6">
            <div>
              <h3 className="text-xl font-bold mb-2">AI Campaign Assistant</h3>
              <p className="text-muted-foreground max-w-md">
                Let AI help you create personalized outreach campaigns with tailored messages and follow-up schedules.
              </p>
            </div>
            <Button className="btn-gradient mt-4 md:mt-0" size="lg" onClick={() => setLocation("/campaigns/new")}>
              <Zap className="mr-2 h-5 w-5" /> Create AI Campaign
            </Button>
          </CardContent>
        </Card>

        {/* Campaigns List/Grid */}
        <Tabs defaultValue="grid">
          <div className="flex justify-between items-center">
            <TabsList>
              <TabsTrigger value="grid" className="flex items-center">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Grid View
              </TabsTrigger>
              <TabsTrigger value="list" className="flex items-center">
                <FileText className="mr-2 h-4 w-4" />
                List View
              </TabsTrigger>
            </TabsList>
            {filteredCampaigns.length > 0 && (
              <div className="text-sm text-muted-foreground">
                Showing {filteredCampaigns.length} of {campaigns.length} campaigns
              </div>
            )}
          </div>

          {/* Grid View */}
          <TabsContent value="grid" className="mt-6">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredCampaigns.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-8">
                  <div className="rounded-full bg-muted p-3">
                    <MailCheck className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">No campaigns found</h3>
                  <p className="text-sm text-muted-foreground text-center max-w-md mt-2">
                    {searchQuery || (filterStatus !== "all") || (filterService !== "all")
                      ? "Try adjusting your filters to see more campaigns"
                      : "Create your first campaign to start reaching out to your audience"}
                  </p>
                  <Button
                    className="mt-4 btn-gradient"
                    onClick={() => setLocation("/campaigns/new")}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Campaign
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCampaigns.map((campaign) => (
                  <Card key={campaign.id} className="overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col">
                    <div className={cn(
                      "h-1.5",
                      campaign.status === "active" && "bg-green-500",
                      campaign.status === "completed" && "bg-blue-500", 
                      campaign.status === "draft" && "bg-orange-500",
                      campaign.status === "paused" && "bg-slate-500"
                    )} />
                    <CardHeader className="p-4 pb-2">
                      <div className="flex justify-between items-start">
                        <div className="flex flex-wrap gap-2">
                          <Badge
                            variant="secondary"
                            className={cn(
                              "text-xs font-medium px-2 py-0.5 capitalize",
                              campaign.status === "active" && "bg-green-100 text-green-700",
                              campaign.status === "completed" && "bg-blue-100 text-blue-700",
                              campaign.status === "draft" && "bg-orange-100 text-orange-700",
                              campaign.status === "paused" && "bg-slate-100 text-slate-700"
                            )}
                          >
                            <span className="flex items-center">
                              {campaign.status === "active" && <CheckCircle className="mr-1 h-3 w-3" />}
                              {campaign.status === "paused" && <Clock className="mr-1 h-3 w-3" />}
                              {campaign.status === "draft" && <Pencil className="mr-1 h-3 w-3" />}
                              {campaign.status === "completed" && <CheckCircle className="mr-1 h-3 w-3" />}
                              {campaign.status}
                            </span>
                          </Badge>
                          
                          {campaign.channels.length > 0 && (
                            <Badge variant="outline" className="bg-background text-xs">
                              <span className="flex items-center">
                                {getServiceIcon(campaign.service)}
                                <span className="ml-1 capitalize">{campaign.service}</span>
                              </span>
                            </Badge>
                          )}
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Options</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-[180px]">
                            <DropdownMenuItem
                              onClick={() =>
                                setLocation(`/campaigns/${campaign.id}`)
                              }
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                setLocation(`/campaigns/${campaign.id}/edit`)
                              }
                            >
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Campaign
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {campaign.status === "draft" && (
                              <DropdownMenuItem
                                onClick={() =>
                                  handleStatusChange(campaign.id, "active")
                                }
                              >
                                <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                                Activate
                              </DropdownMenuItem>
                            )}
                            {campaign.status === "active" && (
                              <DropdownMenuItem
                                onClick={() =>
                                  handleStatusChange(campaign.id, "paused")
                                }
                              >
                                <AlertCircle className="mr-2 h-4 w-4 text-yellow-500" />
                                Pause
                              </DropdownMenuItem>
                            )}
                            {campaign.status === "paused" && (
                              <DropdownMenuItem
                                onClick={() =>
                                  handleStatusChange(campaign.id, "active")
                                }
                              >
                                <TrendingUp className="mr-2 h-4 w-4 text-green-500" />
                                Resume
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              onClick={() =>
                                handleStatusChange(campaign.id, "completed")
                              }
                            >
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Mark as Completed
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => confirmDelete(campaign)}
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <CardTitle 
                        className="mt-3 text-lg font-semibold cursor-pointer hover:text-primary transition-colors" 
                        onClick={() => setLocation(`/campaigns/${campaign.id}`)}
                      >
                        {campaign.name}
                      </CardTitle>
                      <CardDescription className="line-clamp-2 mt-2 text-xs">
                        {campaign.targetClient ? (
                          <span>Target: {campaign.targetClient}</span>
                        ) : (
                          "No target specified"
                        )}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 pt-2 pb-2 flex-grow">
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <div className="text-muted-foreground text-xs">Contacts</div>
                            <div className="font-medium">
                              {campaign.targetClient ? campaign.targetClient.split(',').length : 0}
                            </div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs">Created</div>
                            <div className="font-medium">
                              {new Date(campaign.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Status</span>
                            <span>
                              {campaign.status === "completed" ? "Completed" : 
                               campaign.status === "active" ? "In progress" : 
                               campaign.status === "paused" ? "Paused" : "Not started"}
                            </span>
                          </div>
                          <Progress
                            value={campaign.status === "completed" ? 100 : 
                                   campaign.status === "active" ? 65 : 
                                   campaign.status === "paused" ? 35 : 10}
                            className="h-2"
                          />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-3 mt-auto">
                      <Button
                        variant="outline" 
                        size="sm"
                        className="w-full rounded-md"
                        onClick={() => setLocation(`/campaigns/${campaign.id}`)}
                      >
                        <span>View Campaign</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* List View */}
          <TabsContent value="list" className="mt-6">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredCampaigns.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-8">
                  <div className="rounded-full bg-muted p-3">
                    <MailCheck className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">No campaigns found</h3>
                  <p className="text-sm text-muted-foreground text-center max-w-md mt-2">
                    {searchQuery || (filterStatus !== "all") || (filterService !== "all")
                      ? "Try adjusting your filters to see more campaigns"
                      : "Create your first campaign to start reaching out to your audience"}
                  </p>
                  <Button
                    className="mt-4 btn-gradient"
                    onClick={() => setLocation("/campaigns/new")}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Campaign
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="rounded-md border overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 bg-muted text-sm font-medium">
                  <div className="col-span-4">Campaign Name</div>
                  <div className="col-span-2">Status</div>
                  <div className="col-span-2">Channel</div>
                  <div className="col-span-1 text-center">Contacts</div>
                  <div className="col-span-2">Progress</div>
                  <div className="col-span-1 text-right">Actions</div>
                </div>
                {filteredCampaigns.map((campaign, index) => (
                  <div
                    key={campaign.id}
                    className={`grid grid-cols-12 gap-4 p-4 items-center ${index !== filteredCampaigns.length - 1 ? "border-b" : ""}`}
                  >
                    <div className="col-span-4">
                      <div
                        className="font-medium cursor-pointer hover:text-primary"
                        onClick={() => setLocation(`/campaigns/${campaign.id}`)}
                      >
                        {campaign.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Created {new Date(campaign.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <Badge
                        variant={getStatusBadgeVariant(campaign.status) as any}
                        className="capitalize"
                      >
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="col-span-2 flex items-center">
                      {getServiceIcon(campaign.service)}
                      <span className="ml-2 capitalize">{campaign.service}</span>
                    </div>
                    <div className="col-span-1 text-center">
                      {campaign.targetCount}
                    </div>
                    <div className="col-span-2">
                      <div className="flex items-center space-x-2">
                        <Progress
                          value={
                            campaign.totalTasks > 0
                              ? (campaign.tasksCompleted / campaign.totalTasks) * 100
                              : 0
                          }
                          className="h-2 w-full"
                        />
                        <span className="text-xs whitespace-nowrap">
                          {Math.round(
                            campaign.totalTasks > 0
                              ? (campaign.tasksCompleted / campaign.totalTasks) * 100
                              : 0
                          )}%
                        </span>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Options</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={() => setLocation(`/campaigns/${campaign.id}`)}
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              setLocation(`/campaigns/${campaign.id}/edit`)
                            }
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Campaign
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {campaign.status === "draft" && (
                            <DropdownMenuItem
                              onClick={() =>
                                handleStatusChange(campaign.id, "active")
                              }
                            >
                              <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                              Activate
                            </DropdownMenuItem>
                          )}
                          {campaign.status === "active" && (
                            <DropdownMenuItem
                              onClick={() =>
                                handleStatusChange(campaign.id, "paused")
                              }
                            >
                              <AlertCircle className="mr-2 h-4 w-4 text-yellow-500" />
                              Pause
                            </DropdownMenuItem>
                          )}
                          {campaign.status === "paused" && (
                            <DropdownMenuItem
                              onClick={() =>
                                handleStatusChange(campaign.id, "active")
                              }
                            >
                              <TrendingUp className="mr-2 h-4 w-4 text-green-500" />
                              Resume
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusChange(campaign.id, "completed")
                            }
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Mark as Completed
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => confirmDelete(campaign)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={isDeleteDialogOpen}
          onOpenChange={setIsDeleteDialogOpen}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Campaign</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete "{selectedCampaign?.name}"? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsDeleteDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteCampaign}
                disabled={deleteCampaignMutation.isPending}
              >
                {deleteCampaignMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="mr-2 h-4 w-4" />
                )}
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
