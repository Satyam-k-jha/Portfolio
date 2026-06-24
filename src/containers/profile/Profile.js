import React from "react";
import {greeting, contactInfo, isHireable} from "../../portfolio";
import GithubProfileCard from "../../components/githubProfileCard/GithubProfileCard";

export default function Profile() {
  const prof = {
    name: greeting.username,
    bio: contactInfo.bio,
    location: contactInfo.location,
    avatarUrl: require("../../assets/images/profile.jpg"),
    hireable: isHireable ? "Yes" : "No"
  };

  return <GithubProfileCard prof={prof} />;
}
