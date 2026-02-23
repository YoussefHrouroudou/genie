import React from 'react'
import ProfileHeader from './components/ProfileHeader'
import CreatorPortfolio from './pages/CreatorPortfolio'
import StatsSection from './components/StatsSection'
import TopSubmissions from './components/TopSubmissions'
import CampaignList from './components/CampaignList'
const App = () => {
  return (
	<div>
	  <ProfileHeader />
	  <CreatorPortfolio />
	  <StatsSection stats={{
		totalSubmissions: 12,
		totalViews: 56150,
		totalEarnings: 2807.5,
		avgViews: 4679.17,
		bestPlatform: "TikTok"
	  }} />
	  <TopSubmissions submissions={JSON.parse(localStorage.getItem('submissions') || '[]')} />
	  <CampaignList campaigns={JSON.parse(localStorage.getItem('campaigns') || '[]')} />
	</div>
  )
}

export default App

