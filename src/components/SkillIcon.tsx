import React from "react";
import {
  BarChart3,
  Braces,
  Code2,
  Database,
  FileCode2,
  FlaskConical,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  PieChart,
  Table2,
  Terminal,
} from "lucide-react";

interface SkillIconProps {
  name: string;
  className?: string;
}

export const SkillIcon: React.FC<SkillIconProps> = ({
  name,
  className = "w-3.5 h-3.5 text-[#C084FC]",
}) => {
  switch (name.toLowerCase()) {
    case "c":
    case "c++":
      return <Terminal className={className} />;
    case "java":
      return <Braces className={className} />;
    case "python":
      return <Code2 className={className} />;
    case "html":
      return <FileCode2 className={className} />;
    case "css":
      return <Layers className={className} />;
    case "javascript":
      return <Globe className={className} />;
    case "flask":
      return <FlaskConical className={className} />;
    case "sql":
    case "mysql":
      return <Database className={className} />;
    case "git":
      return <GitBranch className={className} />;
    case "github":
      return <FolderGit2 className={className} />;
    case "vs code":
      return <Code2 className={className} />;
    case "excel":
      return <Table2 className={className} />;
    case "power bi":
      return <BarChart3 className={className} />;
    case "tableau":
      return <PieChart className={className} />;
    default:
      return <Code2 className={className} />;
  }
};

export default SkillIcon;
