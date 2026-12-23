export const SITE_DOMAIN = "MiRedEnCasa.com";
export const SITE_NAME = "MiRedEnCasa";
export const SITE_URL = "https://miredencasa.com";
export const SITE_TAGLINE = "Guía Experta de WiFi, Routers, Sistemas Mesh y Red Doméstica";
export const LAUNCH_DATE_ISO = "2026-12-22";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  city: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  tagline: string;
  description: string;
  accent: string;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "routers-wifi",
    name: "Routers WiFi 6, WiFi 7 y 4G/5G",
    shortName: "Routers WiFi",
    icon: "📡",
    tagline: "Routers neutros, gaming, fibra 1–10 Gbps y SIM 4G/5G",
    description:
      "Comparativas técnicas, análisis por modelo y guías de configuración para elegir el router neutro o WiFi 7 ideal, poner el equipo de tu operadora en modo bridge y exprimir tu fibra al máximo.",
    accent: "#0ea5e9",
  },
  {
    id: "sistemas-mesh",
    name: "Sistemas WiFi Mesh para Toda la Casa",
    shortName: "Sistemas Mesh",
    icon: "🕸️",
    tagline: "Cobertura total sin cortes en casas grandes y varias plantas",
    description:
      "Rankings y análisis de sistemas en malla TP-Link Deco, Amazon eero, ASUS ZenWiFi, Netgear Orbi, Mercusys Halo y Xiaomi, además de guías de colocación de nodos y backhaul cableado.",
    accent: "#06b6d4",
  },
  {
    id: "repetidores-plc",
    name: "Repetidores WiFi y PLC Powerline",
    shortName: "Repetidores y PLC",
    icon: "🔌",
    tagline: "Amplificadores de señal y red por enchufes eléctricos",
    description:
      "Soluciones puntuales para llevar internet a dormitorios alejados o atravesar muros gruesos con repetidores WiFi 6/EasyMesh y kits PLC HomePlug AV2 / G.hn sin obras.",
    accent: "#10b981",
  },
  {
    id: "puntos-acceso-poe",
    name: "Puntos de Acceso, Exterior y PoE",
    shortName: "Puntos de Acceso",
    icon: "🏢",
    tagline: "Ubiquiti UniFi, TP-Link Omada, techo PoE y WiFi de jardín",
    description:
      "Arquitecturas prosumer de red doméstica estable: puntos de acceso PoE de techo y pared, cobertura de intemperie para terrazas y enlaces punto a punto entre edificios.",
    accent: "#3b82f6",
  },
  {
    id: "switches-red-local",
    name: "Switches Ethernet y Red 2.5G/10G",
    shortName: "Switches Ethernet",
    icon: "🔀",
    tagline: "Expansión cableada Gigabit, PoE+, VLAN IPTV y Multi-Gigabit",
    description:
      "Todo sobre switches metálicos Gigabit, modelos gestionables con IGMP Snooping para IPTV, switches PoE silenciosos y redes locales de 2.5 Gbps y 10 Gbps para NAS y teletrabajo.",
    accent: "#6366f1",
  },
  {
    id: "adaptadores-tarjetas-red",
    name: "Adaptadores WiFi USB y Tarjetas PCIe",
    shortName: "Adaptadores Red",
    icon: "💻",
    tagline: "Tarjetas PCIe WiFi 6E/7, antenas USB y USB-C a Ethernet 2.5G",
    description:
      "Actualiza tu ordenador de sobremesa, portátil o MacBook con tarjetas PCIe Intel WiFi 6E/7, adaptadores USB de alta ganancia compatibles con Windows/Linux y adaptadores USB-C Gigabit/2.5G.",
    accent: "#8b5cf6",
  },
  {
    id: "cables-herramientas-red",
    name: "Cables Ethernet y Herramientas RJ45",
    shortName: "Cables y RJ45",
    icon: "🧵",
    tagline: "Cat 6, Cat 6A, Cat 7/8 de cobre puro, crimpadoras y testers",
    description:
      "Guías prácticas de cableado estructurado doméstico: cómo distinguir cobre puro de aluminio CCA, norma T568B, cables planos y de exterior, rosetas Keystone, crimpado y comprobadores RJ45.",
    accent: "#f59e0b",
  },
  {
    id: "gaming-streaming-sai",
    name: "Red Gaming, Streaming, MoCA y SAI Router",
    shortName: "Gaming y SAI",
    icon: "🎮",
    tagline: "Ping estable, anti-bufferbloat, MoCA 2.5 coaxial y Mini-UPS",
    description:
      "Optimización de baja latencia para consolas y videollamadas, eliminación de bufferbloat con QoS/SQM, internet por cable coaxial MoCA 2.5 y Mini UPS 12V para seguir con WiFi en apagones.",
    accent: "#ec4899",
  },
];

export function getClusterById(id: string): ClusterDef {
  return CLUSTERS.find((c) => c.id === id) || CLUSTERS[0];
}
