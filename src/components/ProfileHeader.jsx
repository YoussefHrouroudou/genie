// src/components/ProfileHeader.jsx
import image from '../assets/images/img3.png';

export default function ProfileHeader({ creator }) {
  if (!creator) return null;

  return (
    <div className="flex justify-center mt-10">
      {/* Profile Card */}
      <div className="bg-[#E7E4DB] p-6 rounded-lg shadow-md flex flex-col items-center gap-6 w-full max-w-4xl">
        
        {/* Avatar */}
        <div className="w-32 h-32 rounded-full overflow-hidden flex items-center justify-center bg-[#004440]">
          <img
            src={image}
            alt={creator.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Creator Info */}
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold text-[#004440]">{creator.name}</h1>
          <p className="text-[#004440]/80">{creator.username}</p>
          <p className="text-[#004440]/60 mt-2">{creator.bio}</p>
          <p className="text-[#004440]/60 mt-1 font-semibold">{creator.city}</p>
        </div>

        {/* Professional Static Social Icons */}
        <div className="flex gap-6 mt-4 text-[#004440]">
          {/* Instagram (clean line icon) */}
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2"/>
            <circle cx="12" cy="12" r="5" strokeWidth="2"/>
            <circle cx="17.5" cy="6.5" r="1.5" strokeWidth="2"/>
          </svg>

          {/* YouTube */}
          <svg className="w-6 h-6 text-[#004440]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a2.998 2.998 0 00-2.114-2.12C19.653 3.5 12 3.5 12 3.5s-7.653 0-9.384.566a2.998 2.998 0 00-2.114 2.12A31.043 31.043 0 000 12a31.043 31.043 0 00.502 5.814 2.998 2.998 0 002.114 2.12C4.347 20.5 12 20.5 12 20.5s7.653 0 9.384-.566a2.998 2.998 0 002.114-2.12A31.043 31.043 0 0024 12a31.043 31.043 0 00-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>

          {/* X/Twitter */}
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
          </svg>
        </div>

      </div>
    </div>
  );
}