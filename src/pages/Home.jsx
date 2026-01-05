import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import ProfileCard from "../components/ProfileCard";
import RepoList from "../components/RepoList";

function Home() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (userName) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.github.com/users/${userName}`
      );

      if (!res.ok) {
        throw new Error("User not found");
      }

      const resRepo = await fetch(
        `https://api.github.com/users/${userName}/repos`
      );

      const profileData = await res.json();
      const repoData = await resRepo.json();

      setProfile(profileData);
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
      setProfile(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} />

      {loading && (
        <p className="text-center mt-6 font-semibold">
          Loading GitHub data...
        </p>
      )}

      {error && (
        <p className="text-center mt-6 text-red-600 font-semibold">
          {error}
        </p>
      )}

      {profile && <ProfileCard profile={profile} />}

      {repos.length > 0 && <RepoList repos={repos} />}
    </>
  );
}

export default Home;
