import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Users, MessageSquare, Clock, Download } from "lucide-react";

const AnalyticsDashboard = () => {
  const queryData = [
    { month: "Jan", queries: 120, resolved: 98 },
    { month: "Feb", queries: 135, resolved: 112 },
    { month: "Mar", queries: 148, resolved: 125 },
    { month: "Apr", queries: 162, resolved: 140 },
    { month: "May", queries: 180, resolved: 155 },
    { month: "Jun", queries: 195, resolved: 175 }
  ];

  const categoryData = [
    { name: "Startup Legal", value: 35, color: "#3b82f6" },
    { name: "Property Disputes", value: 25, color: "#10b981" },
    { name: "Domestic Violence", value: 20, color: "#f59e0b" },
    { name: "IPR", value: 12, color: "#ef4444" },
    { name: "ADR", value: 8, color: "#8b5cf6" }
  ];

  const userGrowthData = [
    { month: "Jan", users: 450 },
    { month: "Feb", users: 520 },
    { month: "Mar", users: 610 },
    { month: "Apr", users: 720 },
    { month: "May", users: 850 },
    { month: "Jun", users: 980 }
  ];

  const responseTimeData = [
    { day: "Mon", avgTime: 4.2 },
    { day: "Tue", avgTime: 3.8 },
    { day: "Wed", avgTime: 4.5 },
    { day: "Thu", avgTime: 3.9 },
    { day: "Fri", avgTime: 4.1 },
    { day: "Sat", avgTime: 5.2 },
    { day: "Sun", avgTime: 4.8 }
  ];

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6">
      <div className="flex flex-col space-y-3 sm:space-y-4 lg:flex-row lg:justify-between lg:items-center lg:space-y-0">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-xs sm:text-sm lg:text-base text-gray-600">Platform performance metrics and insights</p>
        </div>
        <div className="flex flex-col xs:flex-row space-y-2 xs:space-y-0 xs:space-x-2 lg:space-x-2">
          <Select defaultValue="last30days">
            <SelectTrigger className="w-full xs:w-[140px] lg:w-[180px] h-8 sm:h-9 lg:h-10 text-xs sm:text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last7days">Last 7 days</SelectItem>
              <SelectItem value="last30days">Last 30 days</SelectItem>
              <SelectItem value="last90days">Last 90 days</SelectItem>
              <SelectItem value="lastyear">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="h-8 sm:h-9 lg:h-10 text-xs sm:text-sm px-2 sm:px-3 lg:px-4">
            <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Export Report</span>
            <span className="sm:hidden">Export</span>
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 xl:gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2 p-2 sm:p-3 lg:p-4">
            <CardTitle className="text-xs sm:text-sm lg:text-base font-medium">Total Queries</CardTitle>
            <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600" />
          </CardHeader>
          <CardContent className="p-2 sm:p-3 lg:p-4 pt-0">
            <div className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold">1,840</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2 p-2 sm:p-3 lg:p-4">
            <CardTitle className="text-xs sm:text-sm lg:text-base font-medium">Active Users</CardTitle>
            <Users className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
          </CardHeader>
          <CardContent className="p-2 sm:p-3 lg:p-4 pt-0">
            <div className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold">980</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+15.3%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2 p-2 sm:p-3 lg:p-4">
            <CardTitle className="text-xs sm:text-sm lg:text-base font-medium">Resolution Rate</CardTitle>
            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600" />
          </CardHeader>
          <CardContent className="p-2 sm:p-3 lg:p-4 pt-0">
            <div className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2 p-2 sm:p-3 lg:p-4">
            <CardTitle className="text-xs sm:text-sm lg:text-base font-medium">Avg Response Time</CardTitle>
            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600" />
          </CardHeader>
          <CardContent className="p-2 sm:p-3 lg:p-4 pt-0">
            <div className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold">4.2h</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">+0.3h</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
        {/* Query Trends */}
        <Card>
          <CardHeader className="p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">Query Trends</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Monthly queries submitted and resolved</CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <ResponsiveContainer width="100%" height={250} className="lg:h-[300px]">
              <BarChart data={queryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="queries" fill="#3b82f6" name="Submitted" />
                <Bar dataKey="resolved" fill="#10b981" name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Query Categories */}
        <Card>
          <CardHeader className="p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">Query Categories</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Distribution of queries by category</CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <ResponsiveContainer width="100%" height={250} className="lg:h-[300px]">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelStyle={{ fontSize: '10px' }}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* User Growth */}
        <Card>
          <CardHeader className="p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">User Growth</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Monthly active users on the platform</CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <ResponsiveContainer width="100%" height={250} className="lg:h-[300px]">
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Response Time */}
        <Card>
          <CardHeader className="p-3 sm:p-4 lg:p-6">
            <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">Average Response Time</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Daily average response time in hours</CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
            <ResponsiveContainer width="100%" height={250} className="lg:h-[300px]">
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="avgTime" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Summary */}
      <Card>
        <CardHeader className="p-3 sm:p-4 lg:p-6">
          <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">Performance Summary</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Key platform performance indicators</CardDescription>
        </CardHeader>
        <CardContent className="p-3 sm:p-4 lg:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">95%</div>
              <p className="text-xs sm:text-sm text-gray-600">User Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-600">2.1K</div>
              <p className="text-xs sm:text-sm text-gray-600">Cases Resolved</p>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-purple-600">24/7</div>
              <p className="text-xs sm:text-sm text-gray-600">Platform Uptime</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;
