/* ============================================================
   CTS ENVIRONMENTAL — SERVICE DATA (single source of truth)
   Content sourced verbatim/condensed from:
   - "CTS Services 19.06.2026 v1.3" (overviews + sub-service detail)
   - "Services.docx" (sub-service one-liners + tab structure)
   9 real service groups + Cooling Tower Systems, mapped into the
   Water / Air / Soil tab model used across the site.
   No fabricated capabilities. No human imagery (infographics only).
   ============================================================ */

export type ServiceCategory = "water" | "soil" | "air";

export type InfographicKey =
  | "monitoring-cycle"
  | "bore-cross-section"
  | "flow-measurement"
  | "depth-profile"
  | "emission-dispersion"
  | "hierarchy-of-controls"
  | "drone-coverage"
  | "cooling-loop"
  | "source-pathway-receptor"
  | "waste-pathways";

export interface SubService {
  name: string;
  desc: string;
}

export interface Service {
  id: string;
  category: ServiceCategory;
  title: string;
  tagline: string;
  /** Short one-liner used on cards. */
  shortDesc: string;
  /** Full overview paragraph for the detail page. */
  description: string;
  /** Sub-services with their one-line descriptions. */
  subServices: SubService[];
  /** Flat list of sub-service names (legacy "capabilities" consumers). */
  capabilities: string[];
  videoBg: string;
  infographic: InfographicKey;
}

