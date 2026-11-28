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
import Image from "next/image";

type CreatedCampaign = {
  campaign_id: string;
  app_name: string;
  app_icon_url: string | null;
  campaign_status: string;
  tester_count: number | null;
};

type CreatedCampaignsTableProps = {
  campaigns: CreatedCampaign[];
};

const CreatedCampaignsTable = ({
  campaigns,
}: CreatedCampaignsTableProps) => {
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
                campaigns.length > 0 ? (
                  campaigns.map((campaign) => (
                    <TableRow key={campaign.campaign_id} className="group relative cursor-pointer hover:bg-muted/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="relative size-8 shrink-0 overflow-hidden rounded-full bg-muted">
                            {campaign.app_icon_url ? (
                              <Image
                                src={campaign.app_icon_url}
                                alt={`${campaign.app_name} app icon`}
                                fill
                                sizes="40px"
                                className="object-cover"
                                unoptimized
                              />
                            ) : (
                              <div className="flex size-full items-center justify-center text-sm font-semibold text-muted-foreground">
                                {campaign.app_name.charAt(0).toUpperCase()}
                              </div>
                            )}
                          </div>

                          <Link
                            href={`/dashboard/created-campaigns/${campaign.campaign_id}`}
                            className="font-medium after:absolute after:inset-0"
                          >
                            {campaign.app_name}
                          </Link>
                        </div>
                      </TableCell>

                      <TableCell>{campaign.tester_count ?? 0} joined</TableCell>

                      <TableCell className="capitalize">
                        {campaign.campaign_status}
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