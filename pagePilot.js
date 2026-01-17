import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export default function PetFoodStore() {
  const products = [
    { id: 1, name: "Ração Premium para Cães", price: "R$ 129,90", img: "https://images.unsplash.com/photo-1558788353-f76d92427f16" },
    { id: 2, name: "Ração Natural para Gatos", price: "R$ 99,90", img: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a" },
    { id: 3, name: "Petiscos Funcionais", price: "R$ 39,90", img: "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Chef Max Alimentação Natural</h1>
        <Button className="flex gap-2">
          <ShoppingCart size={18} /> Carrinho
        </Button>
      </header>

      <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Card key={p.id} className="rounded-2xl shadow-sm">
            <img src={p.img} alt={p.name} className="h-48 w-full object-cover rounded-t-2xl" />
            <CardContent className="p-4">
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-gray-600 mb-3">{p.price}</p>
              <Button className="w-full">Comprar</Button>
            </CardContent>
          </Card>
        ))}
      </main>

      <footer className="mt-12 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Chef Max Alimentação Natural. Todos os direitos reservados.
      </footer>
    </div>
  );
}
