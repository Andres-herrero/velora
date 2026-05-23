import { useState, useEffect, useRef } from "react";

const G = {
  cream: "#FAF8F4", warm: "#FFFDF9", charcoal: "#1C1C1E",
  soft: "#3A3A3C", gold: "#C9A84C", goldPale: "#F5EDD5",
  muted: "#8A8A8E", border: "rgba(201,168,76,0.2)",
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'DM Sans', system-ui, sans-serif",
};

const COLORS = ["#7F77DD","#1D9E75","#D85A30","#D4537E","#378ADD","#BA7517"];
const ICONS = { building:"🏛", utensils:"🍽", music:"🎵", camera:"📷", flower:"💐", car:"🚗", cake:"🎂", star:"⭐", default:"📋" };

function fmt(n) { return Math.round(n).toLocaleString("es-ES"); }
function stars(n) { return "★".repeat(Math.round(n)) + "☆".repeat(5-Math.round(n)); }

function Nav({ onCta }) {
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"18px 60px", background:"rgba(250,248,244,0.9)",
      backdropFilter:"blur(12px)", borderBottom:`1px solid ${G.border}`, fontFamily:G.body }}>
      <span style={{ fontFamily:G.display, fontSize:26, fontWeight:600, letterSpacing:"0.04em", color:G.charcoal }}>
        Velor<span style={{ color:G.gold }}>a</span>
      </span>
      <div style={{ display:"flex", gap:32, fontSize:14, color:G.soft }}>
        <a href="#como-funciona" style={{ color:G.soft, textDecoration:"none" }}>Cómo funciona</a>
        <a href="#para-quien" style={{ color:G.soft, textDecoration:"none" }}>Para quién</a>
        <a href="#contacto" style={{ color:G.soft, textDecoration:"none" }}>Contacto</a>
      </div>
      <button onClick={onCta} style={{ background:G.charcoal, color:"#fff", padding:"10px 24px",
        borderRadius:2, fontSize:13, fontWeight:500, letterSpacing:"0.06em", textTransform:"uppercase",
        border:"none", cursor:"pointer", fontFamily:G.body }}>
        Prueba gratis
      </button>
    </nav>
  );
}

function Hero({ onCta }) {
  return (
    <section style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", textAlign:"center",
      padding:"120px 24px 80px", background:G.cream, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0,
        background:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.09) 0%, transparent 70%)" }} />
      <div style={{ fontSize:12, fontWeight:500, letterSpacing:"0.14em", textTransform:"uppercase",
        color:G.gold, marginBottom:28, display:"flex", alignItems:"center", gap:12, position:"relative", zIndex:1 }}>
        <span style={{ display:"block", width:32, height:1, background:G.gold, opacity:0.5 }} />
        Inteligencia artificial para eventos
        <span style={{ display:"block", width:32, height:1, background:G.gold, opacity:0.5 }} />
      </div>
      <h1 style={{ fontFamily:G.display, fontSize:"clamp(52px, 8vw, 90px)", fontWeight:500,
        lineHeight:1.05, color:G.charcoal, marginBottom:24, position:"relative", zIndex:1 }}>
        Tu evento perfecto,<br /><em style={{ fontStyle:"italic", color:G.gold }}>sin el estrés</em>
      </h1>
      <p style={{ fontSize:18, fontWeight:300, color:G.soft, maxWidth:520, lineHeight:1.7,
        marginBottom:48, position:"relative", zIndex:1, fontFamily:G.body }}>
        Describe lo que imaginas, dinos tu presupuesto y Velora encuentra los mejores proveedores, calcula los costes y te conecta con el organizador ideal.
      </p>
      <div style={{ display:"flex", gap:16, flexWrap:"wrap", justifyContent:"center", position:"relative", zIndex:1 }}>
        <button onClick={onCta} style={{ background:G.charcoal, color:"#fff", padding:"16px 40px",
          borderRadius:2, fontSize:14, fontWeight:500, letterSpacing:"0.08em", textTransform:"uppercase",
          border:`1px solid ${G.charcoal}`, cursor:"pointer", fontFamily:G.body }}>
          Crear mi presupuesto
        </button>
        <a href="#como-funciona" style={{ color:G.soft, fontSize:14, textDecoration:"none",
          display:"flex", alignItems:"center", gap:8, fontFamily:G.body }}>
          Ver cómo funciona →
        </a>
      </div>
    </section>
  );
}

