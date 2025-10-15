'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MotionDiv } from '@/components/utils/motion-div';
import {
  Users,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';

const kpis = [
  {
    title: 'Total Users',
    value: '0',
    icon: <Users className="h-6 w-6 text-muted-foreground" />,
    description: 'All registered users',
  },
  {
    title: 'Pending Approvals',
    value: '0',
    icon: <Clock className="h-6 w-6 text-muted-foreground" />,
    description: 'Users awaiting approval',
  },
  {
    title: 'Active Subscriptions',
    value: '0',
    icon: <CheckCircle className="h-6 w-6 text-muted-foreground" />,
    description: 'Users with active packages',
  },
  {
    title: 'Total Revenue',
    value: '$0',
    icon: <DollarSign className="h-6 w-6 text-muted-foreground" />,
    description: 'Total payments received',
  },
];

const recentSignups: any[] = [];

const recentLogs: any[] = [];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold font-headline">Overview</h1>
      </MotionDiv>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, index) => (
          <MotionDiv
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {kpi.title}
                </CardTitle>
                {kpi.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <p className="text-xs text-muted-foreground">
                  {kpi.description}
                </p>
              </CardContent>
            </Card>
          </MotionDiv>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <MotionDiv
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" /> Recent Signups (Last 7 Days)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSignups.length > 0 ? recentSignups.map((user) => (
                    <div key={user.email} className="flex items-center">
                        <Avatar className="h-9 w-9">
                           <AvatarImage src={user.avatar} alt="Avatar" />
                           <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4 space-y-1">
                            <p className="text-sm font-medium leading-none">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                        <div className="ml-auto font-medium text-sm text-muted-foreground">
                           {formatDistanceToNow(user.time, { addSuffix: true })}
                        </div>
                    </div>
                )) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No recent signups.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" /> Recent Audit Logs
              </CardTitle>
            </CardHeader>
            <CardContent>
               <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Action</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {recentLogs.length > 0 ? recentLogs.map((log) => (
                        <TableRow key={log.target + log.action}>
                            <TableCell>
                                <Badge variant={log.action.includes('Approved') ? 'default' : log.action.includes('Suspended') ? 'destructive' : 'secondary'}>
                                    {log.action}
                                </Badge>
                            </TableCell>
                            <TableCell>{log.target}</TableCell>
                            <TableCell className="text-right text-muted-foreground">{formatDistanceToNow(log.time, { addSuffix: true })}</TableCell>
                        </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center h-24">No recent logs.</TableCell>
                      </TableRow>
                    )}
                </TableBody>
               </Table>
            </CardContent>
          </Card>
        </MotionDiv>
      </div>
    </div>
  );
}
