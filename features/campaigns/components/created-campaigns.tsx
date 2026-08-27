import { getCreatedCampaigns } from "../actions/get"
import { Filter } from "../types/campaign"
import CreatedCampaignTable from "./created-campaign-table"

const CreatedCampaigns = async ({
  filter,
  userId,
}: {
  filter: Filter,
  userId: string,
}) => {
  const campaigns = await getCreatedCampaigns(filter, userId)

  return <CreatedCampaignTable campaigns={campaigns.data} />
}

export default CreatedCampaigns