import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const services = [
  ["📱", "Reels y TikToks", "Vídeos verticales, ágiles y creativos para conectar con tu comunidad en redes sociales."],
  ["✂️", "Edición de vídeo", "Montaje, cortes, transiciones, música, subtítulos y ritmo visual para contar mejor tu historia."],
  ["📣", "Anuncios para redes", "Vídeos promocionales de productos, ofertas y campañas para presentar tu marca."],
  ["💬", "Subtítulos y motion", "Textos animados, rótulos y gráficos que ayudan a que tu mensaje destaque."],
  ["🎨", "Identidad audiovisual", "Estilo, colores y recursos visuales coherentes para que tus vídeos se reconozcan."],
  ["🚀", "Pack de contenido", "Varias piezas adaptadas a diferentes formatos para mantener activas tus redes."],
];

const projects = [
  { category: "producto", style: "t1", tagline: <>Nuevo<br />sabor.</>, title: "Lanzamiento de producto", type: "Vídeo vertical · Producto" },
  { category: "moda", style: "t2", tagline: <>Tu estilo.<br />Tu momento.</>, title: "Campaña de moda", type: "Reel · Moda y accesorios" },
  { category: "comida", style: "t3", tagline: <>¡Qué<br />antojo!</>, title: "Promoción gastronómica", type: "Vídeo corto · Restauración" },
  { category: "negocio", style: "t4", tagline: <>Conecta<br />contigo.</>, title: "Marca y comunidad", type: "Historia de marca · Negocio local" },
  { category: "producto", style: "t5", tagline: <>Hazlo<br />brillar.</>, title: "Spot de accesorios", type: "Anuncio · Producto" },
  { category: "negocio", style: "t6", tagline: <>Tu idea.<br />En grande.</>, title: "Presentación de servicio", type: "Vídeo promocional · Negocios" },
];

