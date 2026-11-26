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

const createdCampaigns = [];

const CreatedCampaignsTable = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Created Campaigns</CardTitle>

        <Link 
          href="/dashboard/campaigns?tab=created&filter=all" 
          className="inline-flex items-center text-primary"
        >
          View all <ChevronRight className="ml-1 size-4" />
        </Link>
      </CardHeader>

      <CardContent>
        <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign</TableHead>
                <TableHead>Testers</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {
              
                createdCampaigns.length > 0 ? (
                  createdCampaigns.map((campaign) => (
                    <TableRow key={campaign.id} className="group relative cursor-pointer hover:bg-muted/50 transition-colors">
                      <TableCell className="font-medium">
                        <Link
                          href={`/dashboard/created-campaigns/${campaign.id}`}
                          className="after:absolute after:inset-0"
                        >
                          {campaign.app_name}
                        </Link>
                      </TableCell>

                      <TableCell>{campaign.testers} joined</TableCell>

                      <TableCell className="capitalize">
                        {campaign.status}
                      </TableCell>

                      <TableCell>
                        <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-32 text-center text-sm text-muted-foreground"
                    >
                      You haven&apos;t created any campaigns yet.
                    </TableCell>
                  </TableRow>
                )
              }
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default CreatedCampaignsTable