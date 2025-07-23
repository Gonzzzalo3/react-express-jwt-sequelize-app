import DishCard from "./DishCard";

const dishes = [
  {
    title: "Ceviche Clásico",
    description: "Pescado fresco marinado en jugo de limón con cebolla y ají.",
    image: "https://www.feastingathome.com/wp-content/uploads/2015/04/Ceviche-11.jpg",
  },
  {
    title: "Lomo Saltado",
    description: "Carne salteada con papas, tomate y arroz.",
    image: "https://img.tastelife.tv/assets/uploads/2021/04/01663_20210331_Lomo_Saltado_Peruvian_-_sirloin_stir_fried_with_onions_tomato_and_cilantro_served_with_steamed_white_rice.jpg",
  },
  {
    title: "Ají de Gallina",
    description: "Guiso cremoso de pollo con ají amarillo y pan.",
    image: "https://i1.wp.com/www.southamericatotheworld.com/wp-content/uploads/2020/02/Aji-de-Gallina-set1-1.jpg?ssl=1",
  },
];

function DishList() {
  return (
    <section className="flex flex-wrap gap-6 justify-center p-6">
      {dishes.map((dish, idx) => (
        <DishCard key={idx} {...dish} />
      ))}
    </section>
  );
}

export default DishList;