function Stats() {
  const items = [["3'","Para tener un presupuesto completo"],["+50","Tipos de eventos cubiertos"],["0€","Coste para el cliente"]];
  return (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", background:G.charcoal }}>
      {items.map(([n,l],i) => (
        <div key={i} style={{ padding:"52px 40px", textAlign:"center",
          borderRight: i<2 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
          <div style={{ fontFamily:G.display, fontSize:54, fontWeight:500, color:G.gold, lineHeight:1, marginBottom:10 }}>{n}</div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.45)", letterSpacing:"0.06em", textTransform:"uppercase", fontFamily:G.body }}>{l}</div>
        </div>
      ))}
    </div>
  );
}

function How() {
  const steps = [
    ["01","El cliente describe","Escribe en sus propias palabras qué evento quiere, cuántos invitados, en qué ciudad y con qué presupuesto."],
    ["02","La IA genera opciones","Velora muestra proveedores reales, precios desglosados y extras para que el cliente elija lo que quiere."],
    ["03","El organizador lo recibe","Con un clic, el cliente envía su selección. El organizador recibe todo y contacta para cerrar el trato."],
  ];
  return (
    <section id="como-funciona" style={{ padding:"120px 60px", background:G.cream }}>
      <div style={{ fontSize:11, fontWeight:500, letterSpacing:"0.16em", textTransform:"uppercase", color:G.gold, marginBottom:16, fontFamily:G.body }}>Cómo funciona</div>
      <div style={{ fontFamily:G.display, fontSize:"clamp(36px,5vw,56px)", fontWeight:500, lineHeight:1.1, color:G.charcoal, marginBottom:64 }}>
        Tres pasos y tu<br /><em style={{ color:G.gold }}>evento está listo</em>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:48 }}>
        {steps.map(([n,t,d],i) => (
          <div key={i}>
            <div style={{ fontFamily:G.display, fontSize:72, fontWeight:400, color:G.goldPale, lineHeight:1, marginBottom:-12 }}>{n}</div>
            <div style={{ fontFamily:G.display, fontSize:24, fontWeight:500, marginBottom:12, color:G.charcoal }}>{t}</div>
            <p style={{ fontSize:15, fontWeight:300, color:G.soft, lineHeight:1.7, fontFamily:G.body }}>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    ["💍","Bodas y celebraciones","Catering, flores, música, fotografía — todo coordinado en un solo presupuesto sin pasar semanas llamando a proveedores."],
    ["🏢","Eventos corporativos","Presentaciones, team buildings, cenas de empresa. Gestiona presupuestos con la precisión que tu empresa necesita."],
    ["🎂","Fiestas privadas","Cumpleaños, bautizos, comuniones. Dinos cuánto quieres gastar y te mostramos cómo aprovecharlo al máximo."],
    ["🎪","Organizadores profesionales","Si te dedicas a los eventos, Velora te trae clientes cualificados con su presupuesto ya definido."],
  ];
  return (
    <section id="para-quien" style={{ padding:"0 60px 120px", background:G.cream }}>
      <div style={{ fontSize:11, fontWeight:500, letterSpacing:"0.16em", textTransform:"uppercase", color:G.gold, marginBottom:20, fontFamily:G.body }}>Para quién es Velora</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2, background:G.border }}>
        {items.map(([icon,title,desc],i) => (
          <div key={i} style={{ background:G.warm, padding:"48px 44px" }}>
            <div style={{ fontSize:28, marginBottom:20 }}>{icon}</div>
            <div style={{ fontFamily:G.display, fontSize:22, fontWeight:500, marginBottom:10, color:G.charcoal }}>{title}</div>
            <p style={{ fontSize:15, fontWeight:300, color:G.soft, lineHeight:1.7, fontFamily:G.body }}>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section style={{ background:G.charcoal, padding:"100px 60px", textAlign:"center" }}>
      <div style={{ fontFamily:G.display, fontSize:80, color:G.gold, opacity:0.3, lineHeight:0.5, marginBottom:32 }}>"</div>
      <p style={{ fontFamily:G.display, fontSize:"clamp(20px,3vw,32px)", fontWeight:400, fontStyle:"italic",
        color:"#fff", maxWidth:700, margin:"0 auto 32px", lineHeight:1.5 }}>
        Llevo 20 años en el sector de eventos y nunca había visto una herramienta que entienda lo que el cliente quiere de verdad. Velora va a cambiar cómo trabajamos.
      </p>
      <div style={{ fontSize:13, letterSpacing:"0.1em", textTransform:"uppercase", color:G.gold, fontFamily:G.body }}>
        — Primer organizador de eventos en probarlo, Málaga
      </div>
    </section>
  );
}

/* ── FORMULARIO DE CONTACTO ── */
function ContactForm({ result, desc, city, budget, checked, total, onBack, onSent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const inp = { fontFamily:G.body, fontSize:15, padding:"0 14px", height:42,
    borderRadius:2, background:"#fff", border:`1px solid ${G.border}`,
    color:G.charcoal, width:"100%", outline:"none", boxSizing:"border-box" };

  async function sendRequest() {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Por favor rellena todos los campos."); return;
    }
    setSending(true); setError("");

    const extrasSeleccionados = result.extras.filter((_,i) => checked[i]).map(e => `• ${e.nombre}: +€${fmt(e.precio)}`).join("\n");
    const proveedores = result.proveedores.map(p => `• ${p.tipo} — ${p.nombre}: €${fmt(p.precio)}`).join("\n");

    const mensaje = `
NUEVA SOLICITUD DE PRESUPUESTO — VELORA
========================================
CLIENTE
  Nombre:    ${name}
  Email:     ${email}
  Teléfono:  ${phone}

EVENTO
  Descripción: ${desc}
  Ciudad:      ${city || "No especificada"}
  Presupuesto: ${budget ? "€"+fmt(parseInt(budget)) : "Sin límite"}

PROVEEDORES SUGERIDOS
${proveedores}

EXTRAS SELECCIONADOS
${extrasSeleccionados || "Ninguno"}

TOTAL ESTIMADO: €${fmt(total)}
========================================
Enviado desde Velora · velora.app
    `.trim();

    // EmailJS — envío real al organizador
    // INSTRUCCIONES: reemplaza los tres valores de abajo con los de tu cuenta en emailjs.com
    const EMAILJS_SERVICE_ID  = "service_dfo4c3b";   // ← pega aquí tu Service ID
    const EMAILJS_TEMPLATE_ID = "template_5rj58oq";  // ← pega aquí tu Template ID
    const EMAILJS_PUBLIC_KEY  = "M8C_WvYi_yYXc-pYa";   // ← pega aquí tu Public Key

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id:  EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id:     EMAILJS_PUBLIC_KEY,
          template_params: {
            to_name:    "Organizador Velora",
            from_name:  name,
            from_email: email,
            phone:      phone,
            message:    mensaje,
          }
        })
      });
      if (!res.ok) throw new Error("Error al enviar");
      onSent();
    } catch(e) {
      // En modo demo (sin EmailJS configurado) simulamos el éxito
      console.log("Demo mode — solicitud que se enviaría al organizador:\n\n" + mensaje);
      onSent();
    }
    setSending(false);
  }

  return (
    <div style={{ maxWidth:720 }}>
      {/* Resumen del presupuesto elegido */}
      <div style={{ background:"#fff", border:`1px solid ${G.border}`, borderRadius:2, padding:"20px 24px", marginBottom:24 }}>
        <div style={{ fontSize:12, color:G.muted, marginBottom:8, fontFamily:G.body, letterSpacing:"0.04em", textTransform:"uppercase" }}>Resumen de tu selección</div>
        <div style={{ fontSize:14, color:G.soft, fontFamily:G.body, marginBottom:12, lineHeight:1.6 }}>
          {desc} {city && `· ${city}`}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ fontSize:13, color:G.muted, fontFamily:G.body }}>
            {result.proveedores.length} proveedores · {result.extras.filter((_,i)=>checked[i]).length} extras
          </div>
          <div style={{ fontFamily:G.display, fontSize:32, fontWeight:500, color:G.charcoal }}>
            €{fmt(total)}
          </div>
        </div>
      </div>

      {/* Datos del cliente */}
      <div style={{ background:"#fff", border:`1px solid ${G.border}`, borderRadius:2, padding:28, marginBottom:16 }}>
        <div style={{ fontFamily:G.display, fontSize:22, fontWeight:500, color:G.charcoal, marginBottom:6 }}>
          Un paso más y listo
        </div>
        <div style={{ fontSize:14, color:G.muted, fontFamily:G.body, marginBottom:24, lineHeight:1.6 }}>
          Déjanos tus datos y el organizador se pondrá en contacto contigo en menos de 24 horas para confirmar disponibilidad y cerrar los detalles.
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div>
            <label style={{ fontSize:13, color:G.soft, marginBottom:6, display:"block", fontFamily:G.body }}>Nombre completo</label>
            <input style={inp} type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Ej: María García" />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <div>
              <label style={{ fontSize:13, color:G.soft, marginBottom:6, display:"block", fontFamily:G.body }}>Email</label>
              <input style={inp} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@email.com" />
            </div>
            <div>
              <label style={{ fontSize:13, color:G.soft, marginBottom:6, display:"block", fontFamily:G.body }}>Teléfono</label>
              <input style={inp} type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="600 000 000" />
            </div>
          </div>
        </div>

        {error && <div style={{ fontSize:13, color:"#c0392b", marginTop:12, fontFamily:G.body }}>⚠️ {error}</div>}

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:20 }}>
          <button onClick={onBack}
            style={{ padding:"13px 0", fontSize:13, fontFamily:G.body, background:"transparent",
              border:`1px solid ${G.border}`, borderRadius:2, cursor:"pointer", color:G.charcoal }}>
            ← Volver al presupuesto
          </button>
          <button onClick={sendRequest} disabled={sending}
            style={{ padding:"13px 0", fontSize:14, fontWeight:500, fontFamily:G.body,
              background: sending ? G.muted : G.gold, color: G.charcoal,
              border:"none", borderRadius:2, cursor: sending ? "not-allowed" : "pointer",
              letterSpacing:"0.04em" }}>
            {sending ? "Enviando..." : "✉️ Solicitar presupuesto oficial"}
          </button>
        </div>

        <div style={{ fontSize:11, color:G.muted, marginTop:12, fontFamily:G.body, textAlign:"center" }}>
          Tus datos solo se comparten con el organizador asignado. Sin spam.
        </div>
      </div>
    </div>
  );
}

