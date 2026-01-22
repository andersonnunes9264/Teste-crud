import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Home() {
  return (
    <div>
      <h1>Página Principal</h1>
      <Button variant="default">
        <Link href="/novaPagina">Ir para nova página</Link>
        </Button>
    </div>
  );
}
