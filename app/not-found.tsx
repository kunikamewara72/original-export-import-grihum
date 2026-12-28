import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function NotFound(){return <section className="not-found"><span className="eyebrow">Grihum / 404</span><div className="not-found-number">404</div><h1>This path has<br/><em>yet to connect.</em></h1><p>The page you’re looking for may have moved, or the address may need another look.</p><Link href="/" className="button button-gold">Return to the beginning <ArrowUpRight size={16}/></Link></section>}
