import heroImg from '../assets/images/hero_textiles_editorial_1798387582336.jpg';
import kitchenImg from '../assets/images/collection_kitchen_linen_1798387582788.jpg';
import homeImg from '../assets/images/collection_home_linen_1798387583928.jpg';
import cushionsImg from '../assets/images/collection_cushion_covers_1798387585503.jpg';
import cottonBagsImg from '../assets/images/collection_cotton_bags_1798387584033.jpg';
import toteBagsImg from '../assets/images/collection_cotton_tote_bags_1798387584991.jpg';
/**
 * MDA EXPORTERS LLP — Centralized Editable Archive Configuration
 * ----------------------------------------------------------------
 * Replace contact details, placeholders, and image paths below.
 *
 * STRICT HONESTY NOTE:
 * No company history, founding years, certifications, client names,
 * prices, minimum order quantities, or delivery times are invented.
 */

export type PageRoute = 'home' | 'collections' | 'product' | 'about' | 'contact';

export type FamilyFilter = 'all' | 'linen' | 'cushions' | 'bags';

export interface TextilePiece {
  id: string;
  code: string;
  collectionId: string;
  collectionName: string;
  family: Exclude<FamilyFilter, 'all'>;
  name: string;
  arcTitle: string;
  shortTag: string;
  image: string;
  imageAlt: string;
  frontPosition: string;
  frontScale: number;
  backPosition: string;
  backScale: number;
  backCaption: string;
  backSubcaption: string;
  summary: string;
  notes: string[];
  buyers: string;
  sourcingScope: string;
  materials: string;
  dimensions: string;
  coloursFinish: string;
  packaging: string;
  minimumOrderQuantity: string;
  deliveryTime: string;
  certifications: string;
}

export interface CollectionChapter {
  id: string;
  number: string;
  name: string;
  family: Exclude<FamilyFilter, 'all'>;
  subtitle: string;
  leftPieceId: string;
  rightPieceId: string;
  subTags: string[];
}

export const SITE_CONFIG = {
  companyName: 'MDA EXPORTERS LLP',
  shortMark: 'MDA EXPORTERS',
  tagline: 'Home Textile Archive & Export · India',
  businessModelStatement:
    'MDA EXPORTERS LLP is an India-based sourcing and export company. We source home textiles from independent manufacturers and suppliers across India and coordinate exports to international buyers. We do not own or operate factories.',

  /* Easy-to-replace contact details: blank rows stay hidden */
  contact: {
    email: '',
    phone: '',
    whatsapp: '',
    addressLine1: '',
    addressLine2: '',
    llpNumber: '',
    officeHours: '',
    portOfExport: '',
  },

  /* Easy-to-replace About placeholders */
  aboutPlaceholders: {
    foundingNote: '',
    regionsNote: '',
    certificationsNote:
      '',
    exportTermsNote:
      '',
  },

  /* Easy-to-replace image paths */
  images: {
    hero: heroImg,
    kitchen: kitchenImg,
    home: homeImg,
    cushions: cushionsImg,
    cottonBags: cottonBagsImg,
    toteBags: toteBagsImg,
  },
};

