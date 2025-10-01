import { useState, useEffect } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Users,
  MessageSquare,
  FileText,
  BarChart3,
  Edit,
  Eye,
  Menu,
} from "lucide-react";
import AdminNavigation from "@/components/admin/AdminNavigation";
import QueryManagement from "@/components/admin/QueryManagement";
import UserManagement from "@/components/admin/UserManagement";
import ContentManagement from "@/components/admin/ContentManagement";
import AnalyticsDashboard from "@/components/admin/AnalyticsDashboard";

// Using the IQuery interface based on the model you provided
// It's good practice to have a shared types file for this
export type QueryStatus = "pending" | "in progress" | "answered" | "closed";
export interface IQuery {
  _id: string; // MongoDB adds _id automatically
  fullName: string;
  email: string;
  issueCategory: string;
  status: QueryStatus;
  createdAt: string; // Dates are typically strings in JSON
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [recentQueries, setRecentQueries] = useState<IQuery[]>([]);
  const [statsData, setStatsData] = useState({
    totalQueries: 0,
    activeUsers: 0,
    casesResolved: 0,
    resolutionRate: "0%",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch analytics and recent queries data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch both analytics and queries data in parallel
        const [analyticsRes, queriesRes] = await Promise.all([
          axios.get("http://localhost:3000/api/analytics"),
          axios.get("http://localhost:3000/api/queries"),
        ]);

        // Set the stats from the analytics API response
        setStatsData({
          totalQueries: analyticsRes.data.totalQueries,
          activeUsers: analyticsRes.data.activeUsers,
          casesResolved: analyticsRes.data.casesResolved,
          resolutionRate: analyticsRes.data.resolutionRate,
        });

        // Set the most recent queries (e.g., the latest 5)
        setRecentQueries(queriesRes.data.slice(0, 5));
        setError(null);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array ensures this runs only once on mount

  // Build the stats array dynamically from the fetched data
  const stats = [
    {
      title: "Total Queries",
      value: statsData.totalQueries,
      icon: MessageSquare,
      color: "text-blue-600",
    },
    {
      title: "Active Users",
      value: statsData.activeUsers,
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Resolved Cases",
      value: statsData.casesResolved,
      icon: FileText,
      color: "text-purple-600",
    },
    {
      title: "Resolution Rate",
      value: statsData.resolutionRate,
      icon: BarChart3,
      color: "text-orange-600",
    },
  ];

  const navigationItems = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "queries", label: "Query Management", icon: MessageSquare },
    { id: "users", label: "User Management", icon: Users },
    { id: "content", label: "Content Management", icon: FileText },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
        <div className="p-3 sm:p-4 lg:p-6 border-b">
            <h2 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900">
                Admin Panel
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">Legal Aid Platform</p>
        </div>
        <nav className="flex-1 px-2 sm:px-3 lg:px-4 py-4 space-y-1 sm:space-y-2">
            {navigationItems.map((item) => (
                <Button
                    key={item.id}
                    variant={activeTab === item.id ? "secondary" : "ghost"}
                    className="w-full justify-start text-xs sm:text-sm lg:text-base h-8 sm:h-9 lg:h-10"
                    onClick={() => setActiveTab(item.id)}
                >
                    <item.icon className="mr-2 h-3 w-3 sm:h-4 sm:w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                </Button>
            ))}
        </nav>
    </div>
  );

  const renderOverviewContent = () => {
    if (loading) {
      return <div className="text-center p-10 text-gray-500">Loading Dashboard...</div>;
    }
    if (error) {
      return <div className="text-center p-10 text-red-600 bg-red-50 rounded-lg">{error}</div>;
    }
    return (
       <div className="space-y-3 sm:space-y-4 lg:space-y-6">
          <div className="pl-12 lg:pl-0">
            <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900">
              Dashboard Overview
            </h1>
            <p className="text-gray-600 text-xs sm:text-sm lg:text-base mt-1">
              Monitor platform performance and user activity.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 pl-12 lg:pl-0">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Queries */}
          <div className="pl-12 lg:pl-0">
            <Card>
              <CardHeader>
                <CardTitle>Recent Queries</CardTitle>
                <CardDescription>Latest legal queries submitted by users.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentQueries.length > 0 ? recentQueries.map((query) => (
                    <div key={query._id} className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">{query.fullName}</p>
                        <p className="text-sm text-muted-foreground">{query.issueCategory}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            query.status === "answered" || query.status === "closed"
                              ? "default"
                              : query.status === "in progress"
                              ? "secondary"
                              : "destructive"
                          }
                          className="capitalize"
                        >
                          {query.status}
                        </Badge>
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )) : (
                    <p className="text-sm text-center text-muted-foreground py-4">No recent queries found.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AdminNavigation />
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-white dark:bg-gray-950 border-r dark:border-gray-800">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden fixed top-16 left-4 z-50 h-9 w-9"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === "overview" && renderOverviewContent()}
          <div className={activeTab !== "overview" ? "pl-12 lg:pl-0" : ""}>
            {activeTab === "queries" && <QueryManagement />}
            {activeTab === "users" && <UserManagement />}
            {activeTab === "content" && <ContentManagement />}
            {activeTab === "analytics" && <AnalyticsDashboard />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;