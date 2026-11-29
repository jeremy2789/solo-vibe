const recipes = ["Pancakes", "Tomato soup", "Lemon cake"];

export default function Home() {
  return (
    <main>
      <h1>Recipe box</h1>
      <ul>
        {recipes.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </main>
  );
}
