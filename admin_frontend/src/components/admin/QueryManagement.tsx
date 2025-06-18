import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Eye, Edit, Trash2, MessageSquare, Download } from "lucide-react";

const QueryManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedQuery, setSelectedQuery] = useState(null);

  const queries = [
    {
      id: 1,
      user: "John Doe",
      email: "john@example.com",
      category: "Startup Legal",
      subject: "Company Registration Process",
      status: "pending",
      priority: "high",
      date: "2024-01-15",
      description: "Need help with company registration and compliance requirements for a tech startup."
    },
    {
      id: 2,
      user: "Jane Smith",
      email: "jane@example.com",
      category: "Property Dispute",
      subject: "Landlord-Tenant Issue",
      status: "resolved",
      priority: "medium",
      date: "2024-01-14",
      description: "Facing issues with landlord regarding security deposit refund."
    },
    {
      id: 3,
      user: "Anonymous",
      email: "anonymous@legal.com",
      category: "Domestic Violence",
      subject: "Legal Protection Help",
      status: "in-progress",
      priority: "urgent",
      date: "2024-01-14",
      description: "Seeking legal protection and guidance for domestic violence case."
    },
    {
      id: 4,
      user: "Mike Johnson",
      email: "mike@startup.com",
      category: "IPR",
      subject: "Patent Application",
      status: "pending",
      priority: "medium",
      date: "2024-01-13",
      description: "Need assistance with patent application process for new technology."
    },
    {
      id: 5,
      user: "Sarah Wilson",
      email: "sarah@business.com",
      category: "Contract Law",
      subject: "Business Agreement Review",
      status: "resolved",
      priority: "low",
      date: "2024-01-13",
      description: "Need legal review of business partnership agreement."
    }
  ];

  const filteredQueries = queries.filter(query => {
    const matchesSearch = query.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         query.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         query.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || query.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "resolved": return "default";
      case "in-progress": return "secondary";
      case "pending": return "destructive";
      default: return "outline";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent": return "text-red-600";
      case "high": return "text-orange-600";
      case "medium": return "text-yellow-600";
      case "low": return "text-green-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6">
      <div>
        <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900">Query Management</h1>
        <p className="text-xs sm:text-sm lg:text-base text-gray-600 mt-1">Manage and respond to user legal queries</p>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader className="pb-2 sm:pb-3 lg:pb-6">
          <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">Filters & Search</CardTitle>
        </CardHeader>
        <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
          <div className="flex flex-col space-y-2 sm:space-y-3 lg:flex-row lg:space-y-0 lg:gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 sm:left-3 top-2 sm:top-3 h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                <Input
                  placeholder="Search queries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 sm:pl-10 h-8 sm:h-9 lg:h-10 text-xs sm:text-sm"
                />
              </div>
            </div>
            <div className="flex flex-col xs:flex-row gap-2 sm:gap-3 lg:gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full xs:w-[120px] sm:w-[140px] lg:w-[180px] h-8 sm:h-9 lg:h-10 text-xs sm:text-sm">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="w-full xs:w-auto h-8 sm:h-9 lg:h-10 text-xs sm:text-sm px-2 sm:px-3 lg:px-4">
                <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Queries Table */}
      <Card>
        <CardHeader className="pb-2 sm:pb-3 lg:pb-6">
          <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">Legal Queries ({filteredQueries.length})</CardTitle>
          <CardDescription className="text-xs sm:text-sm lg:text-base">Manage all incoming legal queries from users</CardDescription>
        </CardHeader>
        <CardContent className="px-2 sm:px-3 lg:px-6">
          {/* Mobile Card View */}
          <div className="block lg:hidden space-y-2 sm:space-y-3">
            {filteredQueries.map((query) => (
              <Card key={query.id} className="p-3 sm:p-4">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-xs sm:text-sm truncate">{query.user}</div>
                      <div className="text-xs text-gray-600 truncate">{query.email}</div>
                      <div className="text-xs sm:text-sm font-medium mt-1 truncate">{query.subject}</div>
                    </div>
                    <div className="flex gap-1 ml-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setSelectedQuery(query)}
                            className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-base sm:text-lg">Query Details</DialogTitle>
                            <DialogDescription className="text-xs sm:text-sm">
                              Review and respond to user query
                            </DialogDescription>
                          </DialogHeader>
                          {selectedQuery && (
                            <div className="space-y-3 sm:space-y-4">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                                <div>
                                  <Label className="text-xs sm:text-sm">User</Label>
                                  <p className="text-xs sm:text-sm mt-1">{selectedQuery.user}</p>
                                </div>
                                <div>
                                  <Label className="text-xs sm:text-sm">Email</Label>
                                  <p className="text-xs sm:text-sm mt-1 truncate">{selectedQuery.email}</p>
                                </div>
                                <div>
                                  <Label className="text-xs sm:text-sm">Category</Label>
                                  <p className="text-xs sm:text-sm mt-1">{selectedQuery.category}</p>
                                </div>
                                <div>
                                  <Label className="text-xs sm:text-sm">Priority</Label>
                                  <p className={`text-xs sm:text-sm mt-1 ${getPriorityColor(selectedQuery.priority)}`}>
                                    {selectedQuery.priority}
                                  </p>
                                </div>
                              </div>
                              <div>
                                <Label className="text-xs sm:text-sm">Subject</Label>
                                <p className="text-xs sm:text-sm mt-1">{selectedQuery.subject}</p>
                              </div>
                              <div>
                                <Label className="text-xs sm:text-sm">Description</Label>
                                <p className="text-xs sm:text-sm mt-1">{selectedQuery.description}</p>
                              </div>
                              <div>
                                <Label className="text-xs sm:text-sm">Status</Label>
                                <Select defaultValue={selectedQuery.status}>
                                  <SelectTrigger className="mt-1 h-8 sm:h-9 text-xs sm:text-sm">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="in-progress">In Progress</SelectItem>
                                    <SelectItem value="resolved">Resolved</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label className="text-xs sm:text-sm">Response</Label>
                                <Textarea 
                                  placeholder="Type your response here..."
                                  className="min-h-[60px] sm:min-h-[80px] mt-1 text-xs sm:text-sm"
                                />
                              </div>
                              <div className="flex flex-col xs:flex-row gap-2 pt-2 sm:pt-4">
                                <Button variant="outline" className="flex-1 h-8 sm:h-9 text-xs sm:text-sm">Save Draft</Button>
                                <Button className="flex-1 h-8 sm:h-9 text-xs sm:text-sm">Send Response</Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" variant="outline" className="h-7 w-7 sm:h-8 sm:w-8 p-0">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    <Badge variant="outline" className="text-xs">{query.category}</Badge>
                    <Badge variant={getStatusColor(query.status)} className="text-xs">
                      {query.status}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <span className={getPriorityColor(query.priority)}>{query.priority}</span>
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500">
                    Date: {query.date}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs lg:text-sm">User</TableHead>
                  <TableHead className="text-xs lg:text-sm">Category</TableHead>
                  <TableHead className="text-xs lg:text-sm">Subject</TableHead>
                  <TableHead className="text-xs lg:text-sm">Status</TableHead>
                  <TableHead className="text-xs lg:text-sm">Priority</TableHead>
                  <TableHead className="text-xs lg:text-sm">Date</TableHead>
                  <TableHead className="text-xs lg:text-sm">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredQueries.map((query) => (
                  <TableRow key={query.id}>
                    <TableCell className="py-2 lg:py-4">
                      <div>
                        <div className="font-medium text-xs lg:text-sm">{query.user}</div>
                        <div className="text-xs text-gray-600">{query.email}</div>
                      </div>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <Badge variant="outline" className="text-xs">{query.category}</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate py-2 lg:py-4 text-xs lg:text-sm">{query.subject}</TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <Badge variant={getStatusColor(query.status)} className="text-xs">
                        {query.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <span className={`text-xs lg:text-sm font-medium ${getPriorityColor(query.priority)}`}>
                        {query.priority}
                      </span>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4 text-xs lg:text-sm">{query.date}</TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <div className="flex space-x-1 lg:space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => setSelectedQuery(query)}
                              className="h-7 w-7 lg:h-8 lg:w-8 p-0"
                            >
                              <Eye className="h-3 w-3 lg:h-4 lg:w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md lg:max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Query Details</DialogTitle>
                              <DialogDescription>
                                Review and respond to user query
                              </DialogDescription>
                            </DialogHeader>
                            {selectedQuery && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>User</Label>
                                    <p className="text-sm">{selectedQuery.user}</p>
                                  </div>
                                  <div>
                                    <Label>Email</Label>
                                    <p className="text-sm">{selectedQuery.email}</p>
                                  </div>
                                  <div>
                                    <Label>Category</Label>
                                    <p className="text-sm">{selectedQuery.category}</p>
                                  </div>
                                  <div>
                                    <Label>Priority</Label>
                                    <p className={`text-sm ${getPriorityColor(selectedQuery.priority)}`}>
                                      {selectedQuery.priority}
                                    </p>
                                  </div>
                                </div>
                                <div>
                                  <Label>Subject</Label>
                                  <p className="text-sm">{selectedQuery.subject}</p>
                                </div>
                                <div>
                                  <Label>Description</Label>
                                  <p className="text-sm">{selectedQuery.description}</p>
                                </div>
                                <div>
                                  <Label>Status</Label>
                                  <Select defaultValue={selectedQuery.status}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pending</SelectItem>
                                      <SelectItem value="in-progress">In Progress</SelectItem>
                                      <SelectItem value="resolved">Resolved</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label>Response</Label>
                                  <Textarea 
                                    placeholder="Type your response here..."
                                    className="min-h-[100px]"
                                  />
                                </div>
                                <div className="flex justify-end space-x-2">
                                  <Button variant="outline">Save Draft</Button>
                                  <Button>Send Response</Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        <Button size="sm" variant="outline" className="h-7 w-7 lg:h-8 lg:w-8 p-0">
                          <Edit className="h-3 w-3 lg:h-4 lg:w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 lg:h-8 lg:w-8 p-0">
                          <Trash2 className="h-3 w-3 lg:h-4 lg:w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QueryManagement;
