import { navigation, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>{profile.name}, {profile.location}</p>
        <nav aria-label="Footer">
          {navigation.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
