import { redirect } from "next/navigation";
import { siteRoutes } from "@/utils/constants/site-routes";

export default function ChatPage() {
  redirect(siteRoutes.install);
}
