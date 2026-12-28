import { whatsappLink } from '../content/site.js';
import { useContent } from '../i18n.js';

export default function Contact({ as: Title = 'h2' }) {
  const { site, ui } = useContent();
  const whatsapp = whatsappLink(site.whatsapp);
  return (
    <section className="j-contact" aria-labelledby="titulo-contactos">
      <Title id="titulo-contactos">{ui.contact}</Title>
      <dl>
        <div>
          <dt>Instagram</dt>
          <dd><a href={site.instagram.url} target="_blank" rel="noreferrer">{site.instagram.handle}</a></dd>
          <dd>{ui.contactInstagram}</dd>
        </div>
        <div>
          <dt>WhatsApp</dt>
          {whatsapp ? (
            <><dd><a href={whatsapp} target="_blank" rel="noreferrer">{site.whatsapp.display}</a></dd><dd>{ui.contactWhatsapp}</dd></>
          ) : (
            <><dd className="j-off">{ui.whatsappOff[0]}</dd><dd>{ui.whatsappOff[1]}</dd></>
          )}
        </div>
        <div>
          <dt>{ui.contactPlace}</dt>
          <dd>{site.place}</dd>
        </div>
      </dl>
    </section>
  );
}
