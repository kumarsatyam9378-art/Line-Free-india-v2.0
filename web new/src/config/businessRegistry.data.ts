/* eslint-disable */
// AUTO-GENERATED - Strictly Limited to Beauty & Wellness OS
import type { BusinessCategory } from '../store/AppContext';

export interface BusinessRegistryGroup {
  id: string;
  label: string;
  labelHi: string;
  icon: string;
}

export const BUSINESS_REGISTRY_GROUPS: BusinessRegistryGroup[] = [
  {
    id: "beauty",
    label: "Beauty & Wellness",
    labelHi: "ब्यूटी और वेलनेस",
    icon: "✨"
  }
];

export interface BusinessNicheRow {
  id: string;
  groupId: string;
  label: string;
  labelHi: string;
  icon: string;
  template: BusinessCategory;
}

export const ALL_BUSINESS_NICHE_ROWS: BusinessNicheRow[] = [
  {
    "groupId": "beauty",
    "id": "mens_salon",
    "label": "Men's Salon / Barber Shop",
    "labelHi": "पुरुष सैलून / नाई की दुकान",
    "icon": "💈",
    "template": "men_salon"
  },
  {
    "groupId": "beauty",
    "id": "ladies_parlour",
    "label": "Ladies Beauty Parlour",
    "labelHi": "लेडीज़ ब्यूटी पार्लर",
    "icon": "👠",
    "template": "beauty_parlour"
  },
  {
    "groupId": "beauty",
    "id": "unisex_salon",
    "label": "Unisex Salon",
    "labelHi": "यूनिसेक्स सैलून",
    "icon": "✂️",
    "template": "unisex_salon"
  },
  {
    "groupId": "beauty",
    "id": "spa_center",
    "label": "Spa & Wellness Center",
    "labelHi": "स्पा और वेलनेस सेंटर",
    "icon": "🧖",
    "template": "spa"
  },
  {
    "groupId": "beauty",
    "id": "nail_studio",
    "label": "Nail Studio",
    "labelHi": "नेल स्टूडियो",
    "icon": "💅",
    "template": "beauty_parlour"
  },
  {
    "groupId": "beauty",
    "id": "mehndi_artist",
    "label": "Mehndi Artist",
    "labelHi": "मेहंदी कलाकार",
    "icon": "🌸",
    "template": "beauty_parlour"
  },
  {
    "groupId": "beauty",
    "id": "tattoo_studio",
    "label": "Tattoo Studio",
    "labelHi": "टैटू स्टूडियो",
    "icon": "🖋️",
    "template": "beauty_parlour"
  },
  {
    "groupId": "beauty",
    "id": "massage_therapy",
    "label": "Massage Therapy Center",
    "labelHi": "मसाज थेरेपी सेंटर",
    "icon": "💆",
    "template": "spa"
  },
  {
    "groupId": "beauty",
    "id": "acupuncture_clinic",
    "label": "Acupuncture Clinic",
    "labelHi": "एक्यूपंक्चर क्लिनिक",
    "icon": "📍",
    "template": "clinic"
  },
  {
    "groupId": "beauty",
    "id": "makeup_artist",
    "label": "Makeup Artist",
    "labelHi": "मेकअप आर्टिस्ट",
    "icon": "🖌️",
    "template": "beauty_parlour"
  },
  {
    "groupId": "beauty",
    "id": "bridal_studio",
    "label": "Bridal Studio",
    "labelHi": "ब्राइडल स्टूडियो",
    "icon": "💍",
    "template": "beauty_parlour"
  },
  {
    "groupId": "beauty",
    "id": "threading_waxing",
    "label": "Threading / Waxing Center",
    "labelHi": "थ्रेडिंग / वैक्सिंग सेंटर",
    "icon": "🪡",
    "template": "beauty_parlour"
  },
  {
    "groupId": "beauty",
    "id": "skin_care_clinic",
    "label": "Skin Care Clinic",
    "labelHi": "स्किन केयर क्लिनिक",
    "icon": "✨",
    "template": "clinic"
  },
  {
    "groupId": "beauty",
    "id": "hair_transplant",
    "label": "Hair Transplant Clinic",
    "labelHi": "हेयर ट्रांसप्लांट क्लिनिक",
    "icon": "👨‍⚕️",
    "template": "clinic"
  },
  {
    "groupId": "beauty",
    "id": "laser_studio",
    "label": "Laser Studio",
    "labelHi": "लेजर स्टूडियो",
    "icon": "⚡",
    "template": "clinic"
  },
  {
    "groupId": "beauty",
    "id": "ayurveda_beauty",
    "label": "Ayurveda Beauty Center",
    "labelHi": "आयुर्वेद ब्यूटी सेंटर",
    "icon": "🌿",
    "template": "spa"
  },
  {
    "groupId": "beauty",
    "id": "slimming_weight_loss",
    "label": "Slimming / Weight Loss Studio",
    "labelHi": "वजन कम करने का स्टूडियो",
    "icon": "⚖️",
    "template": "gym"
  },
  {
    "groupId": "beauty",
    "id": "home_salon",
    "label": "Home Salon Service",
    "labelHi": "होम सैलून सर्विस",
    "icon": "🏠",
    "template": "beauty_parlour"
  }
];
