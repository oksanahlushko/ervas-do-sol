import { site, whatsappLink } from '../content/site.js';

export default function Contact({ as: Title = 'h2' }) {
  const whatsapp = whatsappLink();
  return (
    <section className="j-contact" aria-labelledby="titulo-contactos">
      <Title id="titulo-contactos">Contactos</Title>
      <dl>
        <div>
          <dt>Instagram</dt>
          <dd><a href={site.instagram.url} target="_blank" rel="noreferrer">{site.instagram.handle}</a></dd>
          <dd>Para acompanhar o jardim e enviar uma mensagem.</dd>
        </div>
        <div>
          <dt>WhatsApp</dt>
          {whatsapp ? (
            <><dd><a href={whatsapp} target="_blank" rel="noreferrer">{site.whatsapp.display}</a></dd><dd>Para perguntas sobre o jardim e o que está a ser preparado.</dd></>
          ) : (
            <><dd className="j-off">Em breve</dd><dd>As encomendas por WhatsApp ainda não estão abertas.</dd></>
          )}
        </div>
        <div>
          <dt>Jardim</dt>
          <dd>{site.place}</dd>
        </div>
      </dl>
    </section>
  );
}
