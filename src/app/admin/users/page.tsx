'use client';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { MotionDiv } from '@/components/utils/motion-div';
import {
  MoreHorizontal,
  Search,
  Users,
  CheckCircle,
  XCircle,
  PauseCircle,
  PlayCircle,
} from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

type UserStatus = 'Approved' | 'Pending' | 'Suspended' | 'Rejected';

const mockUsers = [
    { id: '1', name: 'Ravi Kumar', email: 'ravi.k@example.com', category: 'Professionals', registeredAt: '2023-10-26', status: 'Approved' as UserStatus },
    { id: '2', name: 'Priya Sharma', email: 'priya.s@example.com', category: 'Service Provider', registeredAt: '2023-10-25', status: 'Pending' as UserStatus },
    { id: '3', name: 'Amit Singh', email: 'amit.s@example.com', category: 'Material Supplier', registeredAt: '2023-10-24', status: 'Approved' as UserStatus },
    { id: '4', name: 'Sunita Devi', email: 'sunita.d@example.com', category: 'Contractor', registeredAt: '2023-10-23', status: 'Suspended' as UserStatus },
    { id: '5', name: 'Vikram Rathore', email: 'vikram.r@example.com', category: 'Builder', registeredAt: '2023-10-22', status: 'Rejected' as UserStatus },
];

type ActionType = 'Approve' | 'Reject' | 'Suspend' | 'Unsuspend';


export default function UsersPage() {
    const { toast } = useToast();
    const [users, setUsers] = useState(mockUsers);
    const [selectedUser, setSelectedUser] = useState<(typeof mockUsers[0]) | null>(null);
    const [actionType, setActionType] = useState<ActionType | null>(null);
    const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false);

    const openDialog = (user: typeof mockUsers[0], action: ActionType) => {
        setSelectedUser(user);
        setActionType(action);
        setIsAlertDialogOpen(true);
    };

    const handleAction = () => {
        if (!selectedUser || !actionType) return;
        // Simulate API call
        setTimeout(() => {
            setUsers(prevUsers => prevUsers.map(user => {
                if (user.id === selectedUser.id) {
                    let newStatus: UserStatus = user.status;
                    if (actionType === 'Approve') newStatus = 'Approved';
                    else if (actionType === 'Reject') newStatus = 'Rejected';
                    else if (actionType === 'Suspend') newStatus = 'Suspended';
                    else if (actionType === 'Unsuspend') newStatus = 'Approved';
                    return { ...user, status: newStatus };
                }
                return user;
            }));
            toast({
                title: `User ${actionType}d`,
                description: `User has been successfully ${actionType.toLowerCase()}ed.`,
            });
            setIsAlertDialogOpen(false);
        }, 500);
    };

    const getDialogContent = () => {
        if (!actionType) return { title: '', description: '' };
        switch(actionType) {
            case 'Approve':
                return { title: 'Approve User?', description: 'This will grant the user full access to the platform. Are you sure?' };
            case 'Reject':
                return { title: 'Reject User?', description: "This action will reject the user's registration. They will be notified. Are you sure?" };
            case 'Suspend':
                return { title: 'Suspend User?', description: 'This will suspend the user, preventing them from logging in. Are you sure?' };
            case 'Unsuspend':
                 return { title: 'Unsuspend User?', description: 'This will restore the user\'s access to the platform. Are you sure?' };
            default:
                return { title: '', description: '' };
        }
    };

  return (
    <div className="space-y-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Users /> User Management
        </h1>
        <p className="text-muted-foreground mt-2">
          View, approve, and manage all users on the platform.
        </p>
      </MotionDiv>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Users</CardTitle>
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search users by name or email..." className="pl-10" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>User Category</TableHead>
                <TableHead>Registered At</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length > 0 ? users.map(user => (
                <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.category}</TableCell>
                    <TableCell>{user.registeredAt}</TableCell>
                    <TableCell>
                        <Badge variant={
                            user.status === 'Approved' ? 'default' :
                            user.status === 'Pending' ? 'secondary' :
                            'destructive'
                        }>
                            {user.status}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                {user.status !== 'Approved' && (
                                <DropdownMenuItem onClick={() => openDialog(user, 'Approve')}>
                                    <CheckCircle className="mr-2 h-4 w-4" /> Approve
                                </DropdownMenuItem>
                                )}
                                {user.status !== 'Rejected' && (
                                <DropdownMenuItem onClick={() => openDialog(user, 'Reject')}>
                                    <XCircle className="mr-2 h-4 w-4" /> Reject
                                </DropdownMenuItem>
                                )}
                                {user.status !== 'Suspended' ? (
                                <DropdownMenuItem onClick={() => openDialog(user, 'Suspend')}>
                                    <PauseCircle className="mr-2 h-4 w-4" /> Suspend
                                </DropdownMenuItem>
                                ) : (
                                <DropdownMenuItem onClick={() => openDialog(user, 'Unsuspend')}>
                                    <PlayCircle className="mr-2 h-4 w-4" /> Unsuspend
                                </DropdownMenuItem>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">
                    No users found.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <AlertDialog open={isAlertDialogOpen} onOpenChange={setIsAlertDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>{getDialogContent().title}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {getDialogContent().description}
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                        onClick={handleAction}
                        className={actionType === 'Reject' || actionType === 'Suspend' ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}
                    >
                        {actionType}
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
          <div className="flex justify-end items-center gap-2 mt-4">
            <Button variant="outline" size="sm">
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
