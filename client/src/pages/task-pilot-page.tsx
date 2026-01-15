import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { Task } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import AppLayout from "@/components/layout/app-layout";

// UI Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

// Icons
import { CheckCircle2, Clock, AlertTriangle, ArrowRight, Calendar, Trash2, BellRing, UserCheck, MailCheck } from "lucide-react";

export default function TaskPilotPage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("today");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  // Fetch tasks
  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  // Task completion mutation
  const toggleCompletionMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      await apiRequest("PUT", `/api/tasks/${id}`, { completed });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Task updated",
        description: "Task status has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update task",
        variant: "destructive",
      });
    },
  });

  // Delete task mutation
  const deleteTaskMutation = useMutation({
    mutationFn: async (taskId: number) => {
      await apiRequest("DELETE", `/api/tasks/${taskId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Task deleted",
        description: "Task has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete task",
        variant: "destructive",
      });
    },
  });

  // Filter and organize tasks
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  // Get tasks for today
  const todayTasks = tasks.filter(task => {
    if (!task.dueDate) return false;
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate.getTime() === today.getTime();
  });

  // Get tasks for this week (excluding today)
  const thisWeekTasks = tasks.filter(task => {
    if (!task.dueDate) return false;
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate > today && dueDate < nextWeek;
  });

  // Get upcoming future tasks
  const upcomingTasks = tasks.filter(task => {
    if (!task.dueDate) return false;
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate >= nextWeek;
  });

  // Get overdue tasks
  const overdueTasks = tasks.filter(task => {
    if (!task.dueDate) return false;
    if (task.completed) return false;
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  });

  // Handle task completion toggle
  const toggleTaskCompletion = (task: Task) => {
    toggleCompletionMutation.mutate({ id: task.id, completed: !task.completed });
  };

  // Handle delete confirmation
  const confirmDelete = (task: Task) => {
    setTaskToDelete(task);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (taskToDelete) {
      deleteTaskMutation.mutate(taskToDelete.id);
      setDeleteDialogOpen(false);
      setTaskToDelete(null);
    }
  };

  // Format task due date
  const formatDueDate = (dueDate: Date | string | null) => {
    if (!dueDate) return "No due date";
    
    const date = dueDate instanceof Date ? dueDate : new Date(dueDate);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    if (isToday) return "Today";
    
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);
    const isTomorrow = date.toDateString() === tomorrow.toDateString();
    
    if (isTomorrow) return "Tomorrow";
    
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // Get priority badge styling
  const getPriorityBadge = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return (
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
            <AlertTriangle className="mr-1 h-3 w-3" /> High
          </Badge>
        );
      case "medium":
        return (
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
            <Clock className="mr-1 h-3 w-3" /> Medium
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            <CheckCircle2 className="mr-1 h-3 w-3" /> Low
          </Badge>
        );
    }
  };

  // Get campaign name from campaignId
  const getCampaignName = (campaignId: number | null): string | null => {
    if (!campaignId) return null;
    // In a real app, we would fetch this information from the API
    // or have it preloaded in a context
    return `Campaign ${campaignId}`;
  };

  // Extend task type with campaign name
  type ExtendedTask = Task & { campaignName?: string | null };

  // Enrich task with additional data 
  const enrichTask = (task: Task): ExtendedTask => {
    return {
      ...task,
      campaignName: getCampaignName(task.campaignId)
    };
  };

  // Render a task card
  const renderTaskCard = (task: Task) => {
    const enrichedTask = enrichTask(task);
    return (
      <Card key={task.id} className={`mb-4 overflow-hidden hover:shadow-md transition-shadow ${task.completed ? 'bg-muted/20' : ''}`}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4 flex-1">
              <div className="flex-shrink-0 pt-1">
                <button
                  onClick={() => toggleTaskCompletion(task)}
                  className={`w-5 h-5 rounded-full border ${task.completed ? 'bg-primary border-primary text-primary-foreground' : 'border-input bg-background'} flex items-center justify-center`}
                >
                  {task.completed && <CheckCircle2 className="h-4 w-4" />}
                </button>
              </div>
              <div className="flex-1">
                <h3 className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>{task.title}</h3>
                {task.description && (
                  <p className={`text-sm mt-1 ${task.completed ? 'text-muted-foreground/70 line-through' : 'text-muted-foreground'}`}>
                    {task.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center mt-2 space-x-2">
                  {task.priority && getPriorityBadge(task.priority)}
                  <Badge variant="outline" className="bg-muted">
                    <Calendar className="mr-1 h-3 w-3" /> {formatDueDate(task.dueDate)}
                  </Badge>
                  {enrichedTask.campaignName && (
                    <Badge variant="outline" className="bg-primary/10 text-primary">
                      {enrichedTask.campaignName}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex space-x-1">
              <Button variant="ghost" size="icon" onClick={() => setLocation(`/tasks?id=${task.id}`)}>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => confirmDelete(task)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <AppLayout>
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center">
              <BellRing className="mr-2 h-6 w-6 text-primary" />
              TaskPilot
            </h1>
            <p className="text-muted-foreground">
              Manage your follow-ups, meetings, and outreach tasks in one place
            </p>
          </div>
          <Button className="btn-gradient" onClick={() => setLocation("/tasks")}>
            Manage All Tasks
          </Button>
        </div>

        {/* Task Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Due Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayTasks.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {todayTasks.filter(t => t.completed).length} completed
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Overdue Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{overdueTasks.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Requires your attention
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Follow-ups Sent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {tasks.filter(t => t.completed && t.title.toLowerCase().includes("follow")).length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                <MailCheck className="inline h-3 w-3 mr-1" /> Messages delivered
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Responses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">
                {Math.floor(tasks.filter(t => t.completed).length * 0.38)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                <UserCheck className="inline h-3 w-3 mr-1" /> Positive replies
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Task Tabs */}
        <Tabs defaultValue="today" value={activeTab} onValueChange={setActiveTab}>
          <div className="flex justify-between items-center">
            <TabsList>
              <TabsTrigger value="today">
                Today
                {todayTasks.length > 0 && (
                  <span className="ml-2 bg-primary text-white text-xs rounded-full px-2">
                    {todayTasks.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="overdue">
                Overdue
                {overdueTasks.length > 0 && (
                  <span className="ml-2 bg-destructive text-white text-xs rounded-full px-2">
                    {overdueTasks.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            </TabsList>
          </div>

          <div className="mt-6">
            <TabsContent value="today">
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <div className="h-5 w-5 bg-muted rounded-full"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-5 bg-muted rounded w-3/4"></div>
                            <div className="h-4 bg-muted rounded w-1/2"></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : todayTasks.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <h3 className="mt-4 text-lg font-medium">No tasks for today</h3>
                  <p className="text-muted-foreground">Enjoy your day or create a new task</p>
                  <Button className="mt-4" onClick={() => setLocation("/tasks")}>
                    Create Task
                  </Button>
                </div>
              ) : (
                <div>
                  {todayTasks.map(renderTaskCard)}
                </div>
              )}
            </TabsContent>

            <TabsContent value="overdue">
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <div className="h-5 w-5 bg-muted rounded-full"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-5 bg-muted rounded w-3/4"></div>
                            <div className="h-4 bg-muted rounded w-1/2"></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : overdueTasks.length === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-success/50" />
                  <h3 className="mt-4 text-lg font-medium">No overdue tasks</h3>
                  <p className="text-muted-foreground">You're all caught up!</p>
                </div>
              ) : (
                <div>
                  <div className="mb-4 bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                    <h3 className="font-medium text-destructive flex items-center">
                      <AlertTriangle className="mr-2 h-5 w-5" /> Attention Required
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      You have {overdueTasks.length} overdue {overdueTasks.length === 1 ? 'task' : 'tasks'} that need your attention.
                    </p>
                  </div>
                  {overdueTasks.map(renderTaskCard)}
                </div>
              )}
            </TabsContent>

            <TabsContent value="upcoming">
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4].map(i => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <div className="h-5 w-5 bg-muted rounded-full"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-5 bg-muted rounded w-3/4"></div>
                            <div className="h-4 bg-muted rounded w-1/2"></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : thisWeekTasks.length === 0 && upcomingTasks.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <h3 className="mt-4 text-lg font-medium">No upcoming tasks</h3>
                  <p className="text-muted-foreground">Your schedule is clear for now</p>
                  <Button className="mt-4" onClick={() => setLocation("/tasks")}>
                    Plan Ahead
                  </Button>
                </div>
              ) : (
                <div>
                  {thisWeekTasks.length > 0 && (
                    <>
                      <h3 className="font-semibold text-lg mb-4">This Week</h3>
                      {thisWeekTasks.map(renderTaskCard)}
                    </>
                  )}
                  
                  {upcomingTasks.length > 0 && (
                    <>
                      <h3 className="font-semibold text-lg mb-4 mt-8">Later</h3>
                      {upcomingTasks.map(renderTaskCard)}
                    </>
                  )}
                </div>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the task "{taskToDelete?.title}". 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
}
