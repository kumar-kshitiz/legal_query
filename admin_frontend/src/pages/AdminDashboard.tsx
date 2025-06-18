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
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Users,
  MessageSquare,
  FileText,
  BarChart3,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Filter,
  Download,
  Menu,
} from "lucide-react";
import AdminNavigation from "@/components/admin/AdminNavigation";
import QueryManagement from "@/components/admin/QueryManagement";
import UserManagement from "@/components/admin/UserManagement";
import ContentManagement from "@/components/admin/ContentManagement";
import AnalyticsDashboard from "@/components/admin/AnalyticsDashboard";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [queries, setQueries] = useState([]);
  const [queriesTotal, setQueriesTotal] = useState([]);

    useEffect(() => {
      axios
        .get("http://localhost:3000/api/admin/queries")
        .then((res) => {
          setQueries(res.data.queries);
          setQueriesTotal(res.data.totalQueries);
        })
        .catch((err) => console.error("Error fetching recent queries:", err));
    }, []);

  const stats = [
    {
      title: "Total Queries",
      value: queriesTotal,
      change: "+12% from last month",
      icon: MessageSquare,
      color: "text-blue-600",
    },
    {
      title: "Active Users",
      value: "856",
      change: "+8% from last month",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "Resolved Cases",
      value: "967",
      change: "+15% from last month",
      icon: FileText,
      color: "text-purple-600",
    },
    {
      title: "Response Rate",
      value: "94.2%",
      change: "+2.1% from last month",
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
    <div className="space-y-3 lg:space-y-4">
      <div className="p-3 sm:p-4 lg:p-6">
        <h2 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900">
          Admin Panel
        </h2>
        <p className="text-xs sm:text-sm text-gray-600">Legal Aid Platform</p>
      </div>

      <nav className="px-2 sm:px-3 lg:px-4 space-y-1 sm:space-y-2">
        {navigationItems.map((item) => (
          <Button
            key={item.id}
            variant={activeTab === item.id ? "default" : "ghost"}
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

    

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavigation />

      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-56 xl:w-64 bg-white shadow-sm border-r min-h-screen">
          <SidebarContent />
        </div>

        {/* Mobile Sidebar */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden fixed top-16 sm:top-20 left-2 z-50 h-8 w-8 sm:h-9 sm:w-9 p-0"
            >
              <Menu className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <div className="flex-1 p-2 sm:p-3 lg:p-4 xl:p-6">
          {activeTab === "overview" && (
            <div className="space-y-3 sm:space-y-4 lg:space-y-6">
              <div className="pl-8 sm:pl-10 lg:pl-0">
                <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900">
                  Dashboard Overview
                </h1>
                <p className="text-gray-600 text-xs sm:text-sm lg:text-base mt-1">
                  Monitor platform performance and user activity
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 xl:gap-6 pl-8 sm:pl-10 lg:pl-0">
                {stats.map((stat, index) => (
                  <Card key={index} className="p-2 sm:p-3 lg:p-4">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2 p-0 mb-1 sm:mb-2">
                      <CardTitle className="text-xs sm:text-sm lg:text-base font-medium leading-tight">
                        {stat.title}
                      </CardTitle>
                      <stat.icon
                        className={`h-3 w-3 sm:h-4 sm:w-4 shrink-0 ${stat.color}`}
                      />
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold">
                        {stat.value}
                      </div>
                      <p className="text-xs text-muted-foreground leading-tight">
                        {stat.change}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Queries */}
              <div className="pl-8 sm:pl-10 lg:pl-0">
                <Card>
                  <CardHeader className="p-3 sm:p-4 lg:p-6">
                    <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">
                      Recent Queries
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      Latest legal queries submitted by users
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
                    <div className="space-y-2 sm:space-y-3 lg:space-y-4">
                      {queries.map((query) => (
                        <div
                          key={query._id}
                          className="flex flex-col space-y-2  sm:space-y-3 p-2 sm:p-3 lg:p-4 border rounded-lg"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between space-y-2 sm:space-y-0">
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col space-y-1 sm:space-y-2">
                                <span className="font-medium text-xs sm:text-sm lg:text-base truncate">
                                  {query.fullName}
                                </span>
                                <div className="flex flex-wrap gap-1 sm:gap-2">
                                  <Badge variant="outline" className="text-xs">
                                    {query.issueCategory}
                                  </Badge>
                                  <Badge
                                    variant={
                                      query.status === "answered"
                                        ? "default"
                                        : query.status === "in progress"
                                        ? "secondary"
                                        : "destructive"
                                    }
                                    className="text-xs"
                                  >
                                    {query.status}
                                  </Badge>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600">
                                  {new Date(query.createdAt).toLocaleDateString('en-IN')}
                                </p>
                              </div>  
                            </div>
                            <div className="flex space-x-1 sm:space-x-2 self-end sm:self-start shrink-0">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                              >
                                <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                              >
                                <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          <div
            className={activeTab !== "overview" ? "pl-8 sm:pl-10 lg:pl-0" : ""}
          >
            {activeTab === "queries" && <QueryManagement />}
            {activeTab === "users" && <UserManagement />}
            {activeTab === "content" && <ContentManagement />}
            {activeTab === "analytics" && <AnalyticsDashboard />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;