const filters = [["todos", "Todos"], ["producto", "Producto"], ["moda", "Moda"], ["comida", "Comida"], ["negocio", "Negocios"]];
const navItems = [["#inicio", "Inicio"], ["#servicios", "Servicios"], ["#portfolio", "Vídeos"], ["#promos", "Promociones"], ["#contacto", "Contacto"]];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap nav">
        <a className="brand" href="#inicio"><span className="brand-mark">▶</span> EDICIONES HORIZONTE</a>
        <button className="menu-btn" type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        <nav className={`links${open ? " open" : ""}`}>
          {navItems.map(([href, label]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="nav-cta" href="#contacto">Hablemos ↗</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow"><i /> CREATIVIDAD EN MOVIMIENTO</span>
          <h1>Tu marca merece <span>ser vista.</span></h1>
          <p>Convertimos tus ideas en vídeos cortos que llaman la atención. Creamos contenido dinámico para Instagram, TikTok, YouTube Shorts y mucho más.</p>
          <div className="hero-actions"><a className="btn btn-primary" href="#portfolio">Ver proyectos ▶</a><a className="btn btn-secondary" href="#servicios">Descubrir servicios</a></div>
          <p className="hero-note">✦ Ideas frescas · Edición creativa · Historias que conectan</p>
        </div>
        <div className="visual" aria-label="Ilustración decorativa de un vídeo en un teléfono">
          <div className="blob" /><span className="spark spark-one">✳</span><span className="spark spark-two">✦</span>
          <div className="phone"><div className="phone-screen"><div className="phone-caption">DALE<br />AL PLAY.</div></div></div>
          <div className="float-tag tag-one">🎬 Vídeos con impacto</div><div className="float-tag tag-two">✨ Tu idea, en movimiento</div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, children, description }) {
  return <div className="section-head"><span className="kicker">{kicker}</span><h2>{children}</h2><p>{description}</p></div>;
}

function Services() {
  return (
    <section id="servicios"><div className="wrap">
      <SectionHeading kicker="Lo que hacemos" description="Diseñamos piezas audiovisuales pensadas para captar miradas, comunicar mensajes y dar personalidad a cada negocio.">Contenido que se mueve<br />al ritmo de tu marca.</SectionHeading>
      <div className="services">{services.map(([icon, title, description]) => <article className="service" key={title}><div className="service-icon">{icon}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
    </div></section>
  );
}

function Portfolio({ onProjectClick }) {
  const [filter, setFilter] = useState("todos");
  return (
    <section className="portfolio" id="portfolio"><div className="wrap">
      <SectionHeading kicker="Ideas en pantalla" description="Conceptos de vídeos publicitarios para distintos sectores. Las miniaturas son ejemplos gráficos de presentación; puedes sustituirlas por tus propios vídeos.">Un vistazo a lo que<br />podemos crear.</SectionHeading>
      <div className="filters" role="group" aria-label="Filtrar proyectos">{filters.map(([value, label]) => <button className={`filter${filter === value ? " active" : ""}`} type="button" key={value} onClick={() => setFilter(value)}>{label}</button>)}</div>
      <div className="projects">{projects.filter((project) => filter === "todos" || project.category === filter).map((project) =>
        <article className="project" key={project.title} onClick={onProjectClick}>
          <div className={`thumb ${project.style}`}><strong>{project.tagline}</strong></div>
          <div className="project-info"><h3>{project.title}</h3><p>{project.type}</p></div>
        </article>)}
      </div>
    </div></section>
  );
}

function Promotion() {
  return <section className="promo" id="promos"><div className="wrap promo-grid">
    <div><span className="kicker">Promoción de lanzamiento</span><h2>Empieza a contar tu historia en vídeo.</h2><p>Presenta tu marca con un pack inicial de contenido para redes sociales. Una propuesta de ejemplo para dar visibilidad a tu negocio.</p><a className="btn btn-primary" href="#contacto">Quiero información ↗</a></div>
    <div className="offer"><small>PACK REDES · EJEMPLO</small><strong>3 vídeos</strong><p>Una idea, tres piezas verticales para dar vida a tus publicaciones.</p></div>
  </div></section>;
}

function Technology() {
  return <section><div className="wrap"><div className="tech"><div><span className="kicker">Un extra para tu marca</span><h2>También te ayudamos con tecnología.</h2><p>Como complemento a la producción audiovisual, ofrecemos apoyo básico en presencia digital: páginas web, configuración de herramientas y asesoramiento tecnológico.</p></div><span className="tech-pill">💻 Servicios digitales</span></div></div></section>;
}

function Contact() {
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Consulta desde la web de Ediciones Horizonte");
    const body = encodeURIComponent(`Nombre: ${data.get("name")}\nCorreo: ${data.get("email")}\n\nIdea:\n${data.get("message")}`);
    window.location.href = `mailto:aleluyamolina@gmail.com?subject=${subject}&body=${body}`;
  }
  return <section className="contact" id="contacto"><div className="wrap contact-grid">
    <div className="contact-copy"><span className="kicker">Hablemos de tu idea</span><h2>¿Creamos algo que se recuerde?</h2><p>Cuéntanos qué necesitas y prepararemos una propuesta audiovisual adaptada a tu proyecto.</p><div className="contact-details"><span>✉ aleluyamolina@gmail.com</span><span>☎ +34 600 000 000</span><span>◎ Instagram · Facebook</span></div></div>
    <form onSubmit={submit}><label htmlFor="name">Tu nombre</label><input id="name" name="name" placeholder="¿Cómo te llamas?" required /><label htmlFor="email">Tu correo</label><input id="email" name="email" type="email" placeholder="nombre@ejemplo.com" required /><label htmlFor="message">¿Qué vídeo tienes en mente?</label><textarea id="message" name="message" placeholder="Cuéntanos tu idea..." required /><button className="btn btn-primary" type="submit">Preparar mensaje ↗</button><small className="form-note">Formulario de demostración: abrirá tu aplicación de correo para enviar la consulta.</small></form>
  </div></section>;
}

function App() {
  const [toast, setToast] = useState(false);
  function showToast() {
    setToast(true);
    window.setTimeout(() => setToast(false), 2600);
  }
  return <>
    <Header />
    <main><Hero /><Services /><Portfolio onProjectClick={showToast} /><Promotion /><Technology /><Contact /></main>
    <footer><div className="wrap footer-row"><strong>▶ EDICIONES HORIZONTE</strong><span>© {new Date().getFullYear()} · Proyecto académico de edición de vídeo publicitario</span><a href="/ediciones-horizonte.zip" download>Descargar web (ZIP) ↓</a><a href="#inicio">Volver arriba ↑</a></div></footer>
    <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">Ejemplo conceptual: sustituye esta tarjeta por tu vídeo final.</div>
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
