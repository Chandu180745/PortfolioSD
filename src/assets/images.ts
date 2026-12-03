import heroVilla from '@/assets/images/hero-villa.jpg';
import residentialApartments from '@/assets/images/residential-apartments.jpg';
import commercialTower from '@/assets/images/commercial-tower.jpg';
import interiorLiving from '@/assets/images/interior-living.jpg';
import industrialWarehouse from '@/assets/images/industrial-warehouse.jpg';
import landPlots from '@/assets/images/land-plots.jpg';
import hyderabadSkyline from '@/assets/images/hyderabad-skyline.jpg';
import type { ArchitecturalImageKey } from '@/types';

export const ARCHITECTURAL_IMAGES: Record<
  ArchitecturalImageKey,
  { src: string; alt: string; label: string }
> = {
  heroVilla: {
    src: heroVilla,
    alt: 'Contemporary travertine stone and glass villa illuminated at twilight with dark tropical greenery',
    label: 'LUXURY VILLA ARCHITECTURE',
  },
  residentialApartments: {
    src: residentialApartments,
    alt: 'Modern residential apartment facade and gated community entrance in warm ivory stone and dark bronze',
    label: 'RESIDENTIAL & GATED COMMUNITIES',
  },
  commercialTower: {
    src: commercialTower,
    alt: 'Contemporary commercial office tower with emerald-tinted architectural glass and brushed bronze fins at dusk',
    label: 'COMMERCIAL & RETAIL SPACES',
  },
  interiorLiving: {
    src: interiorLiving,
    alt: 'Minimalist luxury residential interior with warm ivory plaster, honed stone, walnut wood, and natural light',
    label: 'RESIDENTIAL INTERIORS & STEWARDSHIP',
  },
  industrialWarehouse: {
    src: industrialWarehouse,
    alt: 'Modern industrial warehouse and logistics facility in precast concrete and charcoal steel at twilight',
    label: 'INDUSTRIAL & LOGISTICS FACILITIES',
  },
  landPlots: {
    src: landPlots,
    alt: 'Plotted estate terrain on the Deccan plateau with natural granite formations at golden hour',
    label: 'LAND & PLOTTED DEVELOPMENTS',
  },
  hyderabadSkyline: {
    src: hyderabadSkyline,
    alt: 'Contemporary Hyderabad commercial and financial district towers illuminated at blue hour dusk',
    label: 'HYDERABAD METROPOLITAN CORRIDOR',
  },
};
