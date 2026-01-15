import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import AppLayout from "@/components/layout/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
// Types are defined in schema
type Campaign = any;
type Task = any;
type Template = any;

// Icons
import { 
  MailPlus, ArrowRight, LayoutDashboard, FileText, 
  ListTodo, BarChart3, Zap, Calendar, CheckCircle2, BellRing
} from "lucide-react";

export default function HomePage() {
  const { user } = useAuth();
  
  // Dummy data for campaigns
  const dummyCampaigns = [
    {
      id: 1,
      name: "Summer Newsletter",
      description: "Quarterly newsletter to all clients",
      status: "active",
      service: "email",
      createdAt: "2025-03-15T10:00:00Z",
      updatedAt: "2025-03-20T14:30:00Z",
      targetCount: 1250,
      successRate: 76,
      responseRate: 23
    },
    {
      id: 2,
      name: "Product Launch Outreach",
      description: "New feature announcement to all users",
      status: "draft",
      service: "email",
      createdAt: "2025-04-01T09:00:00Z",
      updatedAt: "2025-04-05T11:15:00Z",
      targetCount: 2500,
      successRate: 0,
      responseRate: 0
    },
    {
      id: 3,
      name: "Premium Client Follow-up",
      description: "Follow-up with enterprise clients",
      status: "completed",
      service: "linkedin",
      createdAt: "2025-02-10T14:00:00Z",
      updatedAt: "2025-03-10T16:45:00Z",
      targetCount: 45,
      successRate: 92,
      responseRate: 78
    },
    {
      id: 4,
      name: "Event Invitation",
      description: "Virtual conference invitation",
      status: "active",
      service: "whatsapp",
      createdAt: "2025-03-25T08:30:00Z",
      updatedAt: "2025-04-01T09:45:00Z",
      targetCount: 500,
      successRate: 68,
      responseRate: 42
    },
    {
      id: 5,
      name: "Customer Feedback Survey",
      description: "Annual customer satisfaction survey",
      status: "active",
      service: "email",
      createdAt: "2025-04-05T11:00:00Z",
      updatedAt: "2025-04-10T15:20:00Z",
      targetCount: 3500,
      successRate: 54,
      responseRate: 31
    }
  ];

  // Dummy data for tasks
  const dummyTasks = [
    {
      id: 1,
      title: "Follow up with enterprise leads",
      description: "Send personalized follow-up emails",
      dueDate: "2025-05-15",
      priority: "high",
      completed: false,
      campaignId: 3,
      campaignName: "Premium Client Follow-up"
    },
    {
      id: 2,
      title: "Review campaign analytics",
      description: "Analyze the performance metrics of active campaigns",
      dueDate: "2025-05-02",
      priority: "medium",
      completed: false,
      campaignId: 1,
      campaignName: "Summer Newsletter"
    },
    {
      id: 3,
      title: "Create email template for launch",
      description: "Design new template for product announcement",
      dueDate: "2025-04-28",
      priority: "high",
      completed: true,
      campaignId: 2,
      campaignName: "Product Launch Outreach"
    },
    {
      id: 4,
      title: "Send reminder to event registrants",
      description: "Send WhatsApp reminders about the upcoming event",
      dueDate: "2025-05-05",
      priority: "medium",
      completed: false,
      campaignId: 4,
      campaignName: "Event Invitation"
    },
    {
      id: 5,
      title: "Update contact list",
      description: "Review and update contact database",
      dueDate: "2025-05-10",
      priority: "low",
      completed: false
    },
    {
      id: 6,
      title: "Compile survey results",
      description: "Analyze and report on customer feedback",
      dueDate: "2025-05-20",
      priority: "low",
      completed: false,
      campaignId: 5,
      campaignName: "Customer Feedback Survey"
    }
  ];

  // Dummy data for templates
  const dummyTemplates = [
    {
      id: 1,
      name: "Welcome Email",
      content: "Welcome to our service! We're glad to have you on board...",
      service: "email",
      createdAt: "2025-01-15T10:00:00Z",
      updatedAt: "2025-01-15T10:00:00Z",
      userId: 1
    },
    {
      id: 2,
      name: "Follow-up Message",
      content: "I wanted to follow up on our previous conversation...",
      service: "linkedin",
      createdAt: "2025-02-10T14:00:00Z",
      updatedAt: "2025-02-10T14:00:00Z",
      userId: 1
    },
    {
      id: 3,
      name: "Webinar Invitation",
      content: "You're invited to our exclusive webinar on...",
      service: "email",
      createdAt: "2025-03-05T09:30:00Z",
      updatedAt: "2025-03-05T09:30:00Z",
      userId: 1
    },
    {
      id: 4,
      name: "Product Announcement",
      content: "We're excited to announce our newest product feature...",
      service: "email",
      createdAt: "2025-03-15T11:45:00Z",
      updatedAt: "2025-03-15T11:45:00Z",
      userId: 1
    },
    {
      id: 5,
      name: "Event Reminder",
      content: "Don't forget about our upcoming event tomorrow...",
      service: "whatsapp",
      createdAt: "2025-04-01T08:15:00Z",
      updatedAt: "2025-04-01T08:15:00Z",
      userId: 1
    }
  ];
  
  // Fetch campaigns from API, but fall back to dummy data if empty
  const { data: apiCampaigns = [] } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });
  
  // Fetch tasks from API, but fall back to dummy data if empty
  const { data: apiTasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });
  
  // Fetch templates from API, but fall back to dummy data if empty
  const { data: apiTemplates = [] } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });
  
  // Only use API data, never fallback to dummy data
  const campaigns = apiCampaigns;
  const tasks = apiTasks;
  const templates = apiTemplates;
  
  // Stats
  const stats = [
    {
      title: "Active Campaigns",
      value: campaigns.filter((c: any) => c.status === "active").length,
      icon: <BarChart3 className="text-primary h-5 w-5" />,
      href: "/campaigns"
    },
    {
      title: "Task Completion",
      value: tasks.length > 0 ? 
        `${Math.round((tasks.filter((t: any) => t.completed).length / tasks.length) * 100)}%` : 
        "0%",
      icon: <CheckCircle2 className="text-green-500 h-5 w-5" />,
      href: "/tasks"
    },
    {
      title: "Message Templates",
      value: templates.length,
      icon: <FileText className="text-blue-500 h-5 w-5" />,
      href: "/templates"
    },
    {
      title: "Upcoming Tasks",
      value: tasks.filter((t: any) => !t.completed).length,
      icon: <Calendar className="text-orange-500 h-5 w-5" />,
      href: "/tasks"
    },
  ];
  
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user?.fullName || user?.username}! 👋</h1>
          <p className="text-muted-foreground mt-1">Here's an overview of your outreach campaigns and activities.</p>
        </div>
        
        {/* Quick actions */}
        <div className="flex flex-wrap gap-3">
          <Link href="/campaigns/new">
            <Button size="lg" className="btn-gradient h-12 px-4">
              <MailPlus className="mr-2 h-5 w-5" />
              <span>New Campaign</span>
              <ArrowRight className="ml-2 h-4 w-4 opacity-70" />
            </Button>
          </Link>
          
          <Link href="/templates/new">
            <Button size="lg" variant="outline" className="h-12 px-4">
              <FileText className="mr-2 h-5 w-5" />
              <span>New Template</span>
              <ArrowRight className="ml-2 h-4 w-4 opacity-70" />
            </Button>
          </Link>
          
          <Link href="/tasks">
            <Button size="lg" variant="outline" className="h-12 px-4">
              <ListTodo className="mr-2 h-5 w-5" />
              <span>View Tasks</span>
              <ArrowRight className="ml-2 h-4 w-4 opacity-70" />
            </Button>
          </Link>
          
          <Link href="/taskpilot">
            <Button 
              size="lg" 
              variant="outline" 
              className="h-12 px-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
            >
              <BellRing className="mr-2 h-5 w-5" />
              <span>TaskPilot</span>
              <ArrowRight className="ml-2 h-4 w-4 opacity-70" />
            </Button>
          </Link>
          
          <Link href="/campaigns">
            <Button size="lg" variant="outline" className="h-12 px-4">
              <LayoutDashboard className="mr-2 h-5 w-5" />
              <span>All Campaigns</span>
              <ArrowRight className="ml-2 h-4 w-4 opacity-70" />
            </Button>
          </Link>
          
          <Link href="/analytics">
            <Button size="lg" variant="outline" className="h-12 px-4">
              <BarChart3 className="mr-2 h-5 w-5" />
              <span>Analytics</span>
              <ArrowRight className="ml-2 h-4 w-4 opacity-70" />
            </Button>
          </Link>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="stat-card">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  {stat.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <Link href={stat.href} className="text-sm text-primary flex items-center mt-2 hover:underline">
                  View details <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Recent activity and campaigns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Campaigns */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>Recent Campaigns</CardTitle>
                <Link href="/campaigns" className="text-sm text-primary hover:underline">View all</Link>
              </div>
            </CardHeader>
            <CardContent>
              {campaigns.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No campaigns created yet</p>
                  <Button asChild className="mt-4" variant="outline">
                    <Link href="/campaigns/new">Create your first campaign</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {campaigns.slice(0, 4).map((campaign: any) => (
                    <div key={campaign.id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div>
                        <h3 className="font-medium">{campaign.name}</h3>
                        <p className="text-sm text-muted-foreground">{campaign.service}</p>
                      </div>
                      <div className="flex items-center">
                        <div className={`px-2 py-1 rounded text-xs font-medium
                          ${campaign.status === 'active' ? 'bg-success/10 text-success' : ''}
                          ${campaign.status === 'draft' ? 'bg-warning/10 text-warning' : ''}
                          ${campaign.status === 'completed' ? 'bg-muted text-muted-foreground' : ''}
                        `}>
                          {campaign.status}
                        </div>
                        <Button asChild variant="ghost" size="icon" className="ml-2">
                          <Link href={`/campaigns/${campaign.id}`}><ArrowRight className="h-4 w-4" /></Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Upcoming Tasks */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle>Upcoming Tasks</CardTitle>
                <Link href="/tasks" className="text-sm text-primary hover:underline">View all</Link>
              </div>
            </CardHeader>
            <CardContent>
              {tasks.filter((t: any) => !t.completed).length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted-foreground">No upcoming tasks</p>
                  <Button asChild className="mt-4" variant="outline">
                    <Link href="/tasks">Create a task</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {tasks
                    .filter((t: any) => !t.completed)
                    .slice(0, 4)
                    .map((task: any) => (
                      <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center">
                          <div className={`w-3 h-3 rounded-full mr-3 
                            ${task.priority === 'high' ? 'bg-destructive' : ''}
                            ${task.priority === 'medium' ? 'bg-warning' : ''}
                            ${task.priority === 'low' ? 'bg-success' : ''}
                          `} />
                          <div>
                            <h3 className="font-medium">{task.title}</h3>
                            <p className="text-xs text-muted-foreground">
                              {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                            </p>
                          </div>
                        </div>
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/tasks?id=${task.id}`}><ArrowRight className="h-4 w-4" /></Link>
                        </Button>
                      </div>
                    ))
                  }
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        
        {/* AI Campaign Assistant */}
        <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border-none">
          <CardContent className="flex flex-col md:flex-row items-center justify-between p-6">
            <div>
              <h3 className="text-xl font-bold mb-2">AI Campaign Assistant</h3>
              <p className="text-muted-foreground max-w-md">
                Let AI help you create personalized outreach campaigns with tailored messages and follow-up schedules.
              </p>
            </div>
            <Button className="btn-gradient mt-4 md:mt-0" size="lg">
              <Zap className="mr-2 h-5 w-5" /> Create AI Campaign
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