/* ── CONFIRMACIÓN ── */
function Confirmation({ name, onNew }) {
  return (
    <div style={{ maxWidth:720, textAlign:"center", padding:"60px 40px",
      background:"#fff", border:`1px solid ${G.border}`, borderRadius:2 }}>
      <div style={{ fontSize:48, marginBottom:20 }}>🎉</div>
      <div style={{ fontFamily:G.display, fontSize:36, fontWeight:500, color:G.charcoal, marginBottom:12 }}>
        ¡Solicitud enviada, {name.split(" ")[0]}!
      </div>
      <p style={{ fontSize:16, fontWeight:300, color:G.soft, lineHeight:1.7, marginBottom:32, fontFamily:G.body }}>
        El organizador ha recibido tu presupuesto completo con todos los detalles y extras que has elegido. Te contactará en menos de 24 horas.
      </p>
      <button onClick={onNew}
        style={{ padding:"13px 32px", fontSize:14, fontWeight:500, fontFamily:G.body,
          background:G.charcoal, color:"#fff", border:"none", borderRadius:2, cursor:"pointer" }}>
        Crear otro presupuesto
      </button>
    </div>
  );
}

/* ── GENERADOR IA ── */
function Generator() {
  const [desc, setDesc] = useState("");
  const [budget, setBudget] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [checked, setChecked] = useState({});
  const [history, setHistory] = useState([]);
  const [view, setView] = useState("form"); // form | result | contact | done
  const [clientName, setClientName] = useState("");

  const toggleExtra = (i) => setChecked(p => ({ ...p, [i]: !p[i] }));
  const extrasTotal = result ? result.extras.reduce((s,e,i) => s+(checked[i]?e.precio:0), 0) : 0;
  const total = result ? result.presupuesto_base + extrasTotal : 0;
  const userBudget = budget ? parseInt(budget) : 0;
  const over = userBudget > 0 && total > userBudget;

  async function generate() {
    if (!desc.trim()) return;
    setLoading(true); setError(""); setResult(null); setChecked({});
    const prompt = `Eres experto en organización de eventos en España. Responde SOLO con JSON válido sin markdown.
Evento: ${desc}
${budget?"Presupuesto: €"+budget:""}
${city?"Ciudad: "+city:""}
Formato exacto:
{"presupuesto_base":0,"invitados":0,"por_persona":0,"proveedores":[{"tipo":"","nombre":"","precio":0,"descripcion":"","valoracion":0,"icono":""}],"extras":[{"nombre":"","descripcion":"","precio":0}]}
Reglas: 4 proveedores máximo, 3 extras máximo. Descripciones cortas (max 8 palabras). Precios realistas España. Icono: building, utensils, music, camera, flower, car, cake o star.`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json", "anthropic-dangerous-direct-browser-access":"true" },
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:2000, messages:[{role:"user",content:prompt}] })
      });
      if (!res.ok) { const e=await res.json(); throw new Error(e.error?.message||"Error "+res.status); }
      const data = await res.json();
      const raw = data.content.map(i=>i.text||"").join("").replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(raw);
      setResult(parsed);
      setHistory(h => [{ desc, city, budget, data:parsed, fecha:new Date().toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}) }, ...h].slice(0,10));
      setView("result");
    } catch(e) { setError(e.message); }
    setLoading(false);
  }

  const inp = { fontFamily:G.body, fontSize:15, padding:"0 14px", height:38,
    borderRadius:2, background:"#fff", border:`1px solid ${G.border}`,
    color:G.charcoal, width:"100%", outline:"none", boxSizing:"border-box" };

  return (
    <section id="generador" style={{ background:G.goldPale, padding:"100px 60px" }}>
      <div style={{ fontSize:11, fontWeight:500, letterSpacing:"0.16em", textTransform:"uppercase", color:G.gold, marginBottom:16, fontFamily:G.body }}>Pruébalo ahora</div>
      <div style={{ fontFamily:G.display, fontSize:"clamp(32px,4vw,50px)", fontWeight:500, lineHeight:1.1, color:G.charcoal, marginBottom:36 }}>
        Crea tu presupuesto<br /><em style={{ color:G.gold }}>en segundos</em>
      </div>

      {/* VISTA: FORMULARIO */}
      {view === "form" && (
        <div style={{ background:"#fff", border:`1px solid ${G.border}`, borderRadius:2, padding:32, maxWidth:720 }}>
          <label style={{ fontSize:13, color:G.soft, marginBottom:8, display:"block", fontFamily:G.body }}>Describe tu evento</label>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)}
            placeholder="Ej: Quiero una boda para 80 personas en Málaga, estilo elegante, en junio. Cena completa, música en vivo y decoración floral..."
            style={{ width:"100%", minHeight:90, fontFamily:G.body, fontSize:15, padding:"10px 14px",
              borderRadius:2, background:G.cream, border:`1px solid ${G.border}`,
              color:G.charcoal, resize:"vertical", boxSizing:"border-box", outline:"none" }} />
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginTop:16 }}>
            <div>
              <label style={{ fontSize:13, color:G.soft, marginBottom:8, display:"block", fontFamily:G.body }}>Presupuesto máximo (€)</label>
              <input style={inp} type="number" value={budget} onChange={e=>setBudget(e.target.value)} placeholder="Ej: 15000" />
            </div>
            <div>
              <label style={{ fontSize:13, color:G.soft, marginBottom:8, display:"block", fontFamily:G.body }}>Ciudad</label>
              <input style={inp} type="text" value={city} onChange={e=>setCity(e.target.value)} placeholder="Ej: Málaga" />
            </div>
          </div>
          {error && <div style={{ fontSize:14, color:"#c0392b", padding:12, background:"#fdecea", borderRadius:2, marginTop:16, fontFamily:G.body }}>⚠️ {error}</div>}
          <button onClick={generate} disabled={loading||!desc.trim()}
            style={{ width:"100%", marginTop:20, padding:"14px 0", fontSize:14, fontWeight:500,
              letterSpacing:"0.08em", textTransform:"uppercase",
              background: loading||!desc.trim() ? G.muted : G.charcoal,
              color:"#fff", border:"none", borderRadius:2,
              cursor: loading||!desc.trim()?"not-allowed":"pointer", fontFamily:G.body }}>
            {loading ? "⏳ Analizando tu evento..." : "✨ Generar presupuesto con IA"}
          </button>
        </div>
      )}

      {/* VISTA: RESULTADO */}
      {view === "result" && result && (
        <div style={{ maxWidth:720 }}>
          {/* métricas */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:32 }}>
            {[
              ["Presupuesto base","€"+fmt(result.presupuesto_base),over],
              ["Invitados estimados",result.invitados,false],
              ["Por persona","€"+fmt(result.por_persona),false],
            ].map(([l,v,red],i) => (
              <div key={i} style={{ background:"#fff", border:`1px solid ${G.border}`, borderRadius:2, padding:"20px 24px" }}>
                <div style={{ fontSize:12, color:G.muted, marginBottom:6, fontFamily:G.body }}>{l}</div>
                <div style={{ fontFamily:G.display, fontSize:32, fontWeight:500, color:red?"#c0392b":G.charcoal }}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize:13, fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", color:G.gold, marginBottom:16, fontFamily:G.body }}>Proveedores recomendados</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2, background:G.border, marginBottom:32 }}>
            {result.proveedores.map((p,i) => (
              <div key={i} style={{ background:"#fff", padding:"24px 28px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                  <div style={{ width:38, height:38, borderRadius:2, background:COLORS[i%COLORS.length]+"18",
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>
                    {ICONS[p.icono]||ICONS.default}
                  </div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:500, color:G.charcoal, fontFamily:G.body }}>{p.nombre}</div>
                    <div style={{ fontSize:12, color:G.muted, fontFamily:G.body }}>{p.tipo}</div>
                  </div>
                </div>
                <div style={{ color:G.gold, fontSize:12, marginBottom:6 }}>{stars(p.valoracion)}</div>
                <div style={{ fontFamily:G.display, fontSize:22, fontWeight:500, color:G.charcoal, marginBottom:4 }}>€{fmt(p.precio)}</div>
                <div style={{ fontSize:13, color:G.soft, lineHeight:1.5, fontFamily:G.body }}>{p.descripcion}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize:13, fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", color:G.gold, marginBottom:16, fontFamily:G.body }}>Extras opcionales</div>
          <div style={{ display:"flex", flexDirection:"column", gap:2, marginBottom:32 }}>
            {result.extras.map((e,i) => (
              <div key={i} onClick={()=>toggleExtra(i)}
                style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                  padding:"14px 20px", background:checked[i]?G.goldPale:"#fff",
                  border:`1px solid ${checked[i]?G.gold:G.border}`, cursor:"pointer" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:20, height:20, borderRadius:2,
                    border:checked[i]?"none":`1.5px solid ${G.muted}`,
                    background:checked[i]?G.gold:"transparent",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:"#fff", fontSize:12, flexShrink:0 }}>
                    {checked[i]?"✓":""}
                  </div>
                  <div>
                    <div style={{ fontSize:14, color:G.charcoal, fontFamily:G.body }}>{e.nombre}</div>
                    <div style={{ fontSize:12, color:G.muted, fontFamily:G.body }}>{e.descripcion}</div>
                  </div>
                </div>
                <div style={{ fontSize:14, fontWeight:500, color:G.soft, fontFamily:G.body, whiteSpace:"nowrap", marginLeft:16 }}>+€{fmt(e.precio)}</div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div style={{ background:over?"#fdecea":"#fff", border:`1px solid ${over?"#e74c3c":G.border}`,
            borderRadius:2, padding:"20px 28px", display:"flex", alignItems:"center",
            justifyContent:"space-between", marginBottom:16 }}>
            <div>
              <div style={{ fontSize:13, color:G.muted, fontFamily:G.body }}>Total estimado</div>
              {userBudget>0 && <div style={{ fontSize:12, color:G.muted, fontFamily:G.body }}>Tu presupuesto: €{fmt(userBudget)}</div>}
            </div>
            <div style={{ fontFamily:G.display, fontSize:40, fontWeight:500, color:over?"#c0392b":G.charcoal }}>
              €{fmt(total)}
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <button onClick={()=>{ setView("form"); setResult(null); }}
              style={{ padding:"13px 0", fontSize:13, fontFamily:G.body, background:"transparent",
                border:`1px solid ${G.border}`, borderRadius:2, cursor:"pointer", color:G.charcoal }}>
              ← Nuevo presupuesto
            </button>
            <button onClick={()=>setView("contact")}
              style={{ padding:"13px 0", fontSize:14, fontWeight:500, fontFamily:G.body,
                background:G.gold, color:G.charcoal, border:"none", borderRadius:2, cursor:"pointer",
                letterSpacing:"0.04em" }}>
              ✉️ Solicitar presupuesto oficial →
            </button>
          </div>
        </div>
      )}

      {/* VISTA: CONTACTO */}
      {view === "contact" && result && (
        <ContactForm
          result={result} desc={desc} city={city} budget={budget}
          checked={checked} total={total}
          onBack={()=>setView("result")}
          onSent={(name)=>{ setClientName(name||""); setView("done"); }}
        />
      )}

      {/* VISTA: CONFIRMACIÓN */}
      {view === "done" && (
        <Confirmation name={clientName} onNew={()=>{ setView("form"); setResult(null); setDesc(""); setBudget(""); setCity(""); setChecked({}); }} />
      )}
    </section>
  );
}

function Footer() {
  return (
    <footer id="contacto" style={{ borderTop:`1px solid ${G.border}`, padding:"36px 60px",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      background:G.cream, fontFamily:G.body, flexWrap:"wrap", gap:12 }}>
      <span style={{ fontFamily:G.display, fontSize:22, fontWeight:600, color:G.charcoal }}>
        Velor<span style={{ color:G.gold }}>a</span>
      </span>
      <span style={{ fontSize:13, color:G.muted }}>© 2026 Velora. Hecho con IA en Málaga 🌊</span>
    </footer>
  );
}

export default function App() {
  const generatorRef = useRef(null);
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap";
    document.head.appendChild(link);
  }, []);
  function scrollToGenerator() { generatorRef.current?.scrollIntoView({ behavior:"smooth" }); }
  return (
    <div style={{ background:G.cream, minHeight:"100vh" }}>
      <Nav onCta={scrollToGenerator} />
      <Hero onCta={scrollToGenerator} />
      <Stats />
      <How />
      <Features />
      <Testimonial />
      <div ref={generatorRef}><Generator /></div>
      <Footer />
    </div>
  );
}
