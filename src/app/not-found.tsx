export default function NotFound() {
  return (
    <main className="missing">
      <h1>This page isn’t here</h1>
      <p>The link may be old. Everything I’ve built is on the home page.</p>
      <a className="pill pill--light" href="/">
        Go to the home page
      </a>
    </main>
  );
}
