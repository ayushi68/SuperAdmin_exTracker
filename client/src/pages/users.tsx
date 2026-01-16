import { useState } from "react";
import { LayoutShell } from "@/components/layout-shell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  User as UserIcon,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Loader2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

// Define the User type
type User = {
  id: number;
  name: string;
  email: string;
  signupDate: string;
  status: 'free' | 'paid';
  active: boolean;
};

// Hardcoded user data
const hardcodedUsers: User[] = [
  { id: 1, name: "John Smith", email: "john.smith@example.com", signupDate: "2024-01-15", status: 'paid', active: true },
  { id: 2, name: "Emma Johnson", email: "emma.j@example.com", signupDate: "2024-02-10", status: 'free', active: true },
  { id: 3, name: "Michael Brown", email: "michael.b@example.com", signupDate: "2024-03-05", status: 'paid', active: false },
  { id: 4, name: "Sarah Davis", email: "sarah.d@example.com", signupDate: "2024-01-22", status: 'free', active: true },
  { id: 5, name: "Robert Wilson", email: "robert.w@example.com", signupDate: "2024-02-28", status: 'paid', active: true },
  { id: 6, name: "Lisa Miller", email: "lisa.m@example.com", signupDate: "2024-03-12", status: 'free', active: false },
  { id: 7, name: "David Taylor", email: "david.t@example.com", signupDate: "2024-01-30", status: 'paid', active: true },
  { id: 8, name: "Jennifer Lee", email: "jennifer.l@example.com", signupDate: "2024-02-18", status: 'free', active: true },
  { id: 9, name: "Thomas Clark", email: "thomas.c@example.com", signupDate: "2024-03-08", status: 'paid', active: false },
  { id: 10, name: "Amanda White", email: "amanda.w@example.com", signupDate: "2024-01-25", status: 'free', active: true },
  { id: 11, name: "Christopher Martin", email: "chris.m@example.com", signupDate: "2024-02-14", status: 'paid', active: true },
  { id: 12, name: "Jessica Garcia", email: "jessica.g@example.com", signupDate: "2024-03-01", status: 'free', active: true },
];

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<User[]>(hardcodedUsers);
  const pageSize = 10;
  
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();

  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    userId: number | null;
    currentActive: boolean | null;
    userName: string | null;
  }>({
    isOpen: false,
    userId: null,
    currentActive: null,
    userName: null,
  });

  // Filter users based on search
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  
  // Get users for current page
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentPageUsers = filteredUsers.slice(startIndex, endIndex);

  const handleStatusChange = (userId: number, currentActive: boolean, userName: string) => {
    setConfirmDialog({
      isOpen: true,
      userId,
      currentActive,
      userName,
    });
  };

  const executeStatusChange = () => {
    if (!confirmDialog.userId) return;

    setIsUpdating(true);
    
    // Simulate API call with setTimeout
    setTimeout(() => {
      setUsers(prevUsers => 
        prevUsers.map(user => 
          user.id === confirmDialog.userId 
            ? { ...user, active: !user.active }
            : user
        )
      );

      toast({
        title: "Status Updated",
        description: `${confirmDialog.userName} is now ${confirmDialog.currentActive ? 'deactivated' : 'activated'}`,
      });
      
      setConfirmDialog(prev => ({ ...prev, isOpen: false }));
      setIsUpdating(false);
    }, 500);
  };

  return (
    <LayoutShell>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Users</h1>
          <p className="text-muted-foreground mt-1">Manage platform users and access</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search name or email..." 
            className="pl-9 bg-card border-border shadow-sm focus-visible:ring-primary"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
      </div>

      <Card className="rounded-2xl border-border/50 shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/20">
              <TableRow>
                <TableHead className="w-[300px]">User Details</TableHead>
                <TableHead>Signup Date</TableHead>
                <TableHead>Plan Status</TableHead>
                <TableHead>Account Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentPageUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <UserIcon className="h-8 w-8 opacity-20" />
                      <p>No users found matching "{search}"</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                currentPageUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-muted/10 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-primary/80 to-purple-400 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-primary/20">
                          {user.name.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">{user.name}</span>
                          <span className="text-xs text-muted-foreground">{user.email}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {format(new Date(user.signupDate), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={user.status === 'paid' 
                          ? "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" 
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                        }
                      >
                        {user.status === 'paid' ? "Paid Plan" : "Free Plan"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={user.active 
                          ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100" 
                          : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                        }
                      >
                        {user.active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className={user.active ? "text-destructive" : "text-green-600"}
                            onClick={() => handleStatusChange(user.id, user.active, user.name)}
                          >
                            {user.active ? (
                              <>
                                <XCircle className="mr-2 h-4 w-4" /> Deactivate Account
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="mr-2 h-4 w-4" /> Activate Account
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {filteredUsers.length > 0 && (
            <div className="flex items-center justify-between px-4 py-4 border-t bg-muted/10">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredUsers.length)} of {filteredUsers.length} entries
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={confirmDialog.isOpen} onOpenChange={(open) => !open && setConfirmDialog(p => ({...p, isOpen: false}))}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will {confirmDialog.currentActive ? 'deactivate' : 'activate'} the user account for <strong>{confirmDialog.userName}</strong>.
              {confirmDialog.currentActive 
                ? " They will no longer be able to access the platform." 
                : " They will regain access to the platform."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={executeStatusChange}
              className={confirmDialog.currentActive ? "bg-destructive hover:bg-destructive/90" : "bg-green-600 hover:bg-green-700"}
            >
              {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </LayoutShell>
  );
}