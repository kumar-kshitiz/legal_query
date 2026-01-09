import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

interface Props {
  loading: boolean;
  error: string | null;
  stats: any[];
  recentQueries: any[];
}

const AdminOverview = ({ loading, error, stats, recentQueries }: Props) => {
  if (loading) {
    return <div className="text-center p-10 text-gray-500">Loading Dashboard...</div>;
  }

  if (error) {
    return (
      <div className="text-center p-10 text-red-600 bg-red-50 rounded-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-1">
          Monitor platform performance and user activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Queries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Queries</CardTitle>
          <CardDescription>
            Latest legal queries submitted by users.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentQueries.length ? (
              recentQueries.map((q) => (
                <div key={q._id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{q.fullName}</p>
                    <p className="text-sm text-muted-foreground">
                      {q.issueCategory}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="capitalize">{q.status}</Badge>
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-center text-muted-foreground">
                No recent queries found.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminOverview;
