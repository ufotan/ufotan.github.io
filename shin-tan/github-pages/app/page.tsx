import { Portfolio } from "../../app/portfolio";
import { shelf, writing } from "../content";
import { websiteId } from "../tracking-config";

export default function Home() {
  return <Portfolio articles={writing} shelf={shelf} showPrivacy={!!websiteId} />;
}
