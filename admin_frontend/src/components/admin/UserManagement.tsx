import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Eye, Edit, Trash2, UserPlus } from "lucide-react";
import { fetchUsers, fetchUser, createUser, updateUser, deleteUser, User } from "@/lib/user.api";

const UserManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState<"create" | "edit" | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "Client",
    status: "active"
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPasswordFields, setShowPasswordFields] = useState(false);

  // Fetch users on component mount
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  // Handle user selection for viewing details
  const handleViewUser = async (id: string) => {
    try {
      const user = await fetchUser(id);
      setSelectedUser(user);
      setIsDialogOpen(true);
      setEditMode(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch user details");
    }
  };

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle password input changes
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  // Handle password update
  const handlePasswordUpdate = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New passwords don't match");
      return;
    }

    try {
      if (!selectedUser) return;
      
      await updateUser(selectedUser._id, {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
        // Include other fields that might be updated
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        status: formData.status
      });
      
      // Refresh user data
      const updatedUser = await fetchUser(selectedUser._id);
      setUsers(prev => prev.map(u => u._id === updatedUser._id ? updatedUser : u));
      
      setShowPasswordFields(false);
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update password");
    }
  };

  // Handle form submission for create/update
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editMode === "create") {
        const newUser = await createUser({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          role: formData.role as "Client" | "Admin",
          status: formData.status as "active" | "inactive" | "suspended"
        });
        setUsers(prev => [...prev, newUser]);
      } else if (editMode === "edit" && selectedUser?._id) {
        const updatePayload = {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          role: formData.role as "Client" | "Admin",
          status: formData.status as "active" | "inactive" | "suspended"
        };

        const updatedUser = await updateUser(selectedUser._id, updatePayload);
        setUsers(prev => prev.map(u => u._id === updatedUser._id ? updatedUser : u));
        setSelectedUser(updatedUser);
      }
      setIsDialogOpen(false);
      setEditMode(null);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        role: "Client",
        status: "active"
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save user");
    }
  };

  // Handle user deletion
  const handleDeleteUser = async (id: string) => {
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u._id !== id));
      if (selectedUser?._id === id) {
        setIsDialogOpen(false);
        setSelectedUser(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete user");
    }
  };

  // Filter users based on search and role
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Admin": return "default";
      case "Client": return "outline";
      default: return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    return status === "active" ? "text-green-600" : "text-red-600";
  };

  // Format date for display
  const formatDate = (date?: Date | string) => {
    if (!date) return "N/A";
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString();
  };

  if (loading) return <div className="p-4 text-center">Loading users...</div>;
  if (error) return <div className="p-4 text-center text-red-600">Error: {error}</div>;

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6">
      {/* Error message display */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="flex flex-col space-y-3 sm:space-y-4 sm:flex-row sm:justify-between sm:items-start sm:space-y-0">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-xs sm:text-sm lg:text-base text-gray-600 mt-1">Manage platform users and their permissions</p>
        </div>
        <Button 
          className="self-start sm:self-auto h-8 sm:h-9 lg:h-10 text-xs sm:text-sm"
          onClick={() => {
            setFormData({
              fullName: "",
              email: "",
              phone: "",
              password: "",
              role: "Client",
              status: "active"
            });
            setEditMode("create");
            setIsDialogOpen(true);
          }}
        >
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
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Client">Client</SelectItem>
                </SelectContent>
              </Select>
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
              <Card key={user._id} className="p-3 sm:p-4">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-xs sm:text-sm truncate">{user.fullName}</div>
                      <div className="text-xs text-gray-600 truncate">{user.email}</div>
                    </div>
                    <div className="flex gap-1 ml-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewUser(user._id)}
                        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                        onClick={() => {
                          setSelectedUser(user);
                          setFormData({
                            fullName: user.fullName,
                            email: user.email,
                            phone: user.phone,
                            password: "",
                            role: user.role,
                            status: user.status
                          });
                          setEditMode("edit");
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    <Badge variant={getRoleColor(user.role)} className="text-xs">
                      {user.role}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <span className={getStatusColor(user.status)}>{user.status}</span>
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {user.queriesCount || 0} queries
                    </Badge>
                  </div>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>Joined: {formatDate(user.createdAt)}</div>
                    <div>Last active: {formatDate(user.lastActive)}</div>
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
                  <TableRow key={user._id}>
                    <TableCell className="py-2 lg:py-4">
                      <div>
                        <div className="font-medium text-xs lg:text-sm">{user.fullName}</div>
                        <div className="text-xs text-gray-600">{user.email}</div>
                      </div>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <Badge variant={getRoleColor(user.role)} className="text-xs">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <span className={`text-xs lg:text-sm font-medium ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                    </TableCell>
                    <TableCell className="py-2 lg:py-4 text-xs lg:text-sm">{formatDate(user.createdAt)}</TableCell>
                    <TableCell className="py-2 lg:py-4 text-xs lg:text-sm">{formatDate(user.lastActive)}</TableCell>
                    <TableCell className="py-2 lg:py-4 text-xs lg:text-sm">{user.queriesCount || 0}</TableCell>
                    <TableCell className="py-2 lg:py-4">
                      <div className="flex space-x-1 lg:space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleViewUser(user._id)}
                          className="h-7 w-7 lg:h-8 lg:w-8 p-0"
                        >
                          <Eye className="h-3 w-3 lg:h-4 lg:w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-7 w-7 lg:h-8 lg:w-8 p-0"
                          onClick={() => {
                            setSelectedUser(user);
                            setFormData({
                              fullName: user.fullName,
                              email: user.email,
                              phone: user.phone,
                              password: "",
                              role: user.role,
                              status: user.status
                            });
                            setEditMode("edit");
                            setIsDialogOpen(true);
                          }}
                        >
                          <Edit className="h-3 w-3 lg:h-4 lg:w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-7 w-7 lg:h-8 lg:w-8 p-0"
                          onClick={() => handleDeleteUser(user._id)}
                        >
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

      {/* User Details/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[95vw] max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg">
              {editMode === "create" ? "Add New User" : selectedUser ? "User Details" : "Edit User"}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              {editMode === "create" ? "Create a new user account" : "View and edit user information"}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit}>
            <div className="space-y-3 sm:space-y-4">
              <div className="space-y-2 sm:space-y-3">
                <div>
                  <Label className="text-xs sm:text-sm">Full Name</Label>
                  <Input 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="mt-1 h-8 sm:h-9 text-xs sm:text-sm"
                    disabled={!editMode}
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs sm:text-sm">Email</Label>
                  <Input 
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-1 h-8 sm:h-9 text-xs sm:text-sm"
                    disabled={!editMode}
                    required
                  />
                </div>
                <div>
                  <Label className="text-xs sm:text-sm">Phone</Label>
                  <Input 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-1 h-8 sm:h-9 text-xs sm:text-sm"
                    disabled={!editMode}
                    required={editMode === "create"}
                  />
                </div>
                
                {/* Password section */}
                {editMode === "create" && (
                  <div>
                    <Label className="text-xs sm:text-sm">Password</Label>
                    <Input 
                      name="password"
                      type="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="mt-1 h-8 sm:h-9 text-xs sm:text-sm"
                      required
                    />
                  </div>
                )}
                
                {editMode === "edit" && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs sm:text-sm">Password</Label>
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        className="text-xs h-6 px-0"
                        onClick={() => setShowPasswordFields(!showPasswordFields)}
                      >
                        {showPasswordFields ? "Cancel" : "Change Password"}
                      </Button>
                    </div>
                    
                    {showPasswordFields && (
                      <div className="space-y-2 pl-2 border-l-2 border-gray-200">
                        <div>
                          <Label className="text-xs">Current Password</Label>
                          <Input
                            type="password"
                            name="currentPassword"
                            value={passwordData.currentPassword}
                            onChange={handlePasswordChange}
                            className="h-8 text-xs"
                            required
                          />
                        </div>
                        <div>
                          <Label className="text-xs">New Password</Label>
                          <Input
                            type="password"
                            name="newPassword"
                            value={passwordData.newPassword}
                            onChange={handlePasswordChange}
                            className="h-8 text-xs"
                            required
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Confirm New Password</Label>
                          <Input
                            type="password"
                            name="confirmPassword"
                            value={passwordData.confirmPassword}
                            onChange={handlePasswordChange}
                            className="h-8 text-xs"
                            required
                          />
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          className="h-8 text-xs"
                          onClick={handlePasswordUpdate}
                        >
                          Update Password
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <Label className="text-xs sm:text-sm">Role</Label>
                  <Select 
                    value={formData.role}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}
                    disabled={!editMode}
                  >
                    <SelectTrigger className="mt-1 h-8 sm:h-9 text-xs sm:text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Client">Client</SelectItem>
                      <SelectItem value="Admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs sm:text-sm">Status</Label>
                  <Select 
                    value={formData.status}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
                    disabled={!editMode}
                  >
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
                {editMode ? (
                  <>
                    <Button 
                      variant="outline" 
                      type="button"
                      className="flex-1 h-8 sm:h-9 text-xs sm:text-sm"
                      onClick={() => {
                        setIsDialogOpen(false);
                        setEditMode(null);
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          password: "",
                          role: "Client",
                          status: "active"
                        });
                        setShowPasswordFields(false);
                        setPasswordData({
                          currentPassword: "",
                          newPassword: "",
                          confirmPassword: ""
                        });
                      }}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit"
                      className="flex-1 h-8 sm:h-9 text-xs sm:text-sm"
                    >
                      {editMode === "create" ? "Create User" : "Save Changes"}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="outline"
                      type="button"
                      className="flex-1 h-8 sm:h-9 text-xs sm:text-sm"
                      onClick={() => {
                        setIsDialogOpen(false);
                        setShowPasswordFields(false);
                        setPasswordData({
                          currentPassword: "",
                          newPassword: "",
                          confirmPassword: ""
                        });
                      }}
                    >
                      Close
                    </Button>
                    <Button 
                      type="button"
                      className="flex-1 h-8 sm:h-9 text-xs sm:text-sm"
                      onClick={() => setEditMode("edit")}
                    >
                      Edit User
                    </Button>
                  </>
                )}
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserManagement;