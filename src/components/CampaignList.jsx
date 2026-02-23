
export default function CampaignList({ campaigns }) {
  return (
    <div className="my-8">
      <h2 className="text-2xl font-bold text-[#004440] mb-6 text-center">Past Campaigns</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map(c => (
          <div 
            key={c.id} 
            className="bg-[#E7E4DB] rounded-xl shadow-lg p-5 hover:shadow-2xl hover:scale-105 transition transform duration-300 flex flex-col justify-between"
          >
            {/* Campaign Title */}
            <h3 className="text-lg font-bold text-[#004440] mb-2">{c.title}</h3>
            
            {/* Brand and Platform */}
            <div className="flex items-center justify-between mt-auto">
              <span className="text-[#004440]/70 font-semibold">{c.brand}</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold 
                               ${c.platform === "TikTok" ? "bg-black text-[#E7E4DB]" : 
                                 c.platform === "Instagram" ? "bg-[#004440] text-[#E7E4DB]" : 
                                 "bg-[#004440] text-[#E7E4DB]"}`}>
                {c.platform}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}