import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section className="hero" data-weather="deployment-control-center">
        <h1>Blown off course</h1>
        <div className="hero__foot">
          <p>This page does not exist, or it has moved.</p>
          <div className="actions"><Link className="pill" href="/">Back to the summit</Link></div>
        </div>
      </section>
    </main>
  );
}
