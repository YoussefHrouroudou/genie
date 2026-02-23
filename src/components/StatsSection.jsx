
export default function StatsSection({ stats }) {
  // Affiche les statistiques principales du créateur sous forme de cartes
  // Chaque carte représente une métrique clé (submissions, vues, revenus, etc.)
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-6">
      
      {/* Total des publications soumises */}
      <div className="bg-[#004440] text-[#E7E4DB] p-4 rounded-lg text-center shadow">
        <p className="text-sm">Total Submissions</p>
        <p className="font-bold text-xl">{stats.totalSubmissions}</p>
      </div>

      {/* Total des vues sur toutes les publications */}
      <div className="bg-[#004440] text-[#E7E4DB] p-4 rounded-lg text-center shadow">
        <p className="text-sm">Total Views</p>
        <p className="font-bold text-xl">{stats.totalViews}</p>
      </div>

      {/* Total des gains générés par le créateur */}
      <div className="bg-[#004440] text-[#E7E4DB] p-4 rounded-lg text-center shadow">
        <p className="text-sm">Total Earnings</p>
        <p className="font-bold text-xl">{stats.totalEarnings} MAD</p>
      </div>

      {/* Moyenne des vues par publication */}
      <div className="bg-[#004440] text-[#E7E4DB] p-4 rounded-lg text-center shadow">
        <p className="text-sm">Average Views</p>
        <p className="font-bold text-xl">{stats.avgViews}</p>
      </div>

      {/* Plateforme la plus performante */}
      <div className="bg-[#004440] text-[#E7E4DB] p-4 rounded-lg text-center shadow">
        <p className="text-sm">Best Platform</p>
        <p className="font-bold text-xl">{stats.bestPlatform}</p>
      </div>
    </div>
  );
}