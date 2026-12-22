export const AMAZON_TAG_ES = "charlielingan-21";
export const AMAZON_TAG_US = "charlielingan-20";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonLinkSpec {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
}

export interface AmazonProductRecommendation extends AmazonLinkSpec {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "router"
    | "mesh"
    | "repeater"
    | "plc"
    | "ap"
    | "switch"
    | "adapter"
    | "cable"
    | "ups";
  cluster: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(spec: AmazonLinkSpec, region: AmazonStoreRegion): string {
  if (region === "ES") {
    if (spec.asinES) {
      return `https://www.amazon.es/dp/${spec.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(spec.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (spec.asinUS) {
    return `https://www.amazon.com/dp/${spec.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(spec.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = window.localStorage.getItem("mrec_amazon_region");
    if (saved === "ES" || saved === "US") return saved;
  } catch {
    // ignore storage restrictions
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export function saveUserAmazonRegion(region: AmazonStoreRegion) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("mrec_amazon_region", region);
  } catch {
    // ignore
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation[]> = {
  "routers-wifi": [
    {
      id: "tplink-archer-ax55",
      badge: "🏆 Top Calidad-Precio WiFi 6",
      title: "TP-Link Archer AX55 (AX3000) — Router WiFi 6 Doble Banda",
      subtitle:
        "El superventas equilibrado para fibra de 300 Mbps a 1 Gbps en pisos y casas de hasta 110 m².",
      features: [
        "Velocidad AX3000 (2402 Mbps en 5 GHz + 574 Mbps en 2.4 GHz) con canal 160 MHz",
        "4 antenas de alta ganancia con Beamforming, OFDMA y compatibilidad EasyMesh",
        "4 puertos LAN Gigabit + puerto USB 3.0 y servidor VPN OpenVPN/WireGuard",
      ],
      categoryType: "router",
      cluster: "routers-wifi",
      queryES: "TP-Link Archer AX55 router WiFi 6 AX3000",
      queryUS: "TP-Link Archer AX55 AX3000 WiFi 6 router",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "tplink-archer-be550",
      badge: "⚡ Mejor WiFi 7 Calidad-Precio",
      title: "TP-Link Archer BE550 (BE9300) — Router Tri-Banda WiFi 7",
      subtitle:
        "Banda de 6 GHz con canales de 320 MHz, operación Multi-Link (MLO) y puertos de 2.5 Gbps.",
      features: [
        "Tri-Banda BE9300 con 6 GHz (5760 Mbps) + 5 GHz (2880 Mbps) + 2.4 GHz",
        "5 puertos Ethernet 2.5 Gbps (1 WAN + 4 LAN) para fibra multi-gigabit y NAS",
        "6 antenas internas optimizadas con seguridad HomeShield y servidor VPN",
      ],
      categoryType: "router",
      cluster: "routers-wifi",
      queryES: "TP-Link Archer BE550 router WiFi 7 BE9300",
      queryUS: "TP-Link Archer BE550 BE9300 WiFi 7 router",
      ctaLabel: "Ver oferta en Amazon",
    },
    {
      id: "asus-rt-ax86u-pro",
      badge: "🎮 Referencia Gaming y Control Total",
      title: "ASUS RT-AX86U Pro (AX5700) — Router Dual-Band con Puerto 2.5G",
      subtitle:
        "Firmware Asuswrt completo, AiProtection Pro gratis de por vida y puerto Gaming prioritario.",
      features: [
        "Procesador Quad-Core 2.0 GHz y puerto WAN/LAN 2.5G + agregación LAN",
        "Compatible con ASUS AiMesh, VLANs de fibra directa y VPN Fusion (WireGuard)",
        "Seguridad AiProtection Pro con Trend Micro sin suscripciones mensuales",
      ],
      categoryType: "router",
      cluster: "routers-wifi",
      queryES: "ASUS RT-AX86U Pro router WiFi 6",
      queryUS: "ASUS RT-AX86U Pro AX5700 WiFi 6 gaming router",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "sistemas-mesh": [
    {
      id: "tplink-deco-x50",
      badge: "🏆 #1 Ventas Mesh en Amazon",
      title: "TP-Link Deco X50 (Pack 2 o 3) — Sistema WiFi 6 Mesh AX3000",
      subtitle:
        "Cobertura uniforme en viviendas de 2 y 3 plantas con roaming sin cortes y 3 puertos Gigabit por nodo.",
      features: [
        "WiFi 6 AX3000 con canal de 160 MHz y IA-Driven Mesh para cambio fluido de nodo",
        "3 puertos Gigabit Ethernet en cada unidad para backhaul cableado o PC/consolas",
        "Soporta más de 150 dispositivos conectados y configuración en 5 minutos desde app",
      ],
      categoryType: "mesh",
      cluster: "sistemas-mesh",
      queryES: "TP-Link Deco X50 pack 3 WiFi 6 Mesh",
      queryUS: "TP-Link Deco X50 AX3000 WiFi 6 Mesh system",
      ctaLabel: "Ver packs en Amazon",
    },
    {
      id: "amazon-eero-6-plus",
      badge: "✨ Más Sencillo y Domótica Zigbee",
      title: "Amazon eero 6+ (Pack 3) — Sistema Mesh Gigabit con Hub Zigbee",
      subtitle:
        "Diseño ultracompacto, actualizaciones automáticas silenciosas e integración nativa con Alexa y Thread.",
      features: [
        "Cubre hasta 420 m² con soporte de ancho de canal de 160 MHz y fibra de 1 Gbps",
        "Incluye controlador Zigbee, Thread y Matter integrado para bombillas y sensores",
        "Tecnología TrueMesh que enruta el tráfico evitando caídas y zonas muertas",
      ],
      categoryType: "mesh",
      cluster: "sistemas-mesh",
      queryES: "Amazon eero 6+ sistema wifi mesh",
      queryUS: "Amazon eero 6+ mesh wifi system",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "tplink-deco-be65",
      badge: "🚀 Mesh WiFi 7 Multi-Gigabit",
      title: "TP-Link Deco BE65 / BE63 — Sistema Mesh Tri-Banda WiFi 7",
      subtitle:
        "Backhaul combinado WiFi 7 MLO + 4 puertos de 2.5 Gbps para casas grandes con fibra ultrarrápida.",
      features: [
        "Tri-Banda WiFi 7 con banda de 6 GHz dedicada y latencia ultrabaja MLO",
        "4 puertos de 2.5 Gbps por nodo con backhaul híbrido inalámbrico + cableado",
        "Ideal para viviendas > 200 m² con teletrabajo 4K, NAS y +60 dispositivos",
      ],
      categoryType: "mesh",
      cluster: "sistemas-mesh",
      queryES: "TP-Link Deco BE65 WiFi 7 Mesh",
      queryUS: "TP-Link Deco BE63 BE65 WiFi 7 Mesh",
      ctaLabel: "Ver oferta en Amazon",
    },
  ],
  "repetidores-plc": [
    {
      id: "tplink-re700x",
      badge: "📶 Mejor Repetidor WiFi 6",
      title: "TP-Link RE700X (AX3000) — Repetidor WiFi 6 con Puerto Gigabit",
      subtitle:
        "Extensor de alto rendimiento con canal de 160 MHz, modo Punto de Acceso y soporte EasyMesh/OneMesh.",
      features: [
        "Hasta 2402 Mbps en 5 GHz + 574 Mbps en 2.4 GHz para no ahogar líneas de fibra",
        "Puerto Ethernet Gigabit para conectar PC, consola o usarlo como AP cableado",
        "Indicador LED de señal inteligente para ubicarlo en el punto exacto de recepción",
      ],
      categoryType: "repeater",
      cluster: "repetidores-plc",
      queryES: "TP-Link RE700X repetidor WiFi 6 AX3000",
      queryUS: "TP-Link RE700X AX3000 WiFi 6 range extender",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "tplink-tl-wpa8631p",
      badge: "🔌 Top PLC Powerline con WiFi",
      title: "TP-Link TL-WPA8631P Kit — PLC AV1300 WiFi Doble Banda + Enchufe",
      subtitle:
        "Atraviesa muros de hormigón y plantas mediante el cableado eléctrico sin perder la toma de pared.",
      features: [
        "HomePlug AV2 MIMO 2x2 hasta 1300 Mbps teóricos + 3 puertos Gigabit Ethernet",
        "WiFi AC1200 integrado con clonado de red OneMesh y enchufe pass-through filtrado",
        "Instalación Plug & Play sin taladros ni canaletas en viviendas con buena red eléctrica",
      ],
      categoryType: "plc",
      cluster: "repetidores-plc",
      queryES: "TP-Link TL-WPA8631P Kit PLC AV1300",
      queryUS: "TP-Link TL-WPA8631P AV1300 Powerline WiFi kit",
      ctaLabel: "Comprobar precio en Amazon",
    },
  ],
  "puntos-acceso-poe": [
    {
      id: "ubiquiti-unifi-u6-pro",
      badge: "🏢 Referencia Prosumer de Techo",
      title: "Ubiquiti UniFi U6 Pro — Punto de Acceso WiFi 6 PoE Empresarial",
      subtitle:
        "Estabilidad industrial 24/7 para casas cableadas con decenas de clientes simultáneos y gestión UniFi.",
      features: [
        "WiFi 6 AX5300 (4x4 MU-MIMO en 5 GHz) diseñado para soportar +300 clientes",
        "Alimentación directa por un único cable Ethernet PoE+ (802.3at)",
        "Roaming ultrarrápido y múltiples SSIDs con segmentación VLAN para IoT/invitados",
      ],
      categoryType: "ap",
      cluster: "puntos-acceso-poe",
      queryES: "Ubiquiti UniFi U6 Pro punto de acceso",
      queryUS: "Ubiquiti UniFi U6 Pro Access Point",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "tplink-omada-eap225-outdoor",
      badge: "🌳 Mejor WiFi Exterior Jardín/Terraza",
      title: "TP-Link Omada EAP225-Outdoor — Punto de Acceso IP65 de Largo Alcance",
      subtitle:
        "Carcasa estanca resistente a lluvia, sol y polvo con antenas desmontables e inyector PoE incluido.",
      features: [
        "Protección climática IP65 para fachadas, jardines, piscinas y patios hasta 200 m",
        "Doble banda AC1200 con soporte Omada Mesh y gestión desde app móvil gratuita",
        "Incluye inyector PoE pasivo y kit de montaje en mástil o pared",
      ],
      categoryType: "ap",
      cluster: "puntos-acceso-poe",
      queryES: "TP-Link EAP225-Outdoor punto acceso exterior",
      queryUS: "TP-Link EAP225-Outdoor AC1200 Weatherproof Access Point",
      ctaLabel: "Ver oferta en Amazon",
    },
  ],
  "switches-red-local": [
    {
      id: "tplink-tl-sg108",
      badge: "🔩 #1 Switch Metálico Gigabit",
      title: "TP-Link TL-SG108 — Switch Ethernet 8 Puertos Gigabit Sin Ventilador",
      subtitle:
        "Chasis metálico indestructible, 0 dB de ruido y Plug & Play instantáneo para escritorio o cuadro PAU.",
      features: [
        "8 puertos RJ45 10/100/1000 Mbps con negociación automática y Auto-MDI/MDIX",
        "Soporte IGMP Snooping (v4 en adelante) y QoS 802.1p para tráfico fluido",
        "Carcasa de acero con montaje en pared y bajo consumo Green Ethernet",
      ],
      categoryType: "switch",
      cluster: "switches-red-local",
      queryES: "TP-Link TL-SG108 switch 8 puertos gigabit",
      queryUS: "TP-Link TL-SG108 8 port gigabit ethernet switch",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "tplink-tl-sg105-m2",
      badge: "⚡ Salto a Red Local 2.5 Gbps",
      title: "TP-Link TL-SG105-M2 — Switch Multi-Gigabit 5 Puertos 2.5G",
      subtitle:
        "Multiplica por 2.5× la velocidad entre tu router WiFi 7, PC y NAS usando tus cables Cat 5e/Cat 6.",
      features: [
        "5 puertos 2.5 Gbps con capacidad de conmutación de 25 Gbps sin bloqueos",
        "Diseño metálico silencioso sin ventilador (fanless) y Plug & Play",
        "Compatible hacia atrás con equipos 1 Gbps y 100 Mbps sin configurar nada",
      ],
      categoryType: "switch",
      cluster: "switches-red-local",
      queryES: "TP-Link TL-SG105-M2 switch 2.5G",
      queryUS: "TP-Link TL-SG105-M2 5 port 2.5G multi-gigabit switch",
      ctaLabel: "Ver oferta en Amazon",
    },
  ],
  "adaptadores-tarjetas-red": [
    {
      id: "tplink-archer-txe75e",
      badge: "🖥️ Top Tarjeta PCIe WiFi 6E + BT 5.3",
      title: "TP-Link Archer TXE75E — Tarjeta PCIe WiFi 6E AXE5400 con Base Magnética",
      subtitle:
        "Chipset Intel AX210 tri-banda y base de antenas con cable para sacar la señal fuera del escritorio.",
      features: [
        "Tri-banda WiFi 6E (6 GHz + 5 GHz + 2.4 GHz) hasta 5400 Mbps y baja latencia",
        "Bluetooth 5.3 integrado (requiere cable USB interno 9-pin en placa base)",
        "Base magnética externa orientable + bracket low-profile incluido",
      ],
      categoryType: "adapter",
      cluster: "adaptadores-tarjetas-red",
      queryES: "TP-Link Archer TXE75E tarjeta PCIe WiFi 6E",
      queryUS: "TP-Link Archer TXE75E AXE5400 PCIe WiFi 6E card",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "ugreen-usbc-25g",
      badge: "🔌 Adaptador USB-C Ethernet 2.5G",
      title: "UGREEN Adaptador USB-C a Ethernet 2.5 Gbps de Aluminio",
      subtitle:
        "Conexión cableada estable a 2500 Mbps para MacBook, portátiles ultraligeros, iPad y Steam Deck.",
      features: [
        "Velocidad hasta 2.5 Gbps (2.5× Gigabit) ideal para fibra rápida y transferencias NAS",
        "Cuerpo de aluminio disipador con cable trenzado de alta resistencia",
        "Compatible con Windows 11/10, macOS, Linux e iPadOS sin cortes térmicos",
      ],
      categoryType: "adapter",
      cluster: "adaptadores-tarjetas-red",
      queryES: "UGREEN adaptador USB C Ethernet 2.5 Gbps",
      queryUS: "UGREEN USB C to 2.5G Ethernet adapter",
      ctaLabel: "Ver en Amazon",
    },
  ],
  "cables-herramientas-red": [
    {
      id: "cable-matters-cat6a",
      badge: "🧵 Cobre Puro Certificado 10G",
      title: "Cable Matters Cat 6A S/FTP Apantallado (100% Cobre Puro)",
      subtitle:
        "Conductores de cobre sólido/flexible sin aluminio CCA para 10 Gbps reales y PoE+ sin pérdidas.",
      features: [
        "Certificado hasta 10 Gbps y 550 MHz con blindaje contra interferencias EMI/RFI",
        "Conectores RJ45 chapados en oro con pestaña anti-enganche (Snagless)",
        "Disponible en latiguillos de 1 m a 30 m y bobinas de instalación",
      ],
      categoryType: "cable",
      cluster: "cables-herramientas-red",
      queryES: "Cable Matters cable ethernet Cat 6A cobre",
      queryUS: "Cable Matters Cat6A shielded ethernet cable pure copper",
      ctaLabel: "Ver medidas en Amazon",
    },
    {
      id: "klein-tools-vdv226-110",
      badge: "🛠️ Herramienta Pro RJ45 Pass-Thru",
      title: "Klein Tools VDV226-110 — Crimpadora RJ45 Pasante (Pass-Through)",
      subtitle:
        "Corta, pela y crimpa conectores Cat 5e/6/6A al ras con precisión profesional en un solo apriete.",
      features: [
        "Cuchilla integrada que recorta el sobrante de conectores pasantes sin rebabas",
        "Esquema de colores T568A/T568B grabado en el chasis metálico de acero",
        "Evita fallos de pares sueltos que degradan la red de 1000 Mbps a 100 Mbps",
      ],
      categoryType: "cable",
      cluster: "cables-herramientas-red",
      queryES: "Klein Tools VDV226-110 crimpadora RJ45",
      queryUS: "Klein Tools VDV226-110 Pass-Thru crimper",
      ctaLabel: "Ver precio en Amazon",
    },
  ],
  "gaming-streaming-sai": [
    {
      id: "shanqiu-mini-ups-12v",
      badge: "🔋 WiFi Activo en Apagones (4–8h)",
      title: "Mini UPS DC 12V/9V/5V (Shanqiu / Marsriva) para Router y ONT",
      subtitle:
        "Mantiene encendido tu router y la caja de fibra óptica durante cortes de luz sin reiniciar sesiones.",
      features: [
        "Cambio instantáneo (0 ms) a batería de litio integrada ante cortes eléctricos",
        "Salidas simultáneas DC 12V/9V/5V + puerto PoE y cable divisor Y para router + ONT",
        "Tamaño compacto silencioso para teletrabajo sin cortes de Zoom o Teams",
      ],
      categoryType: "ups",
      cluster: "gaming-streaming-sai",
      queryES: "Mini UPS 12V router ONT fibra",
      queryUS: "Mini UPS battery backup 12V router modem",
      ctaLabel: "Ver precio en Amazon",
    },
    {
      id: "screenbeam-moca-25",
      badge: "📺 2.5 Gbps por Cable Coaxial TV",
      title: "ScreenBeam / goCoax Adaptador MoCA 2.5 (Pack 2 Unidades)",
      subtitle:
        "Convierte las tomas de antena coaxial existentes en una red cableada de 2.5 Gbps con 3 ms de ping.",
      features: [
        "Hasta 2.5 Gbps reales sobre el cableado coaxial interno sin pasar cable Ethernet",
        "Latencia de ~3 ms, muy superior a PLC Powerline y repetidores inalámbricos",
        "Ideal como backhaul estable para sistemas Mesh o consolas en pisos alejados",
      ],
      categoryType: "cable",
      cluster: "gaming-streaming-sai",
      queryES: "goCoax ScreenBeam adaptador MoCA 2.5",
      queryUS: "ScreenBeam MoCA 2.5 network adapter starter kit",
      ctaLabel: "Ver kit en Amazon",
    },
  ],
};
