import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import AppLayout from "@/components/layout/app-layout";

// UI Components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

// Charts
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Icons
import {
  TrendingUp,
  Users,
  BarChart2,
  Activity,
  Mail,
  Phone,
  MessageSquare,
  Clock,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronUp,
  ChevronDown,
  PieChart as PieChartIcon,
} from "lucide-react";

// Mock data for analytics
const overviewData = {
  stats: [
    { name: "Total Campaigns", value: 24, change: 8.2, icon: BarChart2 },
    { name: "Total Contacts", value: 1423, change: 12.5, icon: Users },
    { name: "Engagement Rate", value: "32%", change: -2.3, icon: Activity },
    { name: "Response Rate", value: "18%", change: 4.1, icon: TrendingUp },
  ],
  recentActivity: [
    { type: "campaign", name: "Sales Q2 Outreach", status: "active", time: "2h ago" },
    { type: "response", name: "John Smith", message: "Interested in a demo", time: "5h ago" },
    { type: "task", name: "Follow up with leads", status: "completed", time: "Yesterday" },
    { type: "campaign", name: "Marketing Newsletter", status: "scheduled", time: "2d ago" },
  ],
  timeData: [
    { date: "Jan", campaigns: 4, responses: 12, leads: 2 },
    { date: "Feb", campaigns: 5, responses: 18, leads: 3 },
    { date: "Mar", campaigns: 7, responses: 24, leads: 5 },
    { date: "Apr", campaigns: 6, responses: 20, leads: 4 },
    { date: "May", campaigns: 9, responses: 32, leads: 7 },
    { date: "Jun", campaigns: 8, responses: 28, leads: 6 },
    { date: "Jul", campaigns: 12, responses: 40, leads: 9 },
  ],
};

const campaignData = {
  performance: [
    { name: "Sales Q2", sent: 250, opened: 150, responded: 45, converted: 12 },
    { name: "New Features", sent: 180, opened: 130, responded: 50, converted: 15 },
    { name: "Webinar Invite", sent: 320, opened: 210, responded: 65, converted: 20 },
    { name: "Product Update", sent: 150, opened: 100, responded: 30, converted: 8 },
    { name: "Customer Survey", sent: 200, opened: 120, responded: 40, converted: 10 },
  ],
  statuses: [
    { name: "Active", value: 12 },
    { name: "Completed", value: 8 },
    { name: "Draft", value: 4 },
    { name: "Paused", value: 2 },
  ],
  engagement: [
    { time: "Week 1", rate: 28 },
    { time: "Week 2", rate: 32 },
    { time: "Week 3", rate: 36 },
    { time: "Week 4", rate: 30 },
    { time: "Week 5", rate: 34 },
    { time: "Week 6", rate: 38 },
    { time: "Week 7", rate: 42 },
    { time: "Week 8", rate: 38 },
  ],
};

