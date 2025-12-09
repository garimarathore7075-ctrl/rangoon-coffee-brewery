import { Layout } from "@/components/layout/Layout";
import { Coffee, Croissant, Salad, Cake, Sparkles } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface MenuCategory {
  name: string;
  icon: React.ReactNode;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    name: "Coffee & Beverages",
    icon: <Coffee className="w-5 h-5" />,
    items: [
      { name: "Espresso", description: "Rich, bold shot of pure coffee essence", price: "₹120" },
      { name: "Americano", description: "Espresso with hot water, smooth and strong", price: "₹150" },
      { name: "Cappuccino", description: "Equal parts espresso, steamed milk, and foam", price: "₹180" },
      { name: "Signature Latte", description: "Velvety espresso with artful latte art", price: "₹200" },
      { name: "Flat White", description: "Double ristretto with silky microfoam", price: "₹190" },
      { name: "Mocha", description: "Espresso with chocolate and steamed milk", price: "₹220" },
      { name: "Matcha Latte", description: "Ceremonial grade matcha with oat milk", price: "₹240" },
      { name: "Cold Brew", description: "Slow-steeped for 18 hours, smooth and refreshing", price: "₹200" },
      { name: "Iced Caramel Latte", description: "Espresso with caramel over ice", price: "₹230" },
      { name: "Hot Chocolate", description: "Rich Belgian chocolate with whipped cream", price: "₹180" },
      { name: "Fresh Mint Tea", description: "Soothing fresh mint leaves steeped to perfection", price: "₹140" },
      { name: "Chai Latte", description: "Spiced Indian chai with creamy steamed milk", price: "₹160" },
    ],
  },
  {
    name: "Breakfast",
    icon: <Croissant className="w-5 h-5" />,
    items: [
      { name: "Avocado Toast", description: "Smashed avo on sourdough with poached eggs", price: "₹320" },
      { name: "Classic Eggs Benedict", description: "Poached eggs, hollandaise on English muffin", price: "₹350" },
      { name: "Fluffy Pancakes", description: "Stack of three with maple syrup and berries", price: "₹280" },
      { name: "Granola Bowl", description: "Housemade granola with Greek yogurt and honey", price: "₹240" },
      { name: "Breakfast Burrito", description: "Scrambled eggs, beans, cheese, and salsa", price: "₹300" },
      { name: "French Toast", description: "Brioche with cinnamon, vanilla, and fresh fruits", price: "₹290" },
      { name: "Omelette Platter", description: "Three-egg omelette with choice of fillings", price: "₹280" },
      { name: "Açaí Bowl", description: "Açaí blend topped with granola and fresh fruits", price: "₹320" },
    ],
  },
  {
    name: "Bakes & Desserts",
    icon: <Cake className="w-5 h-5" />,
    items: [
      { name: "Butter Croissant", description: "Flaky, golden layers of pure butter bliss", price: "₹140" },
      { name: "Almond Croissant", description: "Filled with frangipane and toasted almonds", price: "₹180" },
      { name: "Chocolate Brownie", description: "Rich, fudgy with a crisp top", price: "₹160" },
      { name: "Carrot Cake", description: "Moist cake with cream cheese frosting", price: "₹200" },
      { name: "Classic Tiramisu", description: "Espresso-soaked layers with mascarpone", price: "₹240" },
      { name: "Cheesecake", description: "New York style with berry compote", price: "₹260" },
      { name: "Cinnamon Roll", description: "Warm, gooey with cream cheese glaze", price: "₹180" },
      { name: "Banana Bread", description: "Homemade, served warm with butter", price: "₹140" },
    ],
  },
  {
    name: "Meals & Bowls",
    icon: <Salad className="w-5 h-5" />,
    items: [
      { name: "Caesar Salad", description: "Romaine, parmesan, croutons, house dressing", price: "₹320" },
      { name: "Buddha Bowl", description: "Quinoa, roasted veggies, hummus, tahini", price: "₹380" },
      { name: "Grilled Chicken Sandwich", description: "Herb chicken, aioli, greens on ciabatta", price: "₹350" },
      { name: "Mushroom Risotto", description: "Creamy arborio with wild mushrooms", price: "₹400" },
      { name: "Pesto Pasta", description: "Penne with basil pesto and cherry tomatoes", price: "₹360" },
      { name: "Falafel Wrap", description: "Crispy falafel, hummus, veggies in lavash", price: "₹300" },
      { name: "Soup of the Day", description: "Freshly made, served with sourdough", price: "₹200" },
      { name: "Margherita Pizza", description: "Wood-fired with fresh mozzarella and basil", price: "₹420" },
    ],
  },
  {
    name: "Specials",
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      { name: "Rangoon Signature Brew", description: "Our secret blend – smooth with hints of caramel", price: "₹250" },
      { name: "Lavender Honey Latte", description: "Espresso with lavender-infused honey", price: "₹260" },
      { name: "Rose Cardamom Coffee", description: "Indian-inspired aromatic coffee", price: "₹240" },
      { name: "Affogato", description: "Vanilla gelato drowned in espresso", price: "₹280" },
      { name: "Weekend Brunch Platter", description: "Eggs, bacon, toast, pancakes, fruits", price: "₹550" },
      { name: "High Tea Set", description: "Selection of pastries, sandwiches, and tea", price: "₹650" },
    ],
  },
];

const Menu = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <span className="text-olive text-sm tracking-[0.2em] uppercase font-medium">
              Our Menu
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Crafted with Care
            </h1>
            <p className="text-muted-foreground text-lg">
              From the first sip to the last bite, every item is made with love 
              and the finest ingredients
            </p>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-20">
            {menuData.map((category, categoryIndex) => (
              <div key={category.name} className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center text-olive">
                    {category.icon}
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                    {category.name}
                  </h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={item.name}
                      className="group p-6 bg-card rounded-xl shadow-soft hover:shadow-card transition-all duration-300"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1 flex-1">
                          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors">
                            {item.name}
                          </h3>
                          <p className="text-muted-foreground text-sm">
                            {item.description}
                          </p>
                        </div>
                        <span className="text-primary font-medium whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center text-muted-foreground text-sm max-w-2xl mx-auto">
            All prices are inclusive of taxes. Please inform our staff about any 
            allergies or dietary requirements. Menu items and prices are subject 
            to change.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Menu;
