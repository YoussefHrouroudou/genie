// src/pages/CreatorPortfolio.jsx

import ProfileHeader from "../components/ProfileHeader";
import StatsSection from "../components/StatsSection";
import CampaignList from "../components/CampaignList";
import TopSubmissions from "../components/TopSubmissions";

// Mock data
import creators from "../mock/creators.creator_001.json";
import campaigns from "../mock/campaigns.creator_001.json";
import submissions from "../mock/submissions.creator_001.json";

export default function CreatorPortfolio() {
  // Calculate stats from submissions
  const stats = {
    totalSubmissions: submissions.length, // Total number of submissions
    totalViews: submissions.reduce((a, b) => a + b.views, 0), // Sum of all views
    totalEarnings: submissions.reduce((a, b) => a + b.earning_mad, 0).toFixed(2), // Sum of earnings
    avgViews: Math.round(submissions.reduce((a, b) => a + b.views, 0) / submissions.length), // Average views
    bestPlatform: (() => {
      // Determine platform with most views
      const map = {};
      submissions.forEach(s => (map[s.platform] = (map[s.platform] || 0) + s.views));
      return Object.keys(map).reduce((a, b) => (map[a] > map[b] ? a : b));
    })()
  };

  // Debugging: check data
  console.log("Creator:", creators);
  console.log("Campaigns:", campaigns);
  console.log("Submissions:", submissions);

  return (
    <div className="p-6 bg-[#E7E4DB] min-h-screen">
      {/* Header with creator info and avatar */}
      <ProfileHeader creator={creators} />

      {/* Statistics cards */}
      <StatsSection stats={stats} />

      {/* Past campaigns list */}
      <CampaignList campaigns={campaigns} />

      {/* Top submissions (show only first 6) */}
      <TopSubmissions submissions={submissions.slice(0, 6)} />
    </div>
  );
}