export const servicesData: Service[] = [
  /* ─────────────── WATER ─────────────── */
  {
    id: "water-wastewater",
    category: "water",
    title: "Water & Wastewater",
    tagline: "Monitoring, Compliance & Reporting",
    shortDesc:
      "Sampling, monitoring and reporting across surface water, wastewater, lagoons, storages and discharge environments.",
    description:
      "Whether it's a wastewater lagoon, a stormwater drain or a licensed discharge point, we'll collect reliable field data, explain what it means in your regulatory context and report it clearly. We can run a one-off assessment, a routine compliance program or a targeted investigation, whichever suits your site.",
    subServices: [
      { name: "Water Quality Assessment", desc: "Assessment of surface water, wastewater and process water quality to determine condition, performance and environmental risk." },
      { name: "Wastewater Monitoring", desc: "Monitoring of ponds, lagoons, treatment systems and discharge points to assess performance, compliance and operational trends." },
      { name: "Surface Water Monitoring", desc: "Monitoring of rivers, drains, storages, wetlands and receiving waters to assess water quality and environmental condition." },
      { name: "Compliance Monitoring", desc: "Routine monitoring programs aligned with licence, permit and approval requirements to support ongoing regulatory compliance." },
      { name: "Environmental Reporting", desc: "Clear interpretation, presentation and reporting of water and wastewater data to support compliance and decision-making." },
    ],
    capabilities: [
      "Water Quality Assessment",
      "Wastewater Monitoring",
      "Surface Water Monitoring",
      "Compliance Monitoring",
      "Environmental Reporting",
    ],
    videoBg: "/videos/Rippling_Water_Surface_Loop.mp4",
    infographic: "monitoring-cycle",
  },
  {
    id: "groundwater",
    category: "water",
    title: "Groundwater & Hydrogeology",
    tagline: "Bore Networks, Monitoring & Interpretation",
    shortDesc:
      "Groundwater investigation, bore installation and monitoring to understand levels, quality and contaminant movement.",
    description:
      "We design, install and monitor bore networks, track groundwater levels and quality, and explain what the results mean, particularly for landfills, industrial facilities, contaminated land and infrastructure projects. Recent work includes closed landfill monitoring and management for local government.",
    subServices: [
      { name: "Groundwater Assessment", desc: "Assessment of groundwater quality, levels, site conditions and potential environmental or operational impacts." },
      { name: "Groundwater Bore Installation", desc: "Design and installation of monitoring bore networks to support groundwater investigation, sampling and long-term monitoring." },
      { name: "Groundwater Monitoring", desc: "Ongoing monitoring of groundwater levels, field parameters and laboratory chemistry to identify trends and potential impacts." },
      { name: "Hydrogeological Investigations", desc: "Investigation of groundwater behaviour, aquifer conditions and site-specific influences affecting water movement and quality." },
      { name: "Data Interpretation and Reporting", desc: "Technical interpretation of groundwater results, trends and site conditions to support assessment and compliance reporting." },
    ],
    capabilities: [
      "Groundwater Assessment",
      "Groundwater Bore Installation",
      "Groundwater Monitoring",
      "Hydrogeological Investigations",
      "Data Interpretation and Reporting",
    ],
    videoBg: "/videos/Australian_Creek_Flowing_Calmly.mp4",
    infographic: "bore-cross-section",
  },
  {
    id: "hydrometry",
    category: "water",
    title: "Hydrometry & Water Measurement",
    tagline: "Flow, Level & Hydrological Data",
    shortDesc:
      "Field-based flow, level and hydrological measurement for operational, environmental and compliance purposes.",
    description:
      "We measure flow and water levels in channels, drains, storages and waterways, so you can check system performance, support water balances and keep on top of compliance reporting.",
    subServices: [
      { name: "Flow Monitoring", desc: "Measurement of flow rates in channels, drains and waterways to support hydrological assessment and water management." },
      { name: "Level Monitoring", desc: "Monitoring of water levels and gauge installations in storages, lagoons, drains and natural water systems." },
      { name: "Surface Water Gauging", desc: "Field gauging of streams, drains and open channels to determine discharge and flow characteristics." },
      { name: "Hydrological Field Measurements", desc: "Collection of field hydrology data for analysis, modelling, monitoring and technical reporting." },
      { name: "Monitoring Program Support", desc: "Delivery of routine and project-specific field monitoring services tailored to operational and environmental needs." },
    ],
    capabilities: [
      "Flow Monitoring",
      "Level Monitoring",
      "Surface Water Gauging",
      "Hydrological Field Measurements",
      "Monitoring Program Support",
    ],
    videoBg: "/videos/Australian_Creek_Flowing_Calmly.mp4",
    infographic: "flow-measurement",
  },
  {
    id: "bathymetric",
    category: "water",
    title: "Bathymetry & Hydrographic Survey",
    tagline: "Underwater Mapping & Volumes",
    shortDesc:
      "Bathymetric and hydrographic surveys mapping underwater terrain, sediment and storage capacity.",
    description:
      "We map the bed of dams, lagoons, lakes, waterways and storages to measure depth, sediment and volume. It's useful for dredging or desludging plans, storage capacity checks and asset management. Surveys are led by a licensed coxswain.",
    subServices: [
      { name: "Bathymetric Surveys", desc: "Mapping of underwater terrain and depth profiles to define bed levels, storage geometry and submerged conditions." },
      { name: "Hydrographic Surveys", desc: "Survey of aquatic environments and submerged conditions to support asset management, dredging and environmental assessment." },
      { name: "Depth Profiling", desc: "Detailed measurement of bed levels, sediment surfaces and storage geometry across water bodies." },
      { name: "Volumetric Surveys", desc: "Volume calculations for dredging, desludging, sediment accumulation and storage capacity assessment." },
      { name: "Side Scan Sonar Surveys", desc: "Mapping of submerged features, anomalies, debris and infrastructure using sonar-based imaging." },
      { name: "Data Processing and Reporting", desc: "Processing, modelling and reporting of hydrographic datasets for technical assessment, planning and compliance." },
    ],
    capabilities: [
      "Bathymetric Surveys",
      "Hydrographic Surveys",
      "Depth Profiling",
      "Volumetric Surveys",
      "Side Scan Sonar Surveys",
      "Data Processing and Reporting",
    ],
    videoBg: "/videos/Rippling_Water_Surface_Loop.mp4",
    infographic: "depth-profile",
  },

  /* ─────────────── AIR ─────────────── */
  {
    id: "air-quality",
    category: "air",
    title: "Air Quality, Odour, Dust & Noise",
    tagline: "Emissions, Nuisance & Amenity",
    shortDesc:
      "Targeted monitoring and assessment of air emissions, odour, dust, silica and noise impacts.",
    description:
      "CTS provides practical air and amenity services to help clients identify, assess and manage emissions, nuisance impacts and workplace exposure risks across industrial, commercial and infrastructure settings. Our services support compliance, operational performance and environmental due diligence through targeted monitoring, technical assessment and clear reporting.",
    subServices: [
      { name: "Air Quality Assessment", desc: "Assessment of emission sources, dispersion potential and site-related air quality risks affecting workers, neighbours and the surrounding environment." },
      { name: "Odour Assessment", desc: "Investigation of odour sources, emission pathways, off-site migration potential and likely nuisance impacts on surrounding receptors." },
      { name: "Dust Monitoring", desc: "Monitoring of dust deposition, airborne particulates and site-generated dust impacts during operations, construction or material handling." },
      { name: "Silica Monitoring", desc: "Assessment of respirable crystalline silica risks associated with soil disturbance, material handling, quarrying and industrial activities." },
      { name: "Noise Assessment", desc: "Monitoring of workplace and environmental noise conditions to assess operational impacts and compliance requirements." },
      { name: "Indoor Air Quality Monitoring", desc: "Evaluation of indoor air conditions, ventilation performance and potential exposure to airborne contaminants within occupied spaces." },
    ],
    capabilities: [
      "Air Quality Assessment",
      "Odour Assessment",
      "Dust Monitoring",
      "Silica Monitoring",
      "Noise Assessment",
      "Indoor Air Quality Monitoring",
    ],
    videoBg: "/videos/Cinematic_Australian_Sky_Timelapse.mp4",
    infographic: "emission-dispersion",
  },
  {
    id: "occupational-hygiene",
    category: "air",
    title: "Occupational Hygiene & Risk Management",
    tagline: "Worker Exposure & Workplace Risk",
    shortDesc:
      "Exposure monitoring, hazard identification and risk assessment to manage workplace health and safety.",
    description:
      "We measure what workers are exposed to, including airborne contaminants, noise and hazardous substances, and help you put sensible controls in place, with clear results and practical advice.",
    subServices: [
      { name: "Occupational Hygiene Assessment", desc: "Assessment of workplace exposure to physical, chemical and airborne hazards across operational environments." },
      { name: "Exposure Monitoring", desc: "Monitoring of airborne contaminants and worker exposure levels to assess health risks and control effectiveness." },
      { name: "Hazard Identification", desc: "Identification of operational, chemical, physical and environmental hazards that may affect workers or site activities." },
      { name: "Risk Assessment", desc: "Evaluation of workplace risks, consequence pathways and required control measures to support safer operations." },
      { name: "Dangerous Goods Assessment", desc: "Review of hazardous substances storage, handling and associated compliance or safety risks." },
      { name: "OH&S Compliance Support", desc: "Practical support for workplace safety obligations, risk controls, documentation and compliance systems." },
    ],
    capabilities: [
      "Occupational Hygiene Assessment",
      "Exposure Monitoring",
      "Hazard Identification",
      "Risk Assessment",
      "Dangerous Goods Assessment",
      "OH&S Compliance Support",
    ],
    videoBg: "/videos/STYLE_Cinematic_environmental.mp4",
    infographic: "hierarchy-of-controls",
  },
  {
    id: "drone-mapping",
    category: "air",
    title: "Drone Surveying & Spatial Mapping",
    tagline: "UAV Mapping, Models & Change Detection",
    shortDesc:
      "UAV survey and mapping for high-resolution imagery, terrain models, volumes and change detection.",
    description:
      "Our licensed drone pilot captures high-resolution imagery and models of your site, so you can measure stockpiles and lagoons, track earthworks and see how a site changes over time, with less time on the ground.",
    subServices: [
      { name: "Drone Surveying", desc: "UAV-based surveying for rapid site coverage, efficient data capture and high-resolution spatial outputs." },
      { name: "Aerial Imagery", desc: "High-resolution aerial photography for mapping, inspection, condition assessment and project reporting." },
      { name: "Orthomosaic Mapping", desc: "Production of stitched, survey-grade site imagery for accurate mapping and spatial interpretation." },
      { name: "Terrain Modelling", desc: "Generation of digital terrain and surface models to support design, analysis and earthworks assessment." },
      { name: "Volumetric Surveys", desc: "Aerial volume calculations for stockpiles, lagoons, excavation areas and earthworks progress tracking." },
      { name: "Site Inspection and Change Detection", desc: "Repeat surveys to assess site progress, detect changes and monitor operational conditions over time." },
    ],
    capabilities: [
      "Drone Surveying",
      "Aerial Imagery",
      "Orthomosaic Mapping",
      "Terrain Modelling",
      "Volumetric Surveys",
      "Site Inspection and Change Detection",
    ],
    videoBg: "/videos/Cinematic_Australian_Sky_Timelapse.mp4",
    infographic: "drone-coverage",
  },
  {
    id: "cooling",
    category: "air",
    title: "Cooling Tower Systems",
    tagline: "Legionella Risk & Compliance",
    shortDesc:
      "Risk Management Plan review, servicing and independent auditing for cooling tower compliance.",
    description:
      "CTS provides cooling tower system services to support Legionella risk management, regulatory compliance, routine servicing, independent auditing and long-term system performance — for commercial buildings, industrial facilities, hospitals, aged care, manufacturing, shopping centres and accommodation premises. In Victoria, cooling tower systems must be registered with the Department of Health, supported by a Risk Management Plan and audited annually by an approved independent auditor. CTS helps clients understand and manage these risks through practical system review, scientifically informed assessment and clear documentation.",
    subServices: [
      { name: "Risk Management Plan Review", desc: "Review of the cooling tower Risk Management Plan to confirm it is current, site-specific and aligned with operational realities." },
      { name: "Cooling Tower System Servicing", desc: "Routine inspections, water quality checks and maintenance coordination to support safe, reliable, compliant operation." },
      { name: "Cooling Tower System Auditing", desc: "Independent annual auditing in accordance with Victorian Department of Health requirements for Risk Management Plans." },
      { name: "Data Interpretation and Reporting", desc: "Interpretation and reporting of water quality trends, microbial results and service records to support risk management." },
    ],
    capabilities: [
      "Risk Management Plan Review",
      "Cooling Tower System Servicing",
      "Cooling Tower System Auditing",
      "Data Interpretation and Reporting",
    ],
    videoBg: "/videos/STYLE_Cinematic_environmental.mp4",
    infographic: "cooling-loop",
  },

  /* ─────────────── SOIL ─────────────── */
  {
    id: "contaminated-land",
    category: "soil",
    title: "Soil & Contaminated Land",
    tagline: "Site Investigation & Validation",
    shortDesc:
      "Soil and contaminated land investigation, sampling, validation and risk assessment.",
    description:
      "Buying, selling, developing or remediating a site? We find out what's there, where it came from and where it could go, then give you practical advice on what to do next, from preliminary and detailed site investigations through to validation after clean-up.",
    subServices: [
      { name: "Soil Investigations", desc: "Assessment of soil quality, profile conditions and site characteristics to support environmental and development decisions." },
      { name: "Contaminated Land Investigations", desc: "Investigation of actual or potential contamination to identify sources, extent, pathways and potential site impacts." },
      { name: "Soil Sampling and Testing", desc: "Collection and laboratory analysis of soil samples for chemical, physical and contaminant assessment." },
      { name: "Preliminary Site Investigations", desc: "Early-stage assessment of site history, potential contamination sources and key environmental risks." },
      { name: "Detailed Site Investigations", desc: "Detailed delineation and evaluation of contamination extent, distribution and site-specific risk." },
      { name: "Validation Sampling", desc: "Confirmation sampling following remediation, excavation or earthworks to verify environmental outcomes and compliance." },
      { name: "Risk Assessment", desc: "Assessment of potential risks to human health, groundwater, surface water and the broader environment." },
    ],
    capabilities: [
      "Soil Investigations",
      "Contaminated Land Investigations",
      "Soil Sampling and Testing",
      "Preliminary Site Investigations",
      "Detailed Site Investigations",
      "Validation Sampling",
      "Risk Assessment",
    ],
    videoBg: "/videos/Victorian_Farmland_Drone_Footage.mp4",
    infographic: "source-pathway-receptor",
  },
  {
    id: "waste-landfill",
    category: "soil",
    title: "Waste, Landfill & Resource Recovery",
    tagline: "Classification, Compliance & Reuse",
    shortDesc:
      "Waste classification, landfill compliance, gas monitoring and beneficial reuse assessment.",
    description:
      "CTS supports waste, landfill and resource recovery projects through scientifically informed waste classification, material characterisation, environmental monitoring, compliance support and reuse assessment — for landfills, transfer stations, construction projects, industrial sites, resource recovery facilities and stockpile management. We help clients understand material properties, environmental risks, regulatory obligations and practical management options, supporting lawful, cost-effective and environmentally responsible decisions about disposal, reuse, treatment and recovery.",
    subServices: [
      { name: "Waste Classification", desc: "Classification of waste materials for disposal, reuse or recovery in accordance with regulatory and project requirements." },
      { name: "Waste Characterisation", desc: "Testing and assessment of material composition, properties and contamination status to inform management options." },
      { name: "Landfill Compliance Support", desc: "Monitoring, assessment and technical support for landfill operations, environmental performance and regulatory compliance." },
      { name: "Landfill Gas Monitoring", desc: "Monitoring of landfill gas generation, migration and associated environmental or safety risks." },
      { name: "Resource Recovery Assessment", desc: "Assessment of reuse, recycling and recovery opportunities for waste materials and by-products." },
      { name: "Management Planning", desc: "Preparation of management plans, compliance documentation and technical reporting to support lawful site operations." },
    ],
    capabilities: [
      "Waste Classification",
      "Waste Characterisation",
      "Landfill Compliance Support",
      "Landfill Gas Monitoring",
      "Resource Recovery Assessment",
      "Management Planning",
    ],
    videoBg: "/videos/Victorian_Farmland_Drone_Footage.mp4",
    infographic: "waste-pathways",
  },
];

export const getServiceData = (id: string): Service | undefined => {
  return servicesData.find((s) => s.id === id);
};

export const getServicesByCategory = (category: ServiceCategory): Service[] =>
  servicesData.filter((s) => s.category === category);