export const TEXTILE_PIECES: TextilePiece[] = [
  {
    id: 'kitchen-towels',
    code: 'KL-01',
    collectionId: 'kitchen-linen',
    collectionName: 'Kitchen Linen',
    family: 'linen',
    name: 'Waffle & Flat-Weave Kitchen Towels',
    arcTitle: 'KITCHEN TOWELS & TEA TOWELS',
    shortTag: 'KITCHEN LINEN',
    image: SITE_CONFIG.images.kitchen,
    imageAlt: 'Folded woven cotton waffle-weave kitchen towels with subtle striped hems on warm limestone',
    frontPosition: '50% 50%',
    frontScale: 1.08,
    backPosition: '60% 38%',
    backScale: 1.95,
    backCaption: 'Waffle & Stripe Weave',
    backSubcaption: 'Tactile cotton detail · KL-01',
    summary:
      'Woven flat-weave and waffle-weave towels sourced for everyday kitchen use, private retail programmes, and wholesale assortment packs.',
    notes: ['Waffle Weave', 'Flat Weave', 'Hemmed'],
    buyers: 'Importers, kitchenware retailers, wholesalers, and hospitality distributors.',
    sourcingScope: 'Plain, striped, yarn-dyed, and natural unbleached options subject to supplier availability.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'table-napkins',
    code: 'KL-02',
    collectionId: 'kitchen-linen',
    collectionName: 'Kitchen Linen',
    family: 'linen',
    name: 'Dining & Table Napkins',
    arcTitle: 'DINING & TABLE NAPKINS',
    shortTag: 'KITCHEN LINEN',
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Neatly folded unbleached cotton and linen dining napkins in soft morning sunlight',
    frontPosition: '36% 62%',
    frontScale: 1.25,
    backPosition: '76% 60%',
    backScale: 1.9,
    backCaption: 'Selvedge & Striped Bolt',
    backSubcaption: 'Woven edge finish · KL-02',
    summary:
      'Cloth napkins with clean hemmed or selvedge edges, sourced through partner weaving workshops to coordinate with dining and seasonal ranges.',
    notes: ['Cloth Napkins', 'Natural Finish', 'Dining'],
    buyers: 'Homeware retailers, dining wholesalers, importers, and distributors.',
    sourcingScope: 'Coordinated across partner textile units according to buyer specifications.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'table-runners',
    code: 'HL-01',
    collectionId: 'home-linen',
    collectionName: 'Home Linen',
    family: 'linen',
    name: 'Draped Table Runners',
    arcTitle: 'DRAPED TABLE RUNNERS',
    shortTag: 'HOME LINEN',
    image: SITE_CONFIG.images.home,
    imageAlt: 'Draped natural cotton table runner with delicate dusty rose woven border on timber bench',
    frontPosition: '68% 62%',
    frontScale: 1.15,
    backPosition: '70% 80%',
    backScale: 1.9,
    backCaption: 'Woven Border & Fringe',
    backSubcaption: 'Soft drape detail · HL-01',
    summary:
      'Softly draped woven table runners and tablecloths sourced from independent Indian suppliers for calm, everyday dining collections.',
    notes: ['Table Runners', 'Woven Trim', 'Tablecloths'],
    buyers: 'Homeware stores, catalog retailers, wholesalers, and regional distributors.',
    sourcingScope: 'Natural, bordered, and dyed variations reviewed with partner manufacturers.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'placemats-household',
    code: 'HL-02',
    collectionId: 'home-linen',
    collectionName: 'Home Linen',
    family: 'linen',
    name: 'Woven Placemats & Throws',
    arcTitle: 'PLACEMATS & HOME LINEN',
    shortTag: 'HOME LINEN',
    image: SITE_CONFIG.images.home,
    imageAlt: 'Stacked lightweight household linen fabrics and textured woven placemat on stone bench',
    frontPosition: '28% 50%',
    frontScale: 1.25,
    backPosition: '46% 62%',
    backScale: 2.0,
    backCaption: 'Structured Surface',
    backSubcaption: 'Tactile weave · HL-02',
    summary:
      'Textured woven placemats and lightweight household linen fabrics sourced to pair seamlessly across seasonal home interiors.',
    notes: ['Placemats', 'Household Linen', 'Textured'],
    buyers: 'Interior wholesalers, homeware retailers, importers, and distributors.',
    sourcingScope: 'Matched to partner suppliers based on weave style and buyer volume.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'textured-cushions',
    code: 'CC-01',
    collectionId: 'cushion-covers',
    collectionName: 'Cushion Covers',
    family: 'cushions',
    name: 'Slub-Weave Cushion Covers',
    arcTitle: 'SLUB-WEAVE CUSHION COVERS',
    shortTag: 'CUSHION COVERS',
    image: SITE_CONFIG.images.cushions,
    imageAlt: 'Textured natural ivory and soft blush cotton cushion covers resting on travertine bench',
    frontPosition: '26% 56%',
    frontScale: 1.38,
    backPosition: '50% 54%',
    backScale: 1.75,
    backCaption: 'Soft Slub Texture',
    backSubcaption: 'Cover without filler · CC-01',
    summary:
      'Understated cotton and linen cushion covers offering organic woven grain for retail, hospitality, and interior wholesale programmes.',
    notes: ['Slub Weave', 'Cover Only', 'Neutral'],
    buyers: 'Interior wholesalers, furniture retailers, and home decor distributors.',
    sourcingScope: 'Covers are sourced without fillers unless specifically requested during enquiry.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'piped-cushions',
    code: 'CC-02',
    collectionId: 'cushion-covers',
    collectionName: 'Cushion Covers',
    family: 'cushions',
    name: 'Piped Linen Cushion Covers',
    arcTitle: 'PIPED CUSHION COVERS',
    shortTag: 'CUSHION COVERS',
    image: SITE_CONFIG.images.cushions,
    imageAlt: 'Cream cotton cushion cover with fine ochre piped seam edge against plaster wall',
    frontPosition: '78% 56%',
    frontScale: 1.4,
    backPosition: '66% 42%',
    backScale: 2.1,
    backCaption: 'Contrast Piped Edge',
    backSubcaption: 'Tailored seam · CC-02',
    summary:
      'Tailored decorative cushion covers featuring contrast piped borders with concealed zip or envelope closures, sourced to your colour brief.',
    notes: ['Piped Trim', 'Concealed Zip', 'Tailored'],
    buyers: 'Interior wholesalers, furniture retailers, and boutique homeware stores.',
    sourcingScope: 'Trim colour, closure style, and sizing reviewed with supplier upon enquiry.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'drawstring-bags',
    code: 'CB-01',
    collectionId: 'cotton-bags',
    collectionName: 'Cotton Bags',
    family: 'bags',
    name: 'Drawstring Cotton Bags',
    arcTitle: 'DRAWSTRING COTTON BAGS',
    shortTag: 'COTTON BAGS',
    image: SITE_CONFIG.images.cottonBags,
    imageAlt: 'Unbleached natural cotton drawstring bags with braided cords on travertine surface',
    frontPosition: '36% 52%',
    frontScale: 1.22,
    backPosition: '46% 36%',
    backScale: 1.9,
    backCaption: 'Braided Cotton Cord',
    backSubcaption: 'Clean stitched hem · CB-01',
    summary:
      'Reusable unbleached cotton drawstring bags with braided or flat cord closures, suited for retail packaging, gifting, and wholesale distribution.',
    notes: ['Drawstring', 'Unbleached', 'Reusable'],
    buyers: 'Packaging suppliers, wholesalers, brand distributors, and importers.',
    sourcingScope: 'Plain unbleached or custom-sized bags sourced via partner stitching units.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'storage-pouches',
    code: 'CB-02',
    collectionId: 'cotton-bags',
    collectionName: 'Cotton Bags',
    family: 'bags',
    name: 'Woven Storage Pouches',
    arcTitle: 'WOVEN STORAGE POUCHES',
    shortTag: 'COTTON BAGS',
    image: SITE_CONFIG.images.cottonBags,
    imageAlt: 'Small woven cotton zippered storage pouches beside drawstring sacks on pale stone',
    frontPosition: '76% 68%',
    frontScale: 1.65,
    backPosition: '72% 72%',
    backScale: 2.3,
    backCaption: 'Woven Zip Pouch',
    backSubcaption: 'Compact texture · CB-02',
    summary:
      'Compact woven cotton pouches sourced for everyday accessories, travel organisation, gifting bundles, and specialty retail shelves.',
    notes: ['Zippered', 'Compact', 'Utility'],
    buyers: 'Importers, wholesalers, lifestyle retailers, and packaging distributors.',
    sourcingScope: 'Available in plain natural weaves or custom specs upon enquiry.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'canvas-tote',
    code: 'CT-01',
    collectionId: 'cotton-tote-bags',
    collectionName: 'Cotton Tote Bags',
    family: 'bags',
    name: 'Everyday Canvas Tote Bag',
    arcTitle: 'EVERYDAY CANVAS TOTE BAG',
    shortTag: 'TOTE BAGS',
    image: SITE_CONFIG.images.toteBags,
    imageAlt: 'Hanging natural canvas cotton tote bag with reinforced shoulder handles on oak peg',
    frontPosition: '28% 52%',
    frontScale: 1.25,
    backPosition: '28% 48%',
    backScale: 1.95,
    backCaption: 'Reinforced Webbing',
    backSubcaption: 'Everyday shoulder tote · CT-01',
    summary:
      'Classic flat-profile cotton canvas tote with shoulder-length webbing or self-fabric straps and clean reinforced seam stitching.',
    notes: ['Canvas Tote', 'Long Handle', 'Everyday'],
    buyers: 'Grocery chains, bookshops, retail groups, wholesalers, and distributors.',
    sourcingScope: 'Plain unbleached canvas or tailored handle lengths discussed on enquiry.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
  {
    id: 'gusseted-tote',
    code: 'CT-02',
    collectionId: 'cotton-tote-bags',
    collectionName: 'Cotton Tote Bags',
    family: 'bags',
    name: 'Gusseted Heavy Cotton Tote',
    arcTitle: 'GUSSETED COTTON TOTE',
    shortTag: 'TOTE BAGS',
    image: SITE_CONFIG.images.toteBags,
    imageAlt: 'Folded heavy canvas tote bag displaying wide box-gusset base and bartack reinforcement stitching',
    frontPosition: '74% 64%',
    frontScale: 1.38,
    backPosition: '62% 52%',
    backScale: 2.0,
    backCaption: 'Box Gusset & Bartack',
    backSubcaption: 'Added base depth · CT-02',
    summary:
      'Roomy box-gusset cotton tote bag built with expanded base depth and reinforced stress points for heavier retail carrying needs.',
    notes: ['Box Gusset', 'Heavy Canvas', 'Reinforced'],
    buyers: 'Retail chains, wholesalers, distributors, and promotional trade buyers.',
    sourcingScope: 'Custom gusset depths, stitching details, and branding reviewed on enquiry.',
    materials: 'Confirmed on enquiry',
    dimensions: 'Confirmed on enquiry',
    coloursFinish: 'Confirmed on enquiry',
    packaging: 'Confirmed on enquiry',
    minimumOrderQuantity: 'Confirmed on enquiry',
    deliveryTime: 'Confirmed on enquiry',
    certifications: 'Confirmed on enquiry',
  },
];

export const COLLECTION_CHAPTERS: CollectionChapter[] = [
  {
    id: 'kitchen-linen',
    number: '01',
    name: 'KITCHEN LINEN',
    family: 'linen',
    subtitle: 'Tea towels, waffle towels & table napkins',
    leftPieceId: 'kitchen-towels',
    rightPieceId: 'table-napkins',
    subTags: ['TOWELS', 'NAPKINS'],
  },
  {
    id: 'home-linen',
    number: '02',
    name: 'HOME LINEN',
    family: 'linen',
    subtitle: 'Draped table runners & woven placemats',
    leftPieceId: 'table-runners',
    rightPieceId: 'placemats-household',
    subTags: ['RUNNERS', 'PLACEMATS'],
  },
  {
    id: 'cushion-covers',
    number: '03',
    name: 'CUSHION COVERS',
    family: 'cushions',
    subtitle: 'Slub-weave & contrast-piped covers',
    leftPieceId: 'textured-cushions',
    rightPieceId: 'piped-cushions',
    subTags: ['SLUB WEAVE', 'PIPED'],
  },
  {
    id: 'cotton-bags',
    number: '04',
    name: 'COTTON BAGS',
    family: 'bags',
    subtitle: 'Drawstring sacks & woven storage pouches',
    leftPieceId: 'drawstring-bags',
    rightPieceId: 'storage-pouches',
    subTags: ['DRAWSTRING', 'POUCHES'],
  },
  {
    id: 'cotton-tote-bags',
    number: '05',
    name: 'TOTE BAGS',
    family: 'bags',
    subtitle: 'Everyday canvas & heavy box-gusset totes',
    leftPieceId: 'canvas-tote',
    rightPieceId: 'gusseted-tote',
    subTags: ['CANVAS', 'GUSSETED'],
  },
];

export function getPieceById(id: string): TextilePiece {
  return TEXTILE_PIECES.find((p) => p.id === id) || TEXTILE_PIECES[0];
}
