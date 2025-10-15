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
import { FileText, Search } from 'lucide-react';
import { MotionDiv } from '@/components/utils/motion-div';
import { Button } from '@/components/ui/button';

const mockLogs: any[] = [];

export default function AuditLogsPage() {
  return (
    <div className="space-y-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <FileText /> Audit Logs
        </h1>
        <p className="text-muted-foreground mt-2">
          Review all administrative actions taken on the platform.
        </p>
      </MotionDiv>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Logs</CardTitle>
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search logs..." className="pl-10" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Admin</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockLogs.length > 0 ? mockLogs.map(log => (
                <TableRow key={log.id}>
                    <TableCell>{log.admin}</TableCell>
                    <TableCell>{log.action}</TableCell>
                    <TableCell>{log.target}</TableCell>
                    <TableCell>{log.reason}</TableCell>
                    <TableCell>{log.date}</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                    No audit logs found.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="flex justify-end items-center gap-2 mt-4">
            <Button variant="outline" size="sm" disabled={mockLogs.length === 0}>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled={mockLogs.length === 0}>
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
