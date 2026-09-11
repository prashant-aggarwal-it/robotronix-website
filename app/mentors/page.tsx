import { permanentRedirect } from "next/navigation";

export default function MentorsRedirectPage() {
  permanentRedirect("/team");
}
