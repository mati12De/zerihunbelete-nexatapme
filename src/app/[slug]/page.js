import { cache } from "react";
import { notFound } from "next/navigation";
import ProfileCard from "../profile-card";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// cache() makes the page and the metadata share ONE request,
// so a single visit counts as a single view.
const getProfile = cache(async (slug) => {
  const res = await fetch(
    `${API_URL}/api/profiles/${encodeURIComponent(slug)}`,
    { cache: "no-store" },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Could not load profile");
  return res.json();
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const profile = await getProfile(slug);
  if (!profile) return { title: "Profile not found" };

  return {
    title: `${profile.name} · ${profile.organization}`,
    description: profile.bio || `${profile.role} at ${profile.organization}`,
  };
}

export default async function ProfilePage({ params }) {
  const { slug } = await params;
  const profile = await getProfile(slug);
  if (!profile) notFound();

  return (
    <main className="profile-page">
      <ProfileCard profile={profile} />
    </main>
  );
}
