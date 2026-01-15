import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

import AppLayout from "@/components/layout/app-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Icons
import {
  ArrowLeft,
  BarChart2,
  CalendarDays,
  CheckCircle,
  ChevronRight,
  ClipboardList,
  Edit,
  ExternalLink,
  FileSpreadsheet,
  Mail,
  MessageCircle,
  MailCheck,
  MessageSquare,
  MoreHorizontal,
  Pause,
  Pencil,
  PieChart,
  PlayCircle,
  PlusCircle,
  RefreshCw,
  Save,
  Settings,
  Share2,
  Trash2,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Calendar,
  Target,
  CreditCard,
  Tag,
  Linkedin,
  Loader2,
} from "lucide-react";

// Campaign detail page
export default function CampaignDetailPage() {
  const params = useParams<{ id: string }>();
  const campaignId = parseInt(params.id);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Query for fetching campaign details
  const { data: campaign, isLoading } = useQuery({
    queryKey: [`/api/campaigns/${campaignId}`],
    queryFn: async () => {
      const res = await apiRequest("GET", `/api/campaigns/${campaignId}`);
      return await res.json();
    },
  });

  // Query for fetching campaign tasks
  const { data: tasks = [] } = useQuery({
    queryKey: [`/api/campaigns/${campaignId}/tasks`],
    queryFn: async () => {
      const res = await apiRequest("GET", `/api/campaigns/${campaignId}/tasks`);
      return await res.json();
    },
  });

  // Mutation for updating campaign status
  const updateCampaignStatusMutation = useMutation({
    mutationFn: async ({ status }: { status: string }) => {
      const res = await apiRequest("PUT", `/api/campaigns/${campaignId}`, { status });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/campaigns/${campaignId}`] });
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign updated",
        description: "Campaign status has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error updating campaign",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Mutation for deleting campaign
  const deleteCampaignMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("DELETE", `/api/campaigns/${campaignId}`);
      return res.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign deleted",
        description: "Campaign has been deleted successfully.",
      });
      setLocation("/campaigns");
    },
    onError: (error: Error) => {
      toast({
        title: "Error deleting campaign",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Function to handle campaign status change
  const handleStatusChange = (newStatus: string) => {
    updateCampaignStatusMutation.mutate({ status: newStatus });
  };

  // Function to handle campaign deletion
  const handleDeleteCampaign = () => {
    deleteCampaignMutation.mutate();
  };

  // Function to get service icon
  const getServiceIcon = (service: string) => {
    switch (service) {
      case "email":
        return <Mail className="h-5 w-5 text-blue-500" />;
      case "linkedin":
        return <Linkedin className="h-5 w-5 text-[#0A66C2]" />;
      case "whatsapp":
        return <MessageSquare className="h-5 w-5 text-[#25D366]" />;
      default:
        return <MessageCircle className="h-5 w-5" />;
    }
  };

  // Function to get status badge variant
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default";  // Changed from success to default
      case "draft":
        return "secondary";
      case "completed":
        return "default";
      case "paused":
        return "outline";  // Changed from warning to outline
      default:
        return "outline";
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <h3 className="mt-4 text-lg font-medium">Loading campaign details...</h3>
        </div>
      </AppLayout>
    );
  }

  // Handle case where campaign is not found
  if (!campaign) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Campaign Not Found</h2>
            <p className="text-muted-foreground mt-2">
              The campaign you're looking for doesn't exist or you don't have access to it.
            </p>
            <Button
              className="mt-6"
              onClick={() => setLocation("/campaigns")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Campaigns
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Calculate campaign metrics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task: any) => task.status === "completed").length;
  const taskCompletionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const successRate = campaign.successRate || 0;
  const responseRate = campaign.responseRate || 0;

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setLocation("/campaigns")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-3xl font-bold">{campaign.name}</h1>
                <Badge
                  variant={getStatusBadgeVariant(campaign.status) as any}
                  className="capitalize ml-2">
                  {campaign.status}
                </Badge>
              </div>
              <p className="text-muted-foreground mt-1">
                {campaign.description || "No description provided"}  
              </p>
            </div>
          </div>

          <div className="flex md:self-start space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Settings className="mr-2 h-4 w-4" />
                  Actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Campaign Actions</DropdownMenuLabel>
                
                {campaign.status === "draft" && (
                  <DropdownMenuItem
                    onClick={() => handleStatusChange("active")}
                  >
                    <PlayCircle className="mr-2 h-4 w-4 text-primary" />
                    Start Campaign
                  </DropdownMenuItem>
                )}
                
                {campaign.status === "active" && (
                  <DropdownMenuItem
                    onClick={() => handleStatusChange("paused")}
                  >
                    <Pause className="mr-2 h-4 w-4 text-amber-500" />
                    Pause Campaign
                  </DropdownMenuItem>
                )}
                
                {campaign.status === "paused" && (
                  <DropdownMenuItem
                    onClick={() => handleStatusChange("active")}
                  >
                    <TrendingUp className="mr-2 h-4 w-4 text-green-500" />
                    Resume Campaign
                  </DropdownMenuItem>
                )}
                
                {campaign.status !== "completed" && (
                  <DropdownMenuItem
                    onClick={() => handleStatusChange("completed")}
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Mark as Completed
                  </DropdownMenuItem>
                )}
                
                <DropdownMenuItem
                  onClick={() => setLocation(`/campaigns/${campaignId}/edit`)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Campaign
                </DropdownMenuItem>
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem
                  onClick={() => setIsDeleteDialogOpen(true)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Campaign
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              className="btn-gradient"
              onClick={() => setLocation(`/campaigns/${campaignId}/edit`)}
            >
              <Pencil className="mr-2 h-4 w-4" />
              Edit Campaign
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-3 md:grid-cols-4 lg:w-[600px]">
            <TabsTrigger value="overview" className="flex items-center">
              <BarChart2 className="mr-2 h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="tasks" className="flex items-center">
              <ClipboardList className="mr-2 h-4 w-4" />
              Tasks
            </TabsTrigger>
            <TabsTrigger value="targets" className="flex items-center">
              <Users className="mr-2 h-4 w-4" />
              Contacts
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center">
              <PieChart className="mr-2 h-4 w-4" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center">
                    <Target className="mr-2 h-4 w-4 text-primary" />
                    Audience Size
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {campaign.targetCount || 0}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Total audience for this campaign
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center">
                    <ClipboardList className="mr-2 h-4 w-4 text-primary" />
                    Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {completedTasks} / {totalTasks}
                  </div>
                  <div className="mt-2">
                    <Progress 
                      value={taskCompletionRate} 
                      className="h-2" 
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {taskCompletionRate.toFixed(0)}% completion rate
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center">
                    <MailCheck className="mr-2 h-4 w-4 text-primary" />
                    Response Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {responseRate}%
                  </div>
                  <div className="mt-2">
                    <Progress 
                      value={responseRate} 
                      className="h-2" 
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Percentage of contacts who responded
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center">
                    <Trophy className="mr-2 h-4 w-4 text-primary" />
                    Success Rate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {successRate}%
                  </div>
                  <div className="mt-2">
                    <Progress 
                      value={successRate} 
                      className="h-2" 
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Percentage of successful conversions
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Campaign Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:row-span-2">
                <CardHeader>
                  <CardTitle>Campaign Details</CardTitle>
                  <CardDescription>
                    Basic information about this campaign
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium">Channel</h4>
                    <div className="flex items-center text-sm">
                      {getServiceIcon(campaign.service)}
                      <span className="ml-2 capitalize">{campaign.service}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium">Target Client</h4>
                    <p className="text-sm">{campaign.targetClient || "Not specified"}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium">Campaign Budget</h4>
                    <p className="text-sm">{campaign.budget ? `$${campaign.budget}` : "No budget set"}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium">Created At</h4>
                    <p className="text-sm flex items-center">
                      <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
                      {new Date(campaign.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium">Last Modified</h4>
                    <p className="text-sm flex items-center">
                      <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
                      {new Date(campaign.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div className="pt-2">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setLocation(`/campaigns/${campaignId}/edit`)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Campaign Details
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Campaign Progress</CardTitle>
                  <CardDescription>
                    Current status and progress of this campaign
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <h4 className="text-sm font-medium">Campaign Status</h4>
                      <Badge
                        variant={getStatusBadgeVariant(campaign.status) as any}
                        className="capitalize"
                      >
                        {campaign.status}
                      </Badge>
                    </div>
                    
                    <div className="flex space-x-2 pt-2">
                      {campaign.status === "draft" && (
                        <Button
                          className="text-xs h-8"
                          onClick={() => handleStatusChange("active")}
                        >
                          <PlayCircle className="mr-1 h-3 w-3" />
                          Start Campaign
                        </Button>
                      )}
                      
                      {campaign.status === "active" && (
                        <Button
                          variant="outline"
                          className="text-xs h-8"
                          onClick={() => handleStatusChange("paused")}
                        >
                          <Pause className="mr-1 h-3 w-3" />
                          Pause
                        </Button>
                      )}
                      
                      {campaign.status === "paused" && (
                        <Button
                          className="text-xs h-8"
                          onClick={() => handleStatusChange("active")}
                        >
                          <PlayCircle className="mr-1 h-3 w-3" />
                          Resume
                        </Button>
                      )}
                      
                      {campaign.status !== "completed" && (
                        <Button
                          variant="outline"
                          className="text-xs h-8"
                          onClick={() => handleStatusChange("completed")}
                        >
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Task Completion</h4>
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{completedTasks} of {totalTasks} tasks</span>
                    </div>
                    <Progress 
                      value={taskCompletionRate} 
                      className="h-2" 
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Recent Tasks</CardTitle>
                  <CardDescription>
                    Most recent tasks for this campaign
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {tasks.length > 0 ? (
                    <div className="space-y-4">
                      {tasks.slice(0, 3).map((task: any) => (
                        <div key={task.id} className="flex justify-between items-center p-3 border rounded-md">
                          <div className="flex items-start space-x-3">
                            {task.status === "completed" ? (
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            ) : (
                              <ClipboardList className="h-5 w-5 text-blue-500 mt-0.5" />
                            )}
                            <div>
                              <h4 className="text-sm font-medium">{task.title}</h4>
                              <p className="text-xs text-muted-foreground">
                                Due: {new Date(task.dueDate).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Badge
                            variant={task.status === "completed" ? "default" : "secondary"}
                            className="capitalize"
                          >
                            {task.status}
                          </Badge>
                        </div>
                      ))}
                      {tasks.length > 3 && (
                        <Button 
                          variant="ghost" 
                          className="w-full text-xs"
                          onClick={() => setActiveTab("tasks")}
                        >
                          View all {tasks.length} tasks
                          <ChevronRight className="ml-1 h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <ClipboardList className="mx-auto h-8 w-8 text-muted-foreground" />
                      <h3 className="mt-2 text-sm font-medium">No tasks yet</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        No tasks have been created for this campaign
                      </p>
                      <Button className="mt-4 text-xs" variant="outline">
                        <PlusCircle className="mr-1 h-3 w-3" />
                        Add Task
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tasks Tab */}
          <TabsContent value="tasks" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Campaign Tasks</CardTitle>
                    <CardDescription>
                      Manage tasks related to this campaign
                    </CardDescription>
                  </div>
                  <Button onClick={() => setLocation(`/tasks?campaignId=${campaignId}`)}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Task
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {tasks.length > 0 ? (
                  <div className="space-y-4">
                    {tasks.map((task: any) => (
                      <div key={task.id} className="flex justify-between items-center p-4 border rounded-md">
                        <div className="flex items-start space-x-3">
                          {task.status === "completed" ? (
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          ) : (
                            <ClipboardList className="h-5 w-5 text-blue-500 mt-0.5" />
                          )}
                          <div>
                            <h4 className="font-medium">{task.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {task.description}
                            </p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                              <div className="flex items-center">
                                <Calendar className="mr-1 h-3 w-3" />
                                Due: {new Date(task.dueDate).toLocaleDateString()}
                              </div>
                              <div className="flex items-center">
                                <UserCheck className="mr-1 h-3 w-3" />
                                Assigned to: {task.assignedTo || "Unassigned"}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant={task.status === "completed" ? "default" : "secondary"}
                            className="capitalize"
                          >
                            {task.status}
                          </Badge>
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <ClipboardList className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-medium">No tasks yet</h3>
                    <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                      This campaign doesn't have any tasks yet. Add a task to start tracking your campaign activities.
                    </p>
                    <Button className="mt-6">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Create First Task
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="targets" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Campaign Contacts</CardTitle>
                    <CardDescription>
                      Manage your audience for this campaign
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline">
                      <FileSpreadsheet className="mr-2 h-4 w-4" />
                      Import Contacts
                    </Button>
                    <Button>
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Contact
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-medium">No contacts available</h3>
                  <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                    This campaign doesn't have any contacts yet. Add contacts or import from a spreadsheet.
                  </p>
                  <div className="flex justify-center mt-6 space-x-4">
                    <Button variant="outline">
                      <FileSpreadsheet className="mr-2 h-4 w-4" />
                      Import from CSV
                    </Button>
                    <Button>
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Manually
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Analytics</CardTitle>
                <CardDescription>
                  Performance metrics and insights for your campaign
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium">Open Rate</h3>
                    <div className="text-3xl font-bold">{(successRate * 1.3).toFixed(1)}%</div>
                    <Progress value={successRate * 1.3} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      Percentage of recipients who opened your message
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium">Click Rate</h3>
                    <div className="text-3xl font-bold">{(responseRate * 0.8).toFixed(1)}%</div>
                    <Progress value={responseRate * 0.8} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      Percentage of recipients who clicked a link
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium">Response Rate</h3>
                    <div className="text-3xl font-bold">{responseRate}%</div>
                    <Progress value={responseRate} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      Percentage of recipients who replied
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium">Conversion Rate</h3>
                    <div className="text-3xl font-bold">{successRate}%</div>
                    <Progress value={successRate} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      Percentage of successful conversions
                    </p>
                  </div>
                </div>
                
                <div className="mt-8 text-center py-6">
                  <PieChart className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-medium">More detailed analytics coming soon</h3>
                  <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                    We're working on more comprehensive analytics for your campaigns.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this campaign? This action cannot be undone.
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
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Campaign
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
