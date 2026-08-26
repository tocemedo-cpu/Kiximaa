"use client";

import { FormEvent, useEffect, useState } from "react";

type FeedbackItem = {
  id: number;
  name: string;
  company: string;
  role: string;
  rating: number;
  message: string;
};

function Stars({ value, label }: { value: number; label?: string }) {
  return <span className="stars" aria-label={label ?? `${value} em 5 estrelas`}>{[1, 2, 3, 4, 5].map(star => <span key={star} className={star <= value ? "active" : ""}>★</span>)}</span>;
}

export default function Feedback() {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [average, setAverage] = useState(0);
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/feedback")
      .then(response => response.json())
      .then(data => {
        setItems(Array.isArray(data.feedback) ? data.feedback : []);
        setAverage(typeof data.average === "number" ? data.average : 0);
      })
      .catch(() => undefined);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          company: formData.get("company"),
          role: formData.get("role"),
          rating,
          message: formData.get("message"),
          consent: formData.get("consent") === "on",
          website: formData.get("website"),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Não foi possível enviar.");
      form.reset();
      setRating(0);
      setStatus("success");
      setMessage("Obrigado. O seu feedback foi recebido e será publicado após validação.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Não foi possível enviar. Tente novamente.");
    }
  }

  return (
    <section className="section feedback" id="feedback">
      <div className="section-shell">
        <div className="section-intro split-intro feedback-head">
          <div><span className="overline">VOZ DA REDE</span><h2>A plataforma melhora com quem <em>a utiliza.</em></h2></div>
          <p>Compradores, fornecedores e parceiros podem classificar a experiência KIXIMA. Cada contributo é analisado antes de ser apresentado publicamente.</p>
        </div>
        <div className="feedback-layout">
          <div className="feedback-wall">
            <div className="rating-summary">
              <div><strong>{items.length ? average.toFixed(1) : "—"}</strong><span>em 5</span></div>
              <div><Stars value={Math.round(average)} label={items.length ? `Média de ${average.toFixed(1)} em 5 estrelas` : "Ainda sem avaliações publicadas"} /><p>{items.length ? `${items.length} avaliações verificadas apresentadas` : "As primeiras avaliações verificadas aparecerão aqui."}</p></div>
            </div>
            <div className="testimonial-grid">
              {items.length ? items.map(item => (
                <article key={item.id}>
                  <Stars value={item.rating} />
                  <blockquote>“{item.message}”</blockquote>
                  <div><span>{item.name.charAt(0)}</span><p><b>{item.name}</b><small>{item.role} · {item.company}</small></p></div>
                </article>
              )) : (
                <div className="feedback-empty"><i aria-hidden="true"></i><h3>Feedback real, não decorativo.</h3><p>A KIXIMA só publicará opiniões submetidas por utilizadores e validadas pela equipa — sem testemunhos inventados.</p></div>
              )}
            </div>
          </div>
          <form className="feedback-form" onSubmit={submit}>
            <span>PARTILHE A SUA EXPERIÊNCIA</span>
            <h3>Ajude-nos a construir uma rede melhor.</h3>
            <div className="rating-input" role="radiogroup" aria-label="Classificação">
              <small>A sua classificação *</small>
              <div>{[1, 2, 3, 4, 5].map(star => <button type="button" key={star} className={star <= rating ? "active" : ""} onClick={() => setRating(star)} aria-label={`${star} estrelas`} aria-pressed={rating === star}>★</button>)}</div>
            </div>
            <div className="form-row"><label>Nome *<input name="name" required maxLength={80} /></label><label>Empresa *<input name="company" required maxLength={120} /></label></div>
            <label>Perfil *<select name="role" required defaultValue=""><option value="" disabled>Seleccione</option><option>Comprador</option><option>Fornecedor</option><option>Parceiro</option><option>Outro</option></select></label>
            <label>Feedback *<textarea name="message" required maxLength={700} rows={5} placeholder="Conte-nos o que funcionou e o que podemos melhorar." /></label>
            <label className="consent"><input type="checkbox" name="consent" required /><span>Autorizo a KIXIMA a analisar este feedback e, após validação, a publicá-lo com o meu nome, perfil e empresa.</span></label>
            <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            <button className="button button--primary feedback-submit" type="submit" disabled={status === "sending" || rating === 0}>{status === "sending" ? "A enviar…" : "Enviar feedback"}</button>
            {message && <p className={`form-status form-status--${status}`} role="status">{message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
