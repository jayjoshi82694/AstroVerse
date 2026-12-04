import { ArrowLeft, BookOpen, GraduationCap, Orbit, UserRound } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function SiteNav({ backTo = "/", backLabel = "Home" }: { backTo?: string; backLabel?: string }) {
  const { user } = useAuth();
  return (
    <header className="nav-shell page-navigation">
      <Link className="brand" to="/"><span className="brand-orbit"><i /></span>ASTRO<span>VERSE</span></Link>
      <nav className="page-links">
        <Link to="/academy"><GraduationCap /> Space Academy</Link>
        <Link to="/space-book"><BookOpen /> Space Book</Link>
        <Link to="/compare"><Orbit /> Compare Planets</Link>
        <Link to={user ? "/dashboard" : "/login"}><UserRound /> {user ? "Dashboard" : "Sign in"}</Link>
      </nav>
      <Link className="page-back" to={backTo}><ArrowLeft /> {backLabel}</Link>
    </header>
  );
}
