import { useState } from "react";
import { LayoutShell } from "@/components/layout-shell";
import { useAdRevenue } from "@/hooks/use-revenue";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { Loader2, ChevronLeft, ChevronRight, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdRevenuePage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  const { data, isLoading } = useAdRevenue(page, pageSize);

  const formatINR = (amount: string) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(Number(amount));
  };

  const totalPages = data?.data ? Math.ceil((data.data.total || 0) / pageSize) : 1;

  return (
    <LayoutShell>
      <div className="mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground">Ad Revenue</h1>
        <p className="text-muted-foreground mt-1">Track daily advertisement earnings</p>
      </div>

      <Card className="rounded-2xl border-border/50 shadow-sm overflow-hidden">
        <CardHeader className="bg-muted/30 border-b flex flex-row items-center justify-between">
          <div>
            <CardTitle>Revenue Records</CardTitle>
            <CardDescription>Daily breakdown of ad revenue generation</CardDescription>
          </div>
          <div className="bg-primary/10 text-primary p-2 rounded-lg">
            <TrendingUp className="w-5 h-5" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="p-4 flex justify-end border-b">
             <div className="flex items-center gap-2">
               <span className="text-sm text-muted-foreground">Rows per page:</span>
               <Select value={pageSize.toString()} onValueChange={(v) => { setPageSize(Number(v)); setPage(1); }}>
                 <SelectTrigger className="w-[70px] h-8">
                   <SelectValue placeholder="10" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectItem value="10">10</SelectItem>
                   <SelectItem value="25">25</SelectItem>
                   <SelectItem value="50">50</SelectItem>
                 </SelectContent>
               </Select>
             </div>
          </div>

          {isLoading ? (
            <div className="p-4 space-y-4">
              {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/20">
                <TableRow>
                  <TableHead className="w-[200px]">Date</TableHead>
                  {/* <TableHead>Currency</TableHead> */}
                  <TableHead className="text-right">Revenue Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.data?.items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                      No revenue records found
                    </TableCell>
                  </TableRow>
                ) : (
                  data?.data?.items.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/10 transition-colors">
                      <TableCell className="font-medium">
                        {format(new Date(item.date), "MMMM dd, yyyy")}
                      </TableCell>
                      {/* <TableCell>
                        <span className="inline-flex items-center px-2 py-1 rounded-md bg-muted text-xs font-medium">
                          {item.currency}
                        </span>
                      </TableCell> */}
                      <TableCell className="text-right font-bold text-primary">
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
              Showing {((page - 1) * pageSize) + 1} to {Math.min(page * pageSize, data?.data?.total || 0)} of {data?.data?.total || 0} entries
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1 || isLoading}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages || isLoading}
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
