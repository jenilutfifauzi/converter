import { Link } from "react-router-dom";
import { ReactNode } from "react";

interface ToolCardProps {
  to: string;
  icon: ReactNode;
  iconBg: string;
  title: string;
  description: string;
}

export const ToolCard = ({ to, icon, iconBg, title, description }: ToolCardProps) => (
  <Link to={to} className="block group">
    <div className="bg-card p-4 rounded-xl shadow-sm h-full flex items-center gap-4 transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1">
      <div className={`p-3 rounded-full ${iconBg}`}>
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  </Link>
);