const channelData = {
  distribution: [
    { name: "Email", value: 45 },
    { name: "LinkedIn", value: 30 },
    { name: "WhatsApp", value: 15 },
    { name: "Other", value: 10 },
  ],
  performance: [
    { channel: "Email", openRate: 28, responseRate: 12, conversionRate: 3 },
    { channel: "LinkedIn", openRate: 35, responseRate: 18, conversionRate: 5 },
    { channel: "WhatsApp", openRate: 42, responseRate: 22, conversionRate: 6 },
    { channel: "Phone", openRate: 50, responseRate: 25, conversionRate: 8 },
  ],
  timeline: [
    { month: "Jan", email: 120, linkedin: 80, whatsapp: 40 },
    { month: "Feb", email: 130, linkedin: 90, whatsapp: 45 },
    { month: "Mar", email: 140, linkedin: 100, whatsapp: 50 },
    { month: "Apr", email: 150, linkedin: 110, whatsapp: 55 },
    { month: "May", email: 160, linkedin: 120, whatsapp: 60 },
    { month: "Jun", email: 170, linkedin: 130, whatsapp: 65 },
  ],
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const { user } = useAuth();

  // This function will be replaced when integrating with real APIs
  const fetchAnalyticsData = (section: string) => {
    // In a real implementation, this would call external APIs
    // For example, OpenAI API to generate insights or
    // LinkedIn/WhatsApp APIs for real channel data
    console.log(`Fetching ${section} analytics data from API`);
    
    // Return mock data for now
    switch (section) {
      case "overview":
        return overviewData;
      case "campaigns":
        return campaignData;
      case "channels":
        return channelData;
      default:
        return overviewData;
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Analytics & Insights</h1>
            <p className="text-muted-foreground">Track campaign performance and channel effectiveness</p>
          </div>
        </div>

        {/* Analytics Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="overview" className="flex items-center">
              <Activity className="mr-2 h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="campaigns" className="flex items-center">
              <BarChart2 className="mr-2 h-4 w-4" />
              Campaigns
            </TabsTrigger>
            <TabsTrigger value="channels" className="flex items-center">
              <Mail className="mr-2 h-4 w-4" />
              Channels
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6 mt-4">
            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {overviewData.stats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {stat.name}
                        </p>
                        <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                      </div>
                      <div className="rounded-full bg-primary/10 p-2">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center">
                      <div className={`flex items-center text-xs ${stat.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {stat.change > 0 ? (
                          <ChevronUp className="h-3 w-3 mr-1" />
                        ) : (
                          <ChevronDown className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(stat.change)}%
                      </div>
                      <span className="text-xs text-muted-foreground ml-1">vs last month</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Activity and Trend */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Activity */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                  <CardDescription>Latest updates from your campaigns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {overviewData.recentActivity.map((activity, i) => (
                      <div key={i} className="flex items-start">
                        <div className="rounded-full bg-primary/10 p-2 mr-3">
                          {activity.type === 'campaign' && <BarChart2 className="h-4 w-4 text-primary" />}
                          {activity.type === 'response' && <MessageSquare className="h-4 w-4 text-primary" />}
                          {activity.type === 'task' && <CheckCircle className="h-4 w-4 text-primary" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <p className="text-sm font-medium">{activity.name}</p>
                            <span className="text-xs text-muted-foreground">{activity.time}</span>
                          </div>
                          <div className="mt-1">
                            {activity.status && (
                              <Badge 
                                variant={activity.status === 'active' ? 'default' : 
                                         activity.status === 'completed' ? 'outline' : 'secondary'}
                                className="text-xs"
                              >
                                {activity.status}
                              </Badge>
                            )}
                            {activity.message && (
                              <p className="text-xs text-muted-foreground">{activity.message}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Trend */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Performance Trend</CardTitle>
                  <CardDescription>Campaign activity over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={overviewData.timeData}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="colorCampaigns" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorResponses" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ffc658" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#ffc658" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="date" />
                        <YAxis />
                        <CartesianGrid strokeDasharray="3 3" />
                        <Tooltip />
                        <Legend />
                        <Area type="monotone" dataKey="campaigns" stroke="#8884d8" fillOpacity={1} fill="url(#colorCampaigns)" />
                        <Area type="monotone" dataKey="responses" stroke="#82ca9d" fillOpacity={1} fill="url(#colorResponses)" />
                        <Area type="monotone" dataKey="leads" stroke="#ffc658" fillOpacity={1} fill="url(#colorLeads)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Campaigns Tab */}
          <TabsContent value="campaigns" className="space-y-6 mt-4">
            {/* Campaign Status Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle className="text-lg">Campaign Status</CardTitle>
                  <CardDescription>Distribution by current status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={campaignData.statuses}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {campaignData.statuses.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Campaign Engagement */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Engagement Rate</CardTitle>
                  <CardDescription>Weekly campaign engagement trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={campaignData.engagement}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="time" />
                        <YAxis />
                        <CartesianGrid strokeDasharray="3 3" />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="rate"
                          stroke="#8884d8"
                          fillOpacity={1}
                          fill="url(#colorRate)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Campaign Performance Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Campaign Performance</CardTitle>
                <CardDescription>Comparison across key metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={campaignData.performance}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="sent" stackId="a" fill="#8884d8" name="Sent" />
                      <Bar dataKey="opened" stackId="a" fill="#82ca9d" name="Opened" />
                      <Bar dataKey="responded" stackId="a" fill="#ffc658" name="Responded" />
                      <Bar dataKey="converted" stackId="a" fill="#ff8042" name="Converted" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Channels Tab */}
          <TabsContent value="channels" className="space-y-6 mt-4">
            {/* Channel Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle className="text-lg">Channel Distribution</CardTitle>
                  <CardDescription>Outreach by channel type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={channelData.distribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {channelData.distribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Channel Activity */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Channel Activity</CardTitle>
                  <CardDescription>Monthly messages by channel</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={channelData.timeline}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="colorEmail" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1} />
                          </linearGradient>
                          <linearGradient id="colorLinkedin" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#82ca9d" stopOpacity={0.1} />
                          </linearGradient>
                          <linearGradient id="colorWhatsapp" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ffc658" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#ffc658" stopOpacity={0.1} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="month" />
                        <YAxis />
                        <CartesianGrid strokeDasharray="3 3" />
                        <Tooltip />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="email"
                          stroke="#8884d8"
                          fillOpacity={1}
                          fill="url(#colorEmail)"
                          name="Email"
                        />
                        <Area
                          type="monotone"
                          dataKey="linkedin"
                          stroke="#82ca9d"
                          fillOpacity={1}
                          fill="url(#colorLinkedin)"
                          name="LinkedIn"
                        />
                        <Area
                          type="monotone"
                          dataKey="whatsapp"
                          stroke="#ffc658"
                          fillOpacity={1}
                          fill="url(#colorWhatsapp)"
                          name="WhatsApp"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Channel Performance Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Channel Performance</CardTitle>
                <CardDescription>Effectiveness by key metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={channelData.performance}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      layout="vertical"
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="channel" type="category" />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="openRate" fill="#8884d8" name="Open Rate %" />
                      <Bar dataKey="responseRate" fill="#82ca9d" name="Response Rate %" />
                      <Bar dataKey="conversionRate" fill="#ffc658" name="Conversion Rate %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}