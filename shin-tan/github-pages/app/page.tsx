import { Portfolio } from "../../app/portfolio";
import { shelf, writing } from "../content";

export default function Home() {
  return <Portfolio articles={writing} shelf={shelf} />;
}
