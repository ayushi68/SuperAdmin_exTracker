import { useState } from "react";
import { LayoutShell } from "@/components/layout-shell";
import { useSubscriptionMetrics, useRecentSubscriptions } from "@/hooks/use-revenue";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { ChevronLeft, ChevronRight, Zap, CreditCard } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCard } from "@/components/stats-card";

export default function SubscriptionPage() {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const monthlyAverageRevenue = 0;
  
  const { data: metrics, isLoading: metricsLoading } = useSubscriptionMetrics();
  const { data: recent, isLoading: tableLoading } = useRecentSubscriptions(page, pageSize);
  const items = recent?.data?.items || [];

  const formatINR = (amount: string | number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(Number(amount));
  };

  const totalPages = recent?.data ? Math.ceil(recent.data.total / pageSize) : 1;

  return (
    <LayoutShell>
      <div className="mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground">Subscriptions</h1>
        <p className="text-muted-foreground mt-1">Manage user subscriptions and revenue</p>
      </div>

      {metricsLoading ? (
        <Skeleton className="h-32  rounded-2xl mb-8" />
      ) : (
        <div className="mb-8 flex flex-col md:flex-row gap-16 w-full">
          <StatsCard
            title="Active Subscribers"
            value={formatINR(monthlyAverageRevenue || 0)}
            icon={Zap}
            iconColor="text-yellow-600"
            bgColor="bg-yellow-100 dark:bg-yellow-900/30"
            className="md:w-1/3 border-l-4 border-l-yellow-500"
          />

          <StatsCard
            title="Monthly Average Revenue"
            value={formatINR(monthlyAverageRevenue || 0)}
            icon={Zap}
            iconColor="text-yellow-600"
            bgColor="bg-yellow-100 dark:bg-yellow-900/30"
            className="md:w-1/3 border-l-4 border-l-yellow-500"
          />
        </div>
      )}

      <Card className="rounded-2xl border-border/50 shadow-sm overflow-hidden">
        <CardHeader className="bg-muted/30 border-b flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Subscriptions</CardTitle>
            {/* <CardDescription>Transactions from the last 15 days</CardDescription> */}
          </div>
          <div className="bg-primary/10 text-primary p-2 rounded-lg">
            <CreditCard className="w-5 h-5" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {tableLoading ? (
            <div className="p-4 space-y-4">
              {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/20">
                <TableRow>
                  <TableHead className="w-[250px]">User</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                      No recent subscriptions found
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item: any) => (
                    <TableRow key={item.id} className="hover:bg-muted/10 transition-colors">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                            {item.user.charAt(0)}
                          </div>
                          {item.user}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {format(new Date(item.date), "MMM dd, yyyy • hh:mm a")}
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        {formatINR(item.amount)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-4 border-t bg-muted/10">
            <div className="text-sm text-muted-foreground">
              Showing {((page - 1) * pageSize) + 1} to {Math.min(page * pageSize, recent?.data?.total || 0)} of {recent?.data?.total || 0} entries
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1 || tableLoading}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages || tableLoading}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </LayoutShell>
  );
}
