import { MenuCard } from "./menu-card"

interface MenuItem {
  id: number
  name: string
  description: string
  price: string
  image: string
}

interface CategoryProps {
  category: {
    category: string
    description: string
    items: MenuItem[]
  }
}

export function MenuCategory({ category }: CategoryProps) {
  return (
    <section className="space-y-6">
      <div className="border-b-2 border-primary pb-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">{category.category}</h2>
        <p className="text-muted-foreground text-lg">{category.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {category.items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
