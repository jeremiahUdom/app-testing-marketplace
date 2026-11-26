
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const joinedCampaigns = [];

const JoinedCampaignsTable = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Joined Campaigns</CardTitle>

        <Link 
          href="/dashboard/campaigns?tab=joined&filter=all" 
          className="inline-flex items-center text-primary"
        >
          View all
          <ChevronRight className="ml-1 size-4" />
        </Link>
      </CardHeader>

      <CardContent>
        <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead className="whitespace-nowrap">Campaign Status</TableHead>
                <TableHead>Participation</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {
                joinedCampaigns.length > 0 ? (
                  joinedCampaigns.map((campaign) => (
                    <TableRow key={campaign.id} className="group relative cursor-pointer hover:bg-muted/50 transition-colors">
                      <TableCell className="font-medium">
                        <Link
                          href={`/dashboard/joined-campaigns/${campaign.id}`}
                          className="after:absolute after:inset-0"
                        >
                          {campaign.app_name}
                        </Link>
                      </TableCell>

                      <TableCell className="capitalize">
                        {campaign.campaign_status}
                      </TableCell>

                      <TableCell className="capitalize">
                        {campaign.participation_status}
                      </TableCell>

                      <TableCell>
                        <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                      </TableCell>
                    </TableRow>
                  ))
                ): (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-32 text-center text-sm text-muted-foreground"
                    >
                      You haven&apos;t joined any campaigns yet.
                    </TableCell>
                  </TableRow>
                )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default JoinedCampaignsTable
