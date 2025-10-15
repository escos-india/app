'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DollarSign, Search, MoreHorizontal } from 'lucide-react';
import { MotionDiv } from '@/components/utils/motion-div';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';

const mockPayments: any[] = [];

export default function PaymentsPage() {
  return (
    <div className="space-y-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <DollarSign /> Payments
        </h1>
        <p className="text-muted-foreground mt-2">
          View and manage user payment records.
        </p>
      </MotionDiv>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Payments</CardTitle>
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search payments..." className="pl-10" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Package</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPayments.length > 0 ? mockPayments.map(payment => (
                <TableRow key={payment.id}>
                    <TableCell>{payment.user}</TableCell>
                    <TableCell>{payment.package}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>
                        <Badge variant={payment.status === 'Completed' ? 'default' : 'secondary'}>
                            {payment.status}
                        </Badge>
                    </TableCell>
                    <TableCell>{payment.txnId}</TableCell>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem disabled={payment.status === 'Completed'}>Mark as Received</DropdownMenuItem>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={7} className="text-center h-24">
                    No payments found.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="flex justify-end items-center gap-2 mt-4">
            <Button variant="outline" size="sm" disabled={mockPayments.length === 0}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={mockPayments.length === 0}>
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
