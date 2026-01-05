
function ProfileCard({profile}) {

  return (
    <div className="w-full bg-white border rounded-xl p-6 flex gap-6 items-center">
        <img src={profile.avatar_url} alt="avatar" className="w-28 h-28 rounded-full"/>
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{profile.name || profile.login}</h2>
          <p className="text-gray-600 mt-1 max-w-2xl">{profile.bio || "No Bio Available"}</p>
          <div className="flex gap-6 mt-4 text-sm font-medium">
            <span>👥 {profile.followers} Followers</span>
            <span>👤 {profile.following} Following</span>
            <span>📦 {profile.public_repos} Repos</span>
          </div>
          <a href={profile.html_url} target="_blank" className="inline-block mt-4 text-blue-600 font-semibold hover:underline">Visit Github</a>
        </div>
    </div>
  )
}

export default ProfileCard