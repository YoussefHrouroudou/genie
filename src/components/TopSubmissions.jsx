
export default function TopSubmissions({ submissions }) {
  return (
    <div className="my-6">
      <h2 className="text-[#004440] text-xl font-bold mb-3">Top Submissions</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {submissions.map(s => (
          <div
            key={s.id}
            className="bg-[#E7E4DB] p-4 rounded-lg shadow hover:scale-105 transition"
          >
            {/* Embed the submission video using iframe */}
            <iframe
              className="w-full h-48 rounded-md"
              src={s.video_url}
              title={s.campaign_title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>

            <p className="mt-2 font-bold text-[#004440]">{s.campaign_title}</p>
            <p className="text-[#004440]/70">
              {s.platform} • {s.views} views • {s.earning_mad} MAD
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}