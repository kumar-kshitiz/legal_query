import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Eye, Edit, Trash2, UserPlus, Download, Shield } from "lucide-react";

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "user",
      status: "active",
      joinDate: "2024-01-10",
      lastActive: "2024-01-15",
      queriesCount: 5
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "law_student",
      status: "active",
      joinDate: "2024-01-08",
      lastActive: "2024-01-14",
      queriesCount: 12
    },
    {
      id: 3,
      name: "Dr. Mike Wilson",
      email: "mike@lawfirm.com",
      role: "admin",
      status: "active",
      joinDate: "2023-12-15",
      lastActive: "2024-01-15",
      queriesCount: 0
    },
    {
      id: 4,
      name: "Sarah Johnson",
      email: "sarah@business.com",
      role: "user",
      status: "inactive",
      joinDate: "2024-01-05",
      lastActive: "2024-01-10",
      queriesCount: 3
    },
    {
      id: 5,
      name: "Alex Brown",
      email: "alex@legal.com",
      role: "law_student",
      status: "active",
      joinDate: "2024-01-12",
      lastActive: "2024-01-15",
      queriesCount: 8
    }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleColor = (role) => {
    switch (role) {
      case "admin": return "default";
      case "law_student": return "secondary";
      case "user": return "outline";
      default: return "outline";
    }
  };

  const getStatusColor = (status) => {
    return status === "active" ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6">
      <div className="flex flex-col space-y-3 sm:space-y-4 sm:flex-row sm:justify-between sm:items-start sm:space-y-0">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-xs sm:text-sm lg:text-base text-gray-600 mt-1">Manage platform users and their permissions</p>
        </div>
        <Button className="self-start sm:self-auto h-8 sm:h-9 lg:h-10 text-xs sm:text-sm">
          <UserPlus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
          <span className="hidden xs:inline">Add User</span>
          <span className="xs:hidden">Add</span>
        </Button>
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
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 sm:pl-10 h-8 sm:h-9 lg:h-10 text-xs sm:text-sm"
                />
              </div>
            </div>
            <div className="flex flex-col xs:flex-row gap-2 sm:gap-3 lg:gap-4">
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full xs:w-[120px] sm:w-[140px] lg:w-[180px] h-8 sm:h-9 lg:h-10 text-xs sm:text-sm">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="law_student">Law Student</SelectItem>
                  <SelectItem value="user">User</SelectItem>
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

      {/* Users Table */}
      <Card>
        <CardHeader className="pb-2 sm:pb-3 lg:pb-6">
          <CardTitle className="text-sm sm:text-base lg:text-lg xl:text-xl">Platform Users ({filteredUsers.length})</CardTitle>
          <CardDescription className="text-xs sm:text-sm lg:text-base">Manage all registered users on the platform</CardDescription>
        </CardHeader>
        <CardContent className="px-2 sm:px-3 lg:px-6">
          {/* Mobile Card View */}
          <div className="block lg:hidden space-y-2 sm:space-y-3">
            {filteredUsers.map((user) => (
              <Card key={user.id} className="p-3 sm:p-4">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-xs sm:text-sm truncate">{user.name}</div>
                      <div className="text-xs text-gray-600 truncate">{user.email}</div>
                    </div>
                    <div className="flex gap-1 ml-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setSelectedUser(user)}
                            className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="w-[95vw] max-w-md max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-base sm:text-lg">User Details</DialogTitle>
                            <DialogDescription className="text-xs sm:text-sm">
                              View and edit user information
                            </DialogDescription>
                          </DialogHeader>
                          {selectedUser && (
                            <div className="space-y-3 sm:space-y-4">
                              <div className="space-y-2 sm:space-y-3">
                                <div>
                                  <Label className="text-xs sm:text-sm">Name</Label>
                                  <Input defaultValue={selectedUser.name} className="mt-1 h-8 sm:h-9 text-xs sm:text-sm" />
                                </div>
                                <div>
                                  <Label className="text-xs sm:text-sm">Email</Label>
                                  <Input defaultValue={selectedUser.email} className="mt-1 h-8 sm:h-9 text-xs sm:text-sm" />
                                </div>
                                <div>
                                  <Label className="text-xs sm:text-sm">Role</Label>
                                  <Select defaultValue={selectedUser.role}>
                                    <SelectTrigger className="mt-1 h-8 sm:h-9 text-xs sm:text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="user">User</SelectItem>
                                      <SelectItem value="law_student">Law Student</SelectItem>
                                      <SelectItem value="admin">Admin</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label className="text-xs sm:text-sm">Status</Label>
                                  <Select defaultValue={selectedUser.status}>
                                    <SelectTrigger className="mt-1 h-8 sm:h-9 text-xs sm:text-sm">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="active">Active</SelectItem>
                                      <SelectItem value="inactive">Inactive</SelectItem>
                                      <SelectItem value="suspended">Suspended</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div className="flex flex-col xs:flex-row gap-2 pt-2 sm:pt-4">
                                <Button variant="outline" className="flex-1 h-8 sm:h-9 text-xs sm:text-sm">Cancel</Button>
                                <Button className="flex-1 h-8 sm:h-9 text-xs sm:text-sm">Save Changes</Button>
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
                    <Badge variant={getRoleColor(user.role)} className="text-xs">
                      {user.role.replace("_", " ")}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <span className={getStatusColor(user.status)}>{user.status}</span>
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {user.queriesCount} queries
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>Joined: {user.joinDate}</div>
                    <div>Last active: {user.lastActive}</div>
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
                  <TableHead className="text-xs lg:text-sm">Role</TableHead>
                  <TableHead className="text-xs lg:text-sm">Status</TableHead>
                  <TableHead className="text-xs lg:text-sm">Join Date</TableHead>
                  <TableHead className="text-xs lg:text-sm">Last Active</TableHead>
                  <TableHead className="text-xs lg:text-sm">Queries</TableHead>
                  <TableHead className="text-xs lg:text-sm">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="py-2 lg:py-4">
                      <div>
                        <div className="font-medium text-xs lg:text-sm">{user.name}</div>
                        <div className="text-xs text-gray-600">{user.email}</div>
                      </div>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <Badge variant={getRoleColor(user.role)} className="text-xs">
                        {user.role.replace("_", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <span className={`text-xs lg:text-sm font-medium ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4 text-xs lg:text-sm">{user.joinDate}</TableCell>
                    <TableCell className="py-2 lg:py-4 text-xs lg:text-sm">{user.lastActive}</TableCell>
                    <TableCell className="py-2 lg:py-4 text-xs lg:text-sm">{user.queriesCount}</TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <div className="flex space-x-1 lg:space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => setSelectedUser(user)}
                              className="h-7 w-7 lg:h-8 lg:w-8 p-0"
                            >
                              <Eye className="h-3 w-3 lg:h-4 lg:w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md lg:max-w-lg">
                            <DialogHeader>
                              <DialogTitle>User Details</DialogTitle>
                              <DialogDescription>
                                View and edit user information
                              </DialogDescription>
                            </DialogHeader>
                            {selectedUser && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Name</Label>
                                    <Input defaultValue={selectedUser.name} />
                                  </div>
                                  <div>
                                    <Label>Email</Label>
                                    <Input defaultValue={selectedUser.email} />
                                  </div>
                                  <div>
                                    <Label>Role</Label>
                                    <Select defaultValue={selectedUser.role}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="user">User</SelectItem>
                                        <SelectItem value="law_student">Law Student</SelectItem>
                                        <SelectItem value="admin">Admin</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div>
                                    <Label>Status</Label>
                                    <Select defaultValue={selectedUser.status}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="inactive">Inactive</SelectItem>
                                        <SelectItem value="suspended">Suspended</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                </div>
                                <div className="flex justify-end space-x-2">
                                  <Button variant="outline">Cancel</Button>
                                  <Button>Save Changes</Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        <Button size="sm" variant="outline" className="h-7 w-7 lg:h-8 lg:w-8 p-0">
                          <Edit className="h-3 w-3 lg:h-4 lg:w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 lg:h-8 lg:w-8 p-0">
                          <Shield className="h-3 w-3 lg:h-4 lg:w-4" />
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

export default UserManagement;
