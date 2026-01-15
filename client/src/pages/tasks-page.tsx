import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import AppLayout from "@/components/layout/app-layout";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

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
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Textarea } from "@/components/ui/textarea";

// Icons
import {
  CalendarIcon,
  CheckCircle2,
  Clock,
  Filter,
  Loader2,
  MoreHorizontal,
  PlusCircle,
  Save,
  Search,
  SortAsc,
  Tag,
  Trash2,
  UserCircle,
  CalendarRange,
  ListFilter,
  LayoutDashboard,
  ListChecks,
  AlertCircle,
  Calendar,
  Bell,
} from "lucide-react";

type Task = {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
  campaignId?: number;
  campaignName?: string;
};

type Campaign = {
  id: number;
  name: string;
  description: string;
  status: string;
  service: string;
};

// Task form schema
const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.enum(["high", "medium", "low"]),
  campaignId: z.number().optional(),
});

type TaskFormValues = z.infer<typeof taskSchema>;

export default function TasksPage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("dueDate");
  const [filterCompleted, setFilterCompleted] = useState<string>("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activeTab, setActiveTab] = useState("list");
  
  // Extract campaignId from URL if present (e.g., /tasks?campaignId=123)
  const [preselectedCampaignId, setPreselectedCampaignId] = useState<number | undefined>(undefined);
  
  useEffect(() => {
    // Parse URL query parameters to check for campaignId
    const params = new URLSearchParams(window.location.search);
    const campaignId = params.get('campaignId');
    if (campaignId) {
      const id = parseInt(campaignId);
      if (!isNaN(id)) {
        setPreselectedCampaignId(id);
        // Automatically open the create task dialog when a campaignId is provided
        setIsCreateDialogOpen(true);
      }
    }
  }, [location]);

  // Query for fetching tasks
  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  // Query for fetching campaigns (for the dropdown in the task form)
  const { data: campaigns = [] } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  // Form for creating/editing tasks
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      dueDate: "",
      priority: "medium",
    },
  });

  // Mutation for toggling task completion status
  const toggleTaskCompletionMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: number; completed: boolean }) => {
      const res = await apiRequest("PUT", `/api/tasks/${id}`, { completed });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Task updated",
        description: "Task status has been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error updating task",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Mutation for creating/updating tasks
  const saveTaskMutation = useMutation({
    mutationFn: async (data: TaskFormValues & { id?: number }) => {
      const { id, ...rest } = data;
      
      // Format task data properly for backend validation
      const taskData = {
        ...rest,
        // Convert string date to Date object if present
        dueDate: rest.dueDate ? new Date(rest.dueDate).toISOString() : undefined,
        // Make sure priority is a string
        priority: rest.priority?.toString() || "medium"
      };
      
      console.log('Sending task data to server:', taskData);
      
      if (id) {
        // Update existing task
        const res = await apiRequest("PUT", `/api/tasks/${id}`, taskData);
        return await res.json();
      } else {
        // Create new task
        const res = await apiRequest("POST", "/api/tasks", taskData);
        return await res.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setIsCreateDialogOpen(false);
      setSelectedTask(null);
      form.reset();
      toast({
        title: "Success",
        description: "Task has been saved.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error saving task",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Mutation for deleting tasks
  const deleteTaskMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/tasks/${id}`);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setSelectedTask(null);
      setIsCreateDialogOpen(false);
      toast({
        title: "Task deleted",
        description: "The task has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error deleting task",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter((task) => {
      // Filter by search query
      if (
        searchQuery &&
        !task.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !task.description?.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Filter by priority
      if (filterPriority && filterPriority !== "all" && task.priority !== filterPriority) {
        return false;
      }

      // Filter by completion status
      if (filterCompleted === "completed" && !task.completed) {
        return false;
      }
      if (filterCompleted === "pending" && task.completed) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      // Sort tasks
      if (sortBy === "dueDate") {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      if (sortBy === "priority") {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return (
          priorityOrder[a.priority as keyof typeof priorityOrder] -
          priorityOrder[b.priority as keyof typeof priorityOrder]
        );
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

  // Prepare task statistics for dashboard view
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
    highPriority: tasks.filter((t) => t.priority === "high" && !t.completed).length,
    dueSoon: tasks.filter(
      (t) => !t.completed && new Date(t.dueDate) <= new Date(Date.now() + 86400000 * 3)
    ).length,
  };

  // Open task create/edit dialog
  const openTaskDialog = (task?: Task) => {
    if (task) {
      // Edit existing task
      form.reset({
        title: task.title,
        description: task.description,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : undefined,
        priority: task.priority,
        campaignId: task.campaignId,
      });
      setSelectedTask(task);
    } else {
      // Create new task
      form.reset({
        title: "",
        description: "",
        dueDate: "",
        priority: "medium",
      });
      setSelectedTask(null);
    }
    setIsCreateDialogOpen(true);
  };

  // Submit task form
  const onSubmit = (data: TaskFormValues) => {
    if (selectedTask) {
      // Update existing task
      saveTaskMutation.mutate({ ...data, id: selectedTask.id });
    } else {
      // Create new task
      saveTaskMutation.mutate(data);
    }
  };

  // Handle task deletion
  const handleDeleteTask = () => {
    if (selectedTask) {
      deleteTaskMutation.mutate(selectedTask.id);
    }
  };

  // Toggle task completion status
  const toggleTaskCompletion = (task: Task) => {
    toggleTaskCompletionMutation.mutate({
      id: task.id,
      completed: !task.completed,
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Task Management</h1>
            <p className="text-muted-foreground">Track and manage your outreach tasks</p>
          </div>
          <div className="flex space-x-2">
            <Button 
              className="btn-gradient" 
              onClick={() => openTaskDialog()}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Task
            </Button>
          </div>
        </div>

        {/* View selector */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="list" className="flex items-center">
              <ListChecks className="mr-2 h-4 w-4" />
              List View
            </TabsTrigger>
            <TabsTrigger value="board" className="flex items-center">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Board View
            </TabsTrigger>
          </TabsList>

          {/* Content based on active tab */}
          <TabsContent value="list" className="space-y-6 mt-4">
          {/* Filters and Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search tasks..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Select
                    value={filterPriority}
                    onValueChange={setFilterPriority}
                  >
                    <SelectTrigger className="w-[130px]">
                      <div className="flex items-center">
                        <Tag className="mr-2 h-3.5 w-3.5" />
                        <SelectValue placeholder="Priority" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priorities</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select
                    value={filterCompleted}
                    onValueChange={setFilterCompleted}
                  >
                    <SelectTrigger className="w-[130px]">
                      <div className="flex items-center">
                        <ListFilter className="mr-2 h-3.5 w-3.5" />
                        <SelectValue placeholder="Status" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tasks</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[130px]">
                      <div className="flex items-center">
                        <SortAsc className="mr-2 h-3.5 w-3.5" />
                        <SelectValue placeholder="Sort by" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dueDate">Due Date</SelectItem>
                      <SelectItem value="priority">Priority</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Task List */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredTasks.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-8">
                  <div className="rounded-full bg-muted p-3">
                    <ListChecks className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">No tasks found</h3>
                  <p className="text-sm text-muted-foreground text-center max-w-md mt-2">
                    {searchQuery || filterPriority || filterCompleted !== "all"
                      ? "Try adjusting your filters to see more results"
                      : "Create your first task to get started"}
                  </p>
                  <Button
                    className="mt-4"
                    onClick={() => openTaskDialog()}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Task
                  </Button>
                </CardContent>
              </Card>
            ) : (
              filteredTasks.map((task) => (
                <Card key={task.id} className={task.completed ? "opacity-60" : ""}>
                  <CardContent className="p-4">
                    <div className="flex justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <Checkbox
                          checked={task.completed}
                          className="mt-1"
                          onCheckedChange={() => toggleTaskCompletion(task)}
                        />
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center justify-between">
                            <h3 
                              className={`font-medium text-base ${task.completed ? "line-through text-muted-foreground" : ""}`}
                              onClick={() => openTaskDialog(task)}
                              style={{ cursor: "pointer" }}
                            >
                              {task.title}
                            </h3>
                            <div className="flex gap-2">
                              <Badge
                                variant={task.priority === "high" ? "destructive" : task.priority === "medium" ? "default" : "outline"}
                                className="capitalize"
                              >
                                {task.priority}
                              </Badge>
                              {task.campaignName && (
                                <Badge variant="secondary" className="text-xs">
                                  {task.campaignName}
                                </Badge>
                              )}
                            </div>
                          </div>
                          {task.description && (
                            <p className="text-sm text-muted-foreground">
                              {task.description}
                            </p>
                          )}
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                            {task.dueDate && (
                              <div className="flex items-center">
                                <CalendarIcon className="mr-1 h-3 w-3" />
                                {new Date(task.dueDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openTaskDialog(task)}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="board" className="space-y-6">
          {/* Task Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Task Statistics */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{taskStats.total}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {taskStats.completed} completed, {taskStats.pending} pending
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {taskStats.total > 0
                    ? `${Math.round((taskStats.completed / taskStats.total) * 100)}%`
                    : "0%"}
                </div>
                <div className="w-full bg-secondary/30 rounded-full h-2.5 mt-2">
                  <div
                    className="bg-primary h-2.5 rounded-full"
                    style={{
                      width: `${taskStats.total > 0
                        ? Math.round((taskStats.completed / taskStats.total) * 100)
                        : 0}%`,
                    }}
                  ></div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  <div className="flex items-center">
                    <AlertCircle className="h-4 w-4 text-destructive mr-1" />
                    High Priority
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{taskStats.highPriority}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Tasks requiring immediate attention
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-orange-500 mr-1" />
                    Due Soon
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{taskStats.dueSoon}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Tasks due in the next 3 days
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Task Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Not Started */}
            <Card>
              <CardHeader className="pb-2 border-b">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">To Do</CardTitle>
                  <Badge variant="outline">
                    {filteredTasks.filter(t => !t.completed).length}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-3 space-y-3">
                {filteredTasks
                  .filter(t => !t.completed)
                  .slice(0, 5)
                  .map(task => (
                    <div
                      key={task.id}
                      className="border rounded-md p-3 cursor-pointer hover:border-primary transition-colors"
                      onClick={() => openTaskDialog(task)}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-2 h-2 rounded-full mt-1.5 ${
                          task.priority === "high" ? "bg-destructive" :
                          task.priority === "medium" ? "bg-amber-500" :
                          "bg-green-500"
                        }`} />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{task.title}</h4>
                          {task.dueDate && (
                            <div className="text-xs text-muted-foreground flex items-center mt-1">
                              <Clock className="h-3 w-3 mr-1" />
                              {new Date(task.dueDate).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                        <Checkbox
                          checked={task.completed}
                          onCheckedChange={() => toggleTaskCompletion(task)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                    </div>
                  ))
                }

                {filteredTasks.filter(t => !t.completed).length === 0 && (
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No pending tasks
                  </div>
                )}

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => openTaskDialog()}
                >
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              </CardContent>
            </Card>

            {/* In Progress */}
            <Card>
              <CardHeader className="pb-2 border-b">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">Today's Tasks</CardTitle>
                  <Badge variant="outline">
                    {filteredTasks.filter(t => {
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      const taskDate = new Date(t.dueDate);
                      taskDate.setHours(0, 0, 0, 0);
                      return !t.completed && taskDate.getTime() === today.getTime();
                    }).length}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-3 space-y-3">
                {filteredTasks
                  .filter(t => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const taskDate = new Date(t.dueDate);
                    taskDate.setHours(0, 0, 0, 0);
                    return !t.completed && taskDate.getTime() === today.getTime();
                  })
                  .map(task => (
                    <div
                      key={task.id}
                      className="border rounded-md p-3 cursor-pointer hover:border-primary transition-colors"
                      onClick={() => openTaskDialog(task)}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-2 h-2 rounded-full mt-1.5 ${
                          task.priority === "high" ? "bg-destructive" :
                          task.priority === "medium" ? "bg-amber-500" :
                          "bg-green-500"
                        }`} />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{task.title}</h4>
                          {task.dueDate && (
                            <div className="text-xs text-muted-foreground flex items-center mt-1">
                              <Bell className="h-3 w-3 mr-1" />
                              Due today
                            </div>
                          )}
                        </div>
                        <Checkbox
                          checked={task.completed}
                          onCheckedChange={() => toggleTaskCompletion(task)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                    </div>
                  ))
                }

                {filteredTasks.filter(t => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  const taskDate = new Date(t.dueDate);
                  taskDate.setHours(0, 0, 0, 0);
                  return !t.completed && taskDate.getTime() === today.getTime();
                }).length === 0 && (
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No tasks due today
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Completed */}
            <Card>
              <CardHeader className="pb-2 border-b">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base">Completed</CardTitle>
                  <Badge variant="outline">
                    {filteredTasks.filter(t => t.completed).length}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-3 space-y-3">
                {filteredTasks
                  .filter(t => t.completed)
                  .slice(0, 5)
                  .map(task => (
                    <div
                      key={task.id}
                      className="border rounded-md p-3 cursor-pointer hover:border-primary transition-colors opacity-60"
                      onClick={() => openTaskDialog(task)}
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm line-through">{task.title}</h4>
                          <div className="text-xs text-muted-foreground flex items-center mt-1">
                            <UserCircle className="h-3 w-3 mr-1" />
                            Completed
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                }

                {filteredTasks.filter(t => t.completed).length === 0 && (
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No completed tasks
                  </div>
                )}

                {filteredTasks.filter(t => t.completed).length > 5 && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setFilterCompleted("completed");
                      setActiveTab("list");
                    }}
                  >
                    View All Completed
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recently Completed */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle>Upcoming Schedule</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setActiveTab("list")}
                >
                  <CalendarRange className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>
              <CardDescription>
Upcoming tasks for the next 7 days              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredTasks
                  .filter(t => {
                    const today = new Date();
                    const next7Days = new Date(today);
                    next7Days.setDate(today.getDate() + 7);
                    const taskDate = new Date(t.dueDate);
                    return (
                      !t.completed && 
                      taskDate >= today && 
                      taskDate <= next7Days
                    );
                  })
                  .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                  .slice(0, 5)
                  .map(task => {
                    const dueDate = new Date(task.dueDate);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const tomorrow = new Date(today);
                    tomorrow.setDate(tomorrow.getDate() + 1);
                    tomorrow.setHours(0, 0, 0, 0);
                    
                    let dateLabel = dueDate.toLocaleDateString();
                    if (dueDate.getTime() === today.getTime()) {
                      dateLabel = "Today";
                    } else if (dueDate.getTime() === tomorrow.getTime()) {
                      dateLabel = "Tomorrow";
                    }
                    
                    return (
                      <div key={task.id} className="flex items-center">
                        <div className="mr-4 text-sm text-muted-foreground w-24">{dateLabel}</div>
                        <div className="flex-1 border-l pl-4 py-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm">{task.title}</span>
                            <Badge
                              variant={task.priority === "high" ? "destructive" : task.priority === "medium" ? "default" : "outline"}
                              className="capitalize text-xs"
                            >
                              {task.priority}
                            </Badge>
                          </div>
                          {task.campaignName && (
                            <span className="text-xs text-muted-foreground">
                              Campaign: {task.campaignName}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                }
                
                {filteredTasks.filter(t => {
                  const today = new Date();
                  const next7Days = new Date(today);
                  next7Days.setDate(today.getDate() + 7);
                  const taskDate = new Date(t.dueDate);
                  return (
                    !t.completed && 
                    taskDate >= today && 
                    taskDate <= next7Days
                  );
                }).length === 0 && (
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No upcoming tasks for the next 7 days
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        </Tabs>

        {/* Create/Edit Task Dialog */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>
                {selectedTask ? "Edit Task" : "Create New Task"}
              </DialogTitle>
              <DialogDescription>
                {selectedTask
                  ? "Update the details of your task"
                  : "Add a new task to your list"}
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter task title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter task description"
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="dueDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Due Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Priority</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="campaignId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Related Campaign (Optional)</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(parseInt(value))}
                        defaultValue={field.value?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a campaign" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          {campaigns.map((campaign: any) => (
                            <SelectItem
                              key={campaign.id}
                              value={campaign.id.toString()}
                            >
                              {campaign.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Optionally associate this task with a campaign
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <DialogFooter className="flex justify-between sm:justify-between">
                  {selectedTask && (
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={handleDeleteTask}
                      disabled={deleteTaskMutation.isPending}
                    >
                      {deleteTaskMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4 mr-2" />
                      )}
                      Delete
                    </Button>
                  )}
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsCreateDialogOpen(false);
                        setSelectedTask(null);
                        form.reset();
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="btn-gradient"
                      disabled={saveTaskMutation.isPending}
                    >
                      {saveTaskMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Save Task
                        </>
                      )}
                    </Button>
                  </div>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
