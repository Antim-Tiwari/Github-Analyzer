import React from 'react'
import RepoCard from './RepoCard'

function RepoList({repos}) {

  if (!Array.isArray(repos)){
    return null;
  }

  return (
    <div className="mt-6 space-y-4">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo}/>
      ))}
    </div>
  )
}

export default RepoList