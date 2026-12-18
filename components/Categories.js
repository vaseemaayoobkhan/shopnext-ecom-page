
const categories = [
  { name: "Electronics", icon: "bi-laptop" },
  { name: "Fashion", icon: "bi-handbag" },
  { name: "Home & Living", icon: "bi-house" },
  { name: "Beauty", icon: "bi-droplet" },
  { name: "Sports", icon: "bi-globe" },
  { name: "Toys & Kids", icon: "bi-joystick" },
  { name: "Books", icon: "bi-book" },
  { name: "Pet Supplies", icon: "bi-heart" },
  { name: "View All", icon: "bi-grid" },
];

export default function Categories() {
  return (
    <section className="categories-section">
      <div className="categories-list">
        {categories.map((category, index) => (
          <div className="category-item" key={category.name}>
            <div className={`category-icon category-color-${index}`}>
              <i className={`bi ${category.icon}`}></i>
            </div>

            <span>{category.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
