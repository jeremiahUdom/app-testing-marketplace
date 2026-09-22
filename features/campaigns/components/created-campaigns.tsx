import { getMyCreatedCampaigns } from "../actions"
import { CampaignFilter } from "../types/campaign"
import CreatedCampaignTable from "./created-campaign-table"

const CreatedCampaigns = async ({
  filter,
  userId,
}: {
  filter: CampaignFilter,
  userId: string,
}) => {
  const campaigns = await getMyCreatedCampaigns(filter, userId)

  return <CreatedCampaignTable campaigns={campaigns.data} />
}

export default CreatedCampaigns