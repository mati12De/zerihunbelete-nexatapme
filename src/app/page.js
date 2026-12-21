import ProfileCard from "./profile-card";

export default function Home() {
  return (
    <main className="profile-page">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <ProfileCard />
    </main>
  );
}
