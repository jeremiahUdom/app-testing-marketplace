import { getJoinedCampaigns } from "../actions/get"
import { Filter } from "../types/campaign"
import JoinedCampaignTable from "./joined-campaigns-table"

const JoinedCampaigns = async ({
  filter,
  userId,
}: {
  filter: Filter,
  userId: string,
}) => {
  const campaigns = await getJoinedCampaigns(filter, userId)

  return <JoinedCampaignTable campaigns={campaigns.data} />
}

export default JoinedCampaigns