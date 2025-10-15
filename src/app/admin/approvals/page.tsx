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
  CheckSquare,
  MoreHorizontal,
  Search,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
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

const mockPendingUsers: any[] = [];

export default function ApprovalsPage() {
    const { toast } = useToast();
    const [pendingUsers, setPendingUsers] = useState(mockPendingUsers);

    const handleAction = (userId: string, action: 'Approve' | 'Reject') => {
        // Simulate API call
        setTimeout(() => {
            setPendingUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
            toast({
                title: `User ${action}d`,
                description: `User has been successfully ${action.toLowerCase()}d.`,
            });
        }, 500);
    };

  return (
    <div className="space-y-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <CheckSquare /> User Approvals
        </h1>
        <p className="text-muted-foreground mt-2">
          Review and approve newly registered users.
        </p>
      </MotionDiv>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Pending Users</CardTitle>
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search pending users..." className="pl-10" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Registered At</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingUsers.length > 0 ? pendingUsers.map(user => (
                <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.category}</TableCell>
                    <TableCell>{user.registeredAt}</TableCell>
                    <TableCell>
                        <AlertDialog>
                            <div className="flex gap-2">
                                <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700">
                                        <CheckCircle className="mr-2 h-4 w-4" /> Approve
                                    </Button>
                                </AlertDialogTrigger>
                                 <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Approve User?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This will grant the user full access to the platform. Are you sure?
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleAction(user.id, 'Approve')}>Approve</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>

                                <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="outline" className="text-red-600 border-red-600 hover:bg-red-50 hover:text-red-700">
                                        <XCircle className="mr-2 h-4 w-4" /> Reject
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Reject User?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                        This action will reject the user's registration. They will be notified. Are you sure?
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleAction(user.id, 'Reject')} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Reject</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </div>
                        </AlertDialog>
                    </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                    No pending approvals.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="flex justify-end items-center gap-2 mt-4">
            <Button variant="outline" size="sm" disabled={pendingUsers.length === 0}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={pendingUsers.length === 0}>
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
