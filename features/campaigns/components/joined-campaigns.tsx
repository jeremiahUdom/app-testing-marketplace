import { getJoinedCampaigns } from "../actions"
import { CampaignFilter } from "../types/campaign"
import JoinedCampaignTable from "./joined-campaigns-table"

const JoinedCampaigns = async ({
  filter,
  userId,
}: {
  filter: CampaignFilter,
  userId: string,
}) => {
  const campaigns = await getJoinedCampaigns(filter, userId)

  return <JoinedCampaignTable campaigns={campaigns.data} />
}

export default JoinedCampaigns