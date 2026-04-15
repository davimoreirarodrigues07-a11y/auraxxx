import { createFileRoute } from "@tanstack/react-router";
import GamerPanel from "@/components/GamerPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Painel External — Gaming Panel" },
      { name: "description", content: "Painel profissional estilo gamer com design neon azul" },
    ],
  }),
  component: Index,
});

function Index() {
  return <GamerPanel />;
}
