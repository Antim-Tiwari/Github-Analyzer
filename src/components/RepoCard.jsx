import React from 'react'

function RepoCard({ repo }) {
  return (
    <div className="border rounded-lg p-4 hover:shadow transition">
      
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-blue-600">{repo.name}</h3>

        <div className="flex gap-4 text-sm">
            <span>⭐ {repo.stargazers_count}</span>
            <span>🍴 {repo.forks_count}</span>
        </div>
      </div>

      <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
        <span>{repo.language || "Unknown"}</span>
        <span>Updated {new Date (repo.updated_at).toLocaleDateString()}</span>
      </div>

    </div>
  )
}

export default RepoCard