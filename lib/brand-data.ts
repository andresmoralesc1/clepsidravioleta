import type { TenantMeta } from "@/components/tenant-layout";
import type { ProductItem } from "@/components/client-interactions";

export const BRAND_META: TenantMeta = {
  "title": "Clepsidra Violeta",
  "description": "Cuarzos auténticos, simbología gótica y taller de rescate (+10 años)",
  "avatarUrl": "/media/vendors/clepsidra/avatar.webp",
  "whatsappPhone": "+573024997148",
  "email": "clepsidravioleta@gatocolectivo.com",
  "ciudad": "San Antonio, Cali",
  "subdomain": "clepsidravioleta",
  "customDomain": "clepsidravioleta.local",
  "briefAnswers": {
    "instagram": "@clepsidravioleta"
  }
};

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    "id": "clepsidravioleta-1",
    "title": "Collar Eslabones Calaveras en Peltre Envejecido",
    "priceCents": 8000000,
    "slug": "collar-eslabones-calaveras-en-peltre-envejecido",
    "description": "Collar Eslabones Calaveras en Peltre Envejecido — $80.000 COP",
    "category": "Orfebrería Mística & Gemas Naturales",
    "photos": [
      {
        "url": "/media/vendors/clepsidra/anillos-goticos.webp"
      }
    ]
  },
  {
    "id": "clepsidravioleta-2",
    "title": "Aretes Colgantes con Cuarzo Natural Personalizado",
    "priceCents": 2500000,
    "slug": "aretes-colgantes-con-cuarzo-natural-personalizado",
    "description": "Aretes Colgantes con Cuarzo Natural Personalizado — $25.000 COP",
    "category": "Orfebrería Mística & Gemas Naturales",
    "photos": [
      {
        "url": "/media/vendors/clepsidra/aretes-cuarzo.webp"
      }
    ]
  },
  {
    "id": "clepsidravioleta-3",
    "title": "Anillos con Simbología Gótica & Cuarzo Natural",
    "priceCents": 2000000,
    "slug": "anillos-con-simbologia-gotica-cuarzo-natural",
    "description": "Anillos con Simbología Gótica & Cuarzo Natural — $20.000 COP",
    "category": "Orfebrería Mística & Gemas Naturales",
    "photos": [
      {
        "url": "/media/vendors/clepsidra/collar-calaveras.webp"
      }
    ]
  },
  {
    "id": "clepsidravioleta-4",
    "title": "Dije Ojo Turco Multifunción en Cristal Murano",
    "priceCents": 1500000,
    "slug": "dije-ojo-turco-multifuncion-en-cristal-murano",
    "description": "Dije Ojo Turco Multifunción en Cristal Murano — $15.000 COP",
    "category": "Orfebrería Mística & Gemas Naturales",
    "photos": [
      {
        "url": "/media/vendors/clepsidra/dijes-ojo-turco.webp"
      }
    ]
  },
  {
    "id": "clepsidravioleta-5",
    "title": "Manilla Roja 7 Nudos con Ojo de Tigre Natural",
    "priceCents": 1000000,
    "slug": "manilla-roja-7-nudos-con-ojo-de-tigre-natural",
    "description": "Manilla Roja 7 Nudos con Ojo de Tigre Natural — $10.000 COP",
    "category": "Orfebrería Mística & Gemas Naturales",
    "photos": [
      {
        "url": "/media/vendors/clepsidra/manillas-proteccion.webp"
      }
    ]
  }
];
