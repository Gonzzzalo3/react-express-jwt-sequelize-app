import DishCard from "./DishCard";

const dishes = [
  {
    id: 1,
    title: "Ceviche Clásico",
    description: "Pescado fresco marinado en jugo de limón con cebolla y ají.",
    image:
      "https://www.feastingathome.com/wp-content/uploads/2015/04/Ceviche-11.jpg",
  },
  {
    id: 2,
    title: "Lomo Saltado",
    description: "Carne salteada con papas, tomate y arroz.",
    image:
      "https://bing.com/th?id=OSK.57b608ba8f22866528b6a9d6bd1fece8",
  },
  {
    id: 3,
    title: "Ají de Gallina",
    description: "Guiso cremoso   de pollo con ají amarillo y pan.",
    image:
      "https://bing.com/th?id=OSK.9a00536c3324a7c0cdd3b249b8b15e11",
  },
];

function DishList() {
  return (
    <section className="flex flex-wrap gap-6 justify-center p-6">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          id={dish.id}             // ← pasamos id estático
          title={dish.title}
          description={dish.description}
          image={dish.image}
        />
      ))}
    </section>
  );
}

export default DishList;