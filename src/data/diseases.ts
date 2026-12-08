import type { DiseaseEntry } from '../types';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_agritech_field_1796751370299.jpg';
export const ABOUT_LAB_IMAGE_PATH = '/src/assets/images/about_botany_lab_1796751370228.jpg';

export const DISEASE_LIBRARY: DiseaseEntry[] = [
  {
    id: 'tomato-early-blight',
    crop: 'Tomato',
    cropHi: 'टमाटर',
    name: 'Early Blight',
    nameHi: 'अगेती झुलसा (अर्ली ब्लाइट)',
    scientificPathogen: 'Alternaria solani',
    pathogenType: 'Fungal',
    severityRisk: 'High',
    imageUrl: '/src/assets/images/library_tomato_blight_1796751367880.jpg',
    accentHue: 'emerald',
    summary:
      'A widespread foliar fungal disease that starts on older lower leaves and progressively reduces photosynthetic canopy and fruit yield.',
    summaryHi:
      'यह एक आम फफूंदजनित रोग है जो पहले पौधे की निचली पुरानी पत्तियों पर शुरू होता है और धीरे-धीरे उपज को कम कर देता है।',
    symptoms: [
      'Dark brown circular spots with concentric target-like rings on lower leaves',
      'Yellow halo developing around expanding lesions',
      'Premature leaf drop exposing fruits to sunscald',
    ],
    symptomsHi: [
      'निचली पत्तियों पर गहरे भूरे रंग के गोल धब्बे जिनमें छल्ले जैसी आकृति होती है',
      'धब्बों के चारों ओर पीला घेरा बनना',
      'पत्तियों का समय से पहले झड़ना जिससे फल धूप से झुलस सकते हैं',
    ],
    causes: [
      'Warm temperatures (24–29°C) paired with morning dew or overhead irrigation',
      'Overwintering spores in crop debris and soil splash during rain',
    ],
    causesHi: [
      'गर्म मौसम (24–29°C) के साथ सुबह की ओस या ऊपर से सिंचाई',
      'पिछली फसल के अवशेषों में बचे फफूंद बीजाणु और बारिश की छींटें',
    ],
    prevention: [
      'Rotate solanaceous crops (tomato, potato, pepper) every 2–3 seasons',
      'Apply organic mulch to prevent soil splashing onto lower foliage',
      'Water at the soil base early in the morning instead of overhead',
    ],
    preventionHi: [
      'हर 2–3 मौसम में टमाटर, आलू और मिर्च की फसलों का फसल चक्र बदलें',
      'मिट्टी की छींटों से बचाने के लिए पौधों के नीचे जैविक मल्च बिछाएं',
      'ऊपर से पानी देने के बजाय सुबह जड़ों के पास सिंचाई करें',
    ],
    organicCare: [
      'Prune heavily infected lower leaves cleanly and dispose outside the garden',
      'Improve airflow through staking and proper row spacing',
      'Consider preventive neem oil or bio-fungicide sprays approved for local organic gardening',
    ],
    organicCareHi: [
      'अधिक संक्रमित निचली पत्तियों को काटकर खेत से दूर नष्ट करें',
      'पौधों को सहारा देकर और उचित दूरी रखकर हवा का प्रवाह बढ़ाएं',
      'स्थानीय कृषि सलाह के अनुसार नीम तेल या जैव-फफूंदनाशी का छिड़काव करें',
    ],
  },
  {
    id: 'potato-late-blight',
    crop: 'Potato',
    cropHi: 'आलू',
    name: 'Late Blight',
    nameHi: 'पछेती झुलसा (लेट ब्लाइट)',
    scientificPathogen: 'Phytophthora infestans',
    pathogenType: 'Oomycete',
    severityRisk: 'High',
    accentHue: 'amber',
    summary:
      'A fast-spreading water-mold disease capable of destroying potato foliage and tubers rapidly during cool, humid, wet weather.',
    summaryHi:
      'ठंडे, नम और बारिश वाले मौसम में तेजी से फैलने वाला रोग जो आलू की पत्तियों और कंदों को गंभीर नुकसान पहुंचा सकता है।',
    symptoms: [
      'Irregular water-soaked dark green to purplish-black blotches on leaf tips and margins',
      'White fuzzy spore growth on leaf undersides during humid mornings',
      'Firm reddish-brown rot extending beneath the skin of infected tubers',
    ],
    symptomsHi: [
      'पत्तियों के किनारों पर अनियमित, पानी से भीगे गहरे हरे से काले धब्बे',
      'नमी वाली सुबह पत्तियों की निचली सतह पर सफेद फफूंद जैसी परत',
      'संक्रमित आलू के कंदों में छिलके के नीचे भूरा सड़न',
    ],
    causes: [
      'Cool nights (10–18°C), prolonged leaf wetness, and windborne sporangia',
      'Infected seed tubers or volunteer potato plants near fields',
    ],
    causesHi: [
      'ठंडी रातें (10–18°C), लंबे समय तक पत्तियों का गीला रहना और हवा से फैलते बीजाणु',
      'संक्रमित बीज कंद या खेत के पास उगे पुराने आलू के पौधे',
    ],
    prevention: [
      'Plant certified disease-free seed tubers and tolerant varieties',
      'Destroy volunteer potato plants and cull piles before planting',
      'Hill soil well around tubers to shield them from washed-down spores',
    ],
    preventionHi: [
      'प्रमाणित रोग-मुक्त बीज कंद और सहनशील किस्मों की बुवाई करें',
      'बुवाई से पहले खेत के आसपास उगे पुराने पौधों को हटा दें',
      'कंदों को बीजाणुओं से बचाने के लिए अच्छी तरह मिट्टी चढ़ाएं',
    ],
    organicCare: [
      'Scout fields daily during overcast, humid spells and remove first affected stems immediately',
      'Avoid irrigating late in the afternoon when foliage stays wet overnight',
      'Consult local agricultural extension advisories for regional blight alerts',
    ],
    organicCareHi: [
      'बादल और नमी वाले मौसम में प्रतिदिन निगरानी करें और शुरुआती संक्रमित तने हटाएं',
      'शाम के समय सिंचाई से बचें ताकि पत्तियां रात भर गीली न रहें',
      'क्षेत्रीय झुलसा चेतावनी के लिए स्थानीय कृषि विज्ञान केंद्र की सलाह लें',
    ],
  },
  {
    id: 'rice-blast',
    crop: 'Rice',
    cropHi: 'धान (चावल)',
    name: 'Rice Blast',
    nameHi: 'धान का झोंका रोग (राइस ब्लास्ट)',
    scientificPathogen: 'Magnaporthe oryzae',
    pathogenType: 'Fungal',
    severityRisk: 'High',
    imageUrl: '/src/assets/images/library_rice_blast_1796751375697.jpg',
    accentHue: 'teal',
    summary:
      'One of the most economically significant cereal diseases worldwide, affecting rice leaves, nodes, collars, and panicle necks.',
    summaryHi:
      'धान की सबसे गंभीर बीमारियों में से एक जो पत्तियों, गांठों और बाली की गर्दन को प्रभावित करती है।',
    symptoms: [
      'Diamond- or spindle-shaped lesions with pale gray centers and dark brown margins',
      'Lesions merging to dry out entire young leaf blades',
      'Darkened, rotting panicle necks causing empty white grain heads',
    ],
    symptomsHi: [
      'पत्तियों पर आंख या हीरे के आकार के धब्बे जिनका मध्य भाग भूरा-सफेद और किनारा गहरा भूरा होता है',
      'धब्बों का आपस में मिलकर पूरी पत्ती को सुखा देना',
      'बाली की गर्दन काली पड़कर टूट जाना जिससे दाने खाली रह जाते हैं',
    ],
    causes: [
      'Excessive nitrogen fertilization creating lush, vulnerable leaf tissue',
      'Extended dew periods, high relative humidity, and intermittent drought stress',
    ],
    causesHi: [
      'नाइट्रोजन उर्वरक का अत्यधिक उपयोग जिससे पत्तियां कोमल और संवेदनशील हो जाती हैं',
      'लंबे समय तक ओस, अधिक आर्द्रता और बीच-बीच में पानी की कमी',
    ],
    prevention: [
      'Use blast-resistant local rice cultivars recommended by extension services',
      'Apply nitrogen fertilizer in balanced split doses rather than one heavy application',
      'Maintain consistent shallow flooding rather than repeated dry-wet stress cycles',
    ],
    preventionHi: [
      'कृषि विभाग द्वारा अनुशंसित रोग-रोधी धान की किस्मों का चयन करें',
      'नाइट्रोजन उर्वरक को एक साथ देने के बजाय संतुलित किस्तों में डालें',
      'खेत में पानी का स्तर संतुलित रखें और सूखे के तनाव से बचाएं',
    ],
    organicCare: [
      'Remove diseased rice straw and grassy bund weeds that harbor spores',
      'Ensure silicon-rich organic matter or composted husk ash to strengthen leaf epidermis',
      'Use clean, hot-water or bio-treated seeds before nursery sowing',
    ],
    organicCareHi: [
      'संक्रमित पुआल और मेड़ों पर उगे खरपतवार साफ रखें',
      'पत्तियों को मजबूत बनाने के लिए जैविक खाद और धान की भूसी की राख का संतुलित उपयोग करें',
      'नर्सरी बुवाई से पहले स्वच्छ एवं जैव-उपचारित बीज उपयोग करें',
    ],
  },
  {
    id: 'wheat-leaf-rust',
    crop: 'Wheat',
    cropHi: 'गेहूं',
    name: 'Wheat Leaf Rust',
    nameHi: 'गेहूं का भूरा रतुआ (लीफ रस्ट)',
    scientificPathogen: 'Puccinia triticina',
    pathogenType: 'Fungal',
    severityRisk: 'High',
    imageUrl: '/src/assets/images/library_wheat_rust_1796751372240.jpg',
    accentHue: 'amber',
    summary:
      'A wind-dispersed rust fungus that covers upper wheat leaf surfaces with dusty orange-brown pustules, reducing grain filling.',
    summaryHi:
      'हवा से फैलने वाला फफूंद रोग जो गेहूं की पत्तियों पर नारंगी-भूरे पाउडर जैसे फफोले बनाता है और दाने भरने की क्षमता घटाता है।',
    symptoms: [
      'Small round orange-red powdery pustules scattered mostly on upper leaf blades',
      'Rust-colored dust rubbing off onto fingers when leaves are touched',
      'Yellowing and premature senescence of flag leaves during grain filling',
    ],
    symptomsHi: [
      'पत्तियों की ऊपरी सतह पर छोटे गोल नारंगी-लाल पाउडर जैसे उभार',
      'पत्ती को छूने पर उंगलियों पर जंग जैसा पाउडर लगना',
      'दाने भरने के समय ऊपरी पत्तियों का जल्दी पीला पड़कर सूखना',
    ],
    causes: [
      'Mild temperatures (15–22°C) with frequent overnight dew',
      'Windborne rust urediniospores arriving from neighboring wheat regions',
    ],
    causesHi: [
      'हल्का मौसम (15–22°C) और रात में नियमित ओस गिरना',
      'आसपास के क्षेत्रों से हवा के साथ आने वाले रतुआ के बीजाणु',
    ],
    prevention: [
      'Grow diverse rust-resistant wheat varieties suited to your agro-climatic zone',
      'Sow on recommended regional dates to avoid peak late-season rust pressure',
      'Eliminate volunteer wheat plants over summer to break the green bridge',
    ],
    preventionHi: [
      'अपने क्षेत्र के लिए उपयुक्त रतुआ-रोधी गेहूं किस्में बोएं',
      'सही समय पर बुवाई करें ताकि देर के मौसम में रोग का प्रकोप कम रहे',
      'गर्मियों में खेत में बचे स्व-उगे गेहूं के पौधे नष्ट करें',
    ],
    organicCare: [
      'Monitor flag leaves weekly from booting through flowering stages',
      'Avoid excessive late nitrogen top-dressing that delays maturity',
      'Coordinate early alerts with local agronomy services when pustules first appear',
    ],
    organicCareHi: [
      'बाली निकलने से फूल आने तक हर सप्ताह ऊपरी पत्तियों की जांच करें',
      'देर से अतिरिक्त नाइट्रोजन देने से बचें',
      'प्रारंभिक लक्षण दिखने पर स्थानीय कृषि विशेषज्ञ से समय पर परामर्श लें',
    ],
  },
  {
    id: 'maize-northern-blight',
    crop: 'Maize',
    cropHi: 'मक्का',
    name: 'Northern Corn Leaf Blight',
    nameHi: 'मक्का का उत्तरी पत्ती झुलसा रोग',
    scientificPathogen: 'Exserohilum turcicum',
    pathogenType: 'Fungal',
    severityRisk: 'Moderate',
    accentHue: 'lime',
    summary:
      'Characterized by long cigar-shaped gray-green lesions on maize leaves that can reduce ear weight if infection occurs before silking.',
    summaryHi:
      'मक्का की पत्तियों पर लंबे सिगार के आकार के भूरे-हरे धब्बे बनते हैं, जो भुट्टा बनने से पहले आने पर उपज घटा सकते हैं।',
    symptoms: [
      'Long, elliptical, cigar-shaped gray-green to tan lesions (2.5–15 cm long)',
      'Lesions appearing first on lower leaves and moving upward',
      'Dark olive-gray fungal sporulation visible inside mature lesions after rain',
    ],
    symptomsHi: [
      'पत्तियों पर 2.5 से 15 सेमी लंबे सिगार के आकार के भूरे-सलेटी धब्बे',
      'संक्रमण पहले निचली पत्तियों पर शुरू होकर ऊपर की ओर बढ़ना',
      'बारिश के बाद पुराने धब्बों के भीतर गहरे जैतूनी-भूरे फफूंद के कण दिखना',
    ],
    causes: [
      'Moderate temperatures (18–27°C) and heavy dew or frequent showers',
      'Continuous maize cropping with infected stalk and leaf residue left on the surface',
    ],
    causesHi: [
      'मध्यम तापमान (18–27°C) और भारी ओस या बार-बार बारिश',
      'लगातार मक्का उगाना और खेत की सतह पर पुराने संक्रमित अवशेष छोड़ना',
    ],
    prevention: [
      'Select maize hybrids with documented resistance to leaf blight',
      'Rotate fields with legumes or non-host crops for at least 1–2 years',
      'Incorporate or compost heavily infected crop debris after harvest',
    ],
    preventionHi: [
      'पत्ती झुलसा प्रतिरोधी मक्का संकर किस्मों का चुनाव करें',
      'कम से कम 1–2 वर्ष दलहनी या अन्य गैर-मेजबान फसलों के साथ फसल चक्र अपनाएं',
      'कटाई के बाद संक्रमित अवशेषों को मिट्टी में दबाएं या कम्पोस्ट बनाएं',
    ],
    organicCare: [
      'Maintain balanced soil potassium and organic compost for stronger cell walls',
      'Ensure proper plant population density to prevent trapped humidity in the canopy',
      'Scout just before tasseling when leaf area protection matters most',
    ],
    organicCareHi: [
      'पौधों की रोग प्रतिरोधक क्षमता के लिए संतुलित पोटाश और जैविक खाद दें',
      'फसल में उचित दूरी रखें ताकि पत्तियों के बीच नमी न रुके',
      'नर मंजरी निकलने से पहले नियमित निगरानी करें',
    ],
  },
  {
    id: 'mango-anthracnose',
    crop: 'Mango',
    cropHi: 'आम',
    name: 'Mango Anthracnose',
    nameHi: 'आम का एन्थ्रेक्नोज (काला धब्बा रोग)',
    scientificPathogen: 'Colletotrichum gloeosporioides',
    pathogenType: 'Fungal',
    severityRisk: 'High',
    accentHue: 'amber',
    summary:
      'A major orchard disease affecting young mango flushes, flower panicles, and ripening fruits in humid tropical climates.',
    summaryHi:
      'नम उष्णकटिबंधीय मौसम में आम की नई कोपलों, बौर और पकते फलों को प्रभावित करने वाला प्रमुख बागवानी रोग।',
    symptoms: [
      'Dark brown to black sunken angular spots on tender young leaves',
      'Blossom blight causing flowers to turn black and drop before fruit set',
      'Sunken black tear-stain streaks developing on ripening mango skins',
    ],
    symptomsHi: [
      'नई कोमल पत्तियों पर गहरे भूरे से काले धंसे हुए धब्बे',
      'बौर का काला पड़कर झड़ जाना जिससे फल नहीं बन पाते',
      'पकते फलों के छिलके पर काले धंसे हुए धब्बे और धारियां',
    ],
    causes: [
      'Warm rain, fog, and high humidity during flowering and young leaf flush',
      'Dense unpruned tree canopies trapping moisture and dead twigs holding spores',
    ],
    causesHi: [
      'बौर और नई पत्तियों के समय गर्म बारिश, कोहरा और उच्च नमी',
      'घने बिना छंटाई वाले पेड़ों में हवा की कमी और सूखी टहनियों पर मौजूद फफूंद',
    ],
    prevention: [
      'Prune trees after harvest to open the canopy for sunlight and airflow',
      'Collect and remove fallen infected leaves and dead twigs beneath the tree',
      'Avoid overhead sprinkler irrigation during flowering periods',
    ],
    preventionHi: [
      'फल तुड़ाई के बाद पेड़ों की छंटाई करें ताकि धूप और हवा भीतर पहुंचे',
      'पेड़ के नीचे गिरी संक्रमित पत्तियां और सूखी टहनियां नियमित साफ करें',
      'बौर के समय ऊपर से पानी छिड़कने से बचें',
    ],
    organicCare: [
      'Use clean harvest pruning shears and avoid bruising fruit skins during picking',
      'Consider post-harvest warm water dip treatment recommended by horticulture institutes',
      'Apply orchard sanitation consistently before the pre-monsoon flush',
    ],
    organicCareHi: [
      'तुड़ाई के समय फलों को चोट लगने से बचाएं और स्वच्छ औजारों का प्रयोग करें',
      'बागवानी संस्थानों द्वारा सुझाए गए गर्म पानी उपचार की जानकारी लें',
      'मानसून से पहले बाग की सफाई नियमित रूप से करें',
    ],
  },
  {
    id: 'apple-scab',
    crop: 'Apple',
    cropHi: 'सेब',
    name: 'Apple Scab',
    nameHi: 'सेब का स्कैब (दाग रोग)',
    scientificPathogen: 'Venturia inaequalis',
    pathogenType: 'Fungal',
    severityRisk: 'High',
    imageUrl: '/src/assets/images/library_apple_scab_1796751369288.jpg',
    accentHue: 'emerald',
    summary:
      'A classic spring orchard fungal infection creating olive-brown velvety spots on apple leaves and corky blemishes on developing fruit.',
    summaryHi:
      'बसंत ऋतु में सेब के बागों में होने वाला प्रमुख फफूंद रोग जो पत्तियों पर मखमली जैतूनी-भूरे धब्बे और फलों पर खुरदुरे दाग बनाता है।',
    symptoms: [
      'Velvety olive-green to dark brown circular spots on upper and lower leaf surfaces',
      'Leaf curling, distortion, and early summer defoliation in severe cases',
      'Dark corky, cracked scabs on young apple skin',
    ],
    symptomsHi: [
      'पत्तियों की सतह पर मखमली जैतूनी-हरे से गहरे भूरे गोल धब्बे',
      'गंभीर संक्रमण में पत्तियों का मुड़ना और समय से पहले झड़ना',
      'कच्चे सेब की त्वचा पर गहरे खुरदुरे और फटे हुए धब्बे',
    ],
    causes: [
      'Spores released from fallen overwintered apple leaves during cool spring rains',
      'Prolonged leaf wetness at temperatures between 12°C and 24°C',
    ],
    causesHi: [
      'ठंडी बसंत बारिश के दौरान जमीन पर गिरी पुरानी पत्तियों से निकलने वाले बीजाणु',
      '12°C से 24°C तापमान में पत्तियों का लंबे समय तक गीला रहना',
    ],
    prevention: [
      'Rake, shred, or compost fallen orchard leaves in autumn to cut spring inoculum',
      'Choose scab-resistant apple cultivars when establishing new plantings',
      'Prune dormant branches annually to speed leaf drying after rain',
    ],
    preventionHi: [
      'पतझड़ में गिरी पत्तियों को इकट्ठा करके नष्ट करें या अच्छी तरह कम्पोस्ट बनाएं',
      'नए बाग लगाते समय स्कैब-प्रतिरोधी सेब की किस्में चुनें',
      'सर्दियों में छंटाई करें ताकि बारिश के बाद पत्तियां जल्दी सूखें',
    ],
    organicCare: [
      'Maintain clean understory grass strips and avoid overhead irrigation',
      'Use orchard weather leaf-wetness tracking to time approved preventive organic sprays',
      'Support tree vigor with balanced compost rather than excessive nitrogen',
    ],
    organicCareHi: [
      'पेड़ों के नीचे की सफाई रखें और ऊपर से सिंचाई से बचें',
      'मौसम आधारित सलाह के अनुसार जैविक निवारक छिड़काव का समय तय करें',
      'संतुलित जैविक खाद से पेड़ की सेहत मजबूत रखें',
    ],
  },
  {
    id: 'grapes-downy-mildew',
    crop: 'Grapes',
    cropHi: 'अंगूर',
    name: 'Downy Mildew',
    nameHi: 'अंगूर का मृदुरोमिल आसिता (डाउनी मिल्ड्यू)',
    scientificPathogen: 'Plasmopara viticola',
    pathogenType: 'Oomycete',
    severityRisk: 'High',
    accentHue: 'sky',
    summary:
      'A destructive vineyard oomycete disease producing translucent yellow oil-spots on upper leaves and white downy growth underneath.',
    summaryHi:
      'अंगूर के बागों का गंभीर रोग जिसमें पत्तियों के ऊपर पीले तेल जैसे धब्बे और नीचे सफेद रुई जैसी परत दिखाई देती है।',
    symptoms: [
      'Translucent pale yellow "oil-spot" patches visible on upper leaf surfaces',
      'Dense white cottony downy mildew growth directly beneath spots in humid mornings',
      'Shriveling and browning of young grape clusters and shoots',
    ],
    symptomsHi: [
      'पत्तियों की ऊपरी सतह पर हल्के पीले चमकदार "ऑयल स्पॉट" धब्बे',
      'नमी वाली सुबह धब्बों के ठीक नीचे सफेद रुई जैसी फफूंद की परत',
      'नए अंगूर के गुच्छों और कोपलों का सिकुड़कर भूरा होना',
    ],
    causes: [
      'Warm, wet spring and monsoon nights (>13°C) with rain splash onto low shoots',
      'Overgrown trellis canopies that remain shaded and damp',
    ],
    causesHi: [
      'गर्म और नम रातें (>13°C) तथा बारिश की छींटें निचली शाखाओं तक पहुंचना',
      'घनी लताओं के कारण छाया और नमी का बने रहना',
    ],
    prevention: [
      'Train vines on well-ventilated trellises and remove suckers near soil level',
      'Ensure excellent vineyard soil drainage to prevent standing puddles',
      'Thin dense canopy leaves around fruit zones to increase sunlight exposure',
    ],
    preventionHi: [
      'बेलों को हवादार मचान पर चढ़ाएं और जमीन के पास के अनावश्यक अंकुर हटाएं',
      'बाग में जल निकासी की उचित व्यवस्था रखें ताकि पानी न जमा हो',
      'गुच्छों के आसपास की अतिरिक्त पत्तियां छांटें ताकि धूप मिले',
    ],
    organicCare: [
      'Remove and destroy heavily affected shoots early in the season',
      'Irrigate strictly via drip lines in the morning',
      'Follow regional viticulture extension alerts for organic-approved preventive protectants',
    ],
    organicCareHi: [
      'मौसम की शुरुआत में ही संक्रमित टहनियों को हटाकर नष्ट करें',
      'सुबह के समय केवल ड्रिप सिंचाई का उपयोग करें',
      'स्थानीय अंगूर अनुसंधान केंद्र की जैविक सुरक्षा सलाह का पालन करें',
    ],
  },
  {
    id: 'cotton-bacterial-blight',
    crop: 'Cotton',
    cropHi: 'कपास',
    name: 'Bacterial Blight (Angular Leaf Spot)',
    nameHi: 'कपास का जीवाणु झुलसा (कोणीय पत्ती धब्बा)',
    scientificPathogen: 'Xanthomonas citri pv. malvacearum',
    pathogenType: 'Bacterial',
    severityRisk: 'Moderate',
    accentHue: 'teal',
    summary:
      'A seed- and rain-spread bacterial infection causing vein-bounded angular water-soaked leaf lesions, black arm stems, and boll rot.',
    summaryHi:
      'बीज और बारिश से फैलने वाला जीवाणु रोग जो पत्तियों पर शिराओं से घिरे कोणीय धब्बे और टिंडे में सड़न पैदा करता है।',
    symptoms: [
      'Small dark green, water-soaked angular spots sharply bordered by fine leaf veins',
      'Spots darkening to reddish-brown or black and coalescing along main veins',
      'Dark sunken circular lesions on developing cotton bolls',
    ],
    symptomsHi: [
      'पत्तियों की शिराओं से घिरे छोटे गहरे हरे, पानी से भीगे कोणीय धब्बे',
      'धब्बों का गहरे भूरे या काले होकर मुख्य शिराओं के साथ फैलना',
      'कपास के टिंडों पर गहरे धंसे हुए गोल धब्बे',
    ],
    causes: [
      'Contaminated cotton seed or undecomposed infected plant residue',
      'Wind-driven rainstorms and working in fields while foliage is wet',
    ],
    causesHi: [
      'संक्रमित कपास के बीज या खेत में बचे पुराने रोगग्रस्त अवशेष',
      'तेज हवा के साथ बारिश और गीली फसल में कृषि कार्य करना',
    ],
    prevention: [
      'Plant resistant cotton varieties and certified acid-delinted, pathogen-free seed',
      'Rotate cotton with cereal or legume crops to break bacterial persistence',
      'Avoid cultivating or walking through rows when plants are wet with rain or dew',
    ],
    preventionHi: [
      'रोग-रोधी कपास किस्में और प्रमाणित स्वच्छ बीज ही बोएं',
      'जीवाणु चक्र तोड़ने के लिए अनाज या दलहनी फसलों के साथ फसल चक्र अपनाएं',
      'ओस या बारिश से गीली फसल में निराई-गुड़ाई से बचें',
    ],
    organicCare: [
      'Shred and deeply incorporate cotton stalks promptly after final picking',
      'Keep field borders free of volunteer cotton plants',
      'Maintain balanced soil nutrition to prevent soft rank vegetative growth',
    ],
    organicCareHi: [
      'अंतिम चुनाई के तुरंत बाद कपास के डंठलों को नष्ट या मिट्टी में गहराई से दबा दें',
      'खेत के किनारों पर स्व-उगे कपास के पौधे न रहने दें',
      'पौधों में संतुलित पोषण बनाए रखें',
    ],
  },
  {
    id: 'chilli-leaf-curl',
    crop: 'Chilli',
    cropHi: 'मिर्च',
    name: 'Chilli Leaf Curl Complex',
    nameHi: 'मिर्च का पर्ण कुंचन रोग (लीफ कर्ल)',
    scientificPathogen: 'Begomovirus (transmitted by whiteflies & thrips/mites)',
    pathogenType: 'Viral',
    severityRisk: 'High',
    accentHue: 'rose',
    summary:
      'A widespread viral and sucking-pest complex causing upward or downward curling, vein thickening, stunted shoots, and heavy flower drop.',
    summaryHi:
      'सफेद मक्खी, थ्रिप्स और माइट्स से फैलने वाला गंभीर रोग जिसमें मिर्च की पत्तियां मुड़कर छोटी हो जाती हैं और फूल झड़ने लगते हैं।',
    symptoms: [
      'Severe upward or downward curling and puckering of young chilli leaves',
      'Thickened veins, pale yellowing, and stunted bushy plant tops',
      'Small deformed fruits or heavy flower bud drop',
    ],
    symptomsHi: [
      'नई मिर्च की पत्तियों का ऊपर या नीचे की ओर मुड़ना और सिकुड़ना',
      'शिराओं का मोटा होना, पीलापन और पौधे की बढ़वार रुक जाना',
      'फूलों का झड़ना और छोटे टेढ़े-मेढ़े फल बनना',
    ],
    causes: [
      'Whiteflies (Bemisia tabaci) transmitting begomoviruses, often compounded by thrips or yellow mites',
      'Warm dry spells and nearby infected weed hosts around nursery beds',
    ],
    causesHi: [
      'सफेद मक्खी द्वारा वायरस का फैलाव, साथ ही थ्रिप्स और माइट्स का प्रकोप',
      'गर्म शुष्क मौसम और नर्सरी के आसपास संक्रमित खरपतवारों की उपस्थिति',
    ],
    prevention: [
      'Raise chilli seedlings under fine insect-proof nylon net tunnels',
      'Plant two border rows of maize or sorghum around chilli plots as physical barriers',
      'Install yellow and blue sticky traps early to monitor whiteflies and thrips',
    ],
    preventionHi: [
      'मिर्च की नर्सरी को बारीक कीट-रोधी जाली (इंसेक्ट नेट) के नीचे तैयार करें',
      'खेत के चारों ओर मक्का या ज्वार की दो सुरक्षा पंक्तियां लगाएं',
      'सफेद मक्खी और थ्रिप्स की निगरानी के लिए पीले व नीले चिपचिपे ट्रैप लगाएं',
    ],
    organicCare: [
      'Uproot and destroy severely curled infected plants early to stop viral spread',
      'Use cold-pressed neem oil or botanical soap sprays on leaf undersides for vector control',
      'Keep borders weed-free and encourage natural predators like ladybird beetles',
    ],
    organicCareHi: [
      'शुरुआत में ही अधिक संक्रमित मुड़े हुए पौधों को उखाड़कर नष्ट कर दें',
      'कीट नियंत्रण के लिए पत्तियों की निचली सतह पर नीम तेल का छिड़काव करें',
      'खेत की मेड़ें साफ रखें और मित्र कीटों (जैसे लेडीबर्ड बीटल) को बढ़ावा दें',
    ],
  },
];

