export default function NotFound() {
  return (
    <main className="notfound wrap">
      <p className="label">404</p>
      <h1 className="section-title">This page isn't part of any workflow.</h1>
      <p>The link may be old. Everything now lives on the home page.</p>
      <a className="btn btn-solid" href="/">
        Back to the home page
      </a>
    </main>
  );
}
