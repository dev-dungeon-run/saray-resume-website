import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiSwift,
  SiReact,
  SiAngular,
  SiDotnet,
  SiGit,
  SiGithub,
  SiAndroidstudio,
  SiLinux,
  SiMysql,
  SiMongodb,
  SiAutodeskmaya,
  SiUnity,
  SiJest,
  SiCypress,
  SiClaude,
  SiOpenai,
  SiGithubcopilot,
  SiTypescript,
  SiPostman,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { VscVscode, VscAzure } from "react-icons/vsc";
import { TbBrandAdobe, TbMasksTheater, TbCode, TbApi } from "react-icons/tb";

const ICONS = {
  python: SiPython,
  java: FaJava,
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  swift: SiSwift,
  react: SiReact,
  angular: SiAngular,
  dotnet: SiDotnet,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  androidstudio: SiAndroidstudio,
  linux: SiLinux,
  mysql: SiMysql,
  mongodb: SiMongodb,
  azure: VscAzure,
  adobe: TbBrandAdobe,
  maya: SiAutodeskmaya,
  unity: SiUnity,
  jest: SiJest,
  cypress: SiCypress,
  playwright: TbMasksTheater, // no official Playwright logo in the icon set
  claude: SiClaude,
  openai: SiOpenai,
  copilot: SiGithubcopilot,
  typescript: SiTypescript,
  postman: SiPostman,
  sqlserver: DiMsqlServer,
  api: TbApi,
};

/** Logo for a technology; falls back to a generic code icon. */
export default function TechIcon({ name, ...props }) {
  const Icon = ICONS[name] ?? TbCode;
  return <Icon aria-hidden="true" focusable="false" {...props} />;
}