export const EDUCATIONAL_TIPS = {
  en: [
    {
      title: 'Capture crisp leaf light',
      body: 'Photograph a single symptomatic leaf in soft, indirect daylight against a plain background so subtle spots and halos remain clear.',
    },
    {
      title: 'Inspect the leaf underside',
      body: 'Many fungal mildews, rust pustules, and sap-sucking pests appear on the underside of leaves days before top-side yellowing.',
    },
    {
      title: 'Water roots, not foliage',
      body: 'Morning drip or base watering keeps leaves dry overnight—the single most effective habit for lowering fungal blight risk.',
    },
    {
      title: 'Track recovery over time',
      body: 'Use PlantGuard before-and-after follow-up photos every 5–7 days after pruning or organic care to verify new growth stays clean.',
    },
  ],
  hi: [
    {
      title: 'स्पष्ट प्राकृतिक रोशनी में फोटो लें',
      body: 'लक्षण वाली एक पत्ती की फोटो दिन की नरम रोशनी और साफ पृष्ठभूमि में लें ताकि धब्बे और रंग परिवर्तन स्पष्ट दिखें।',
    },
    {
      title: 'पत्ती की निचली सतह जांचें',
      body: 'कई फफूंद रोग, रतुआ और रस चूसने वाले कीट पहले पत्ती के नीचे दिखाई देते हैं, बाद में ऊपरी सतह पीली होती है।',
    },
    {
      title: 'पत्तियों पर नहीं, जड़ों में सिंचाई करें',
      body: 'सुबह जड़ों के पास या ड्रिप से सिंचाई करने से पत्तियां सूखी रहती हैं और फफूंद जनित झुलसा रोग का खतरा काफी घटता है।',
    },
    {
      title: 'उपचार के बाद सुधार ट्रैक करें',
      body: 'छंटाई या जैविक देखभाल के 5–7 दिन बाद पहले-और-बाद की फॉलो-अप फोटो जोड़ें ताकि नई स्वस्थ बढ़वार की पुष्टि हो सके।',
    },
  ],
};
