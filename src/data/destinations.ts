import type { Destination } from '@/types';

const WEST = [11, 12, 1, 2, 3, 4];
const CULT = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const HILL = [1, 2, 3, 4];
const EAST = [4, 5, 6, 7, 8, 9];

// Months and durations are INDICATIVE editorial guidance. Have your local team verify before launch.
export const destinations: Destination[] = [
  { id:'colombo', name:'Colombo', region:'West Coast', lat:6.93, lng:79.85, interests:['culinary','culture'], bestMonths:WEST, nights:'1 night', blurb:"Sri Lanka's commercial capital: colonial-era architecture, a growing restaurant scene and a practical gateway." },
  { id:'negombo', name:'Negombo', region:'West Coast', lat:7.21, lng:79.84, interests:['coast'], bestMonths:WEST, nights:'1 night', blurb:'A fishing town close to the international airport, useful for arrival and departure nights.' },
  { id:'sigiriya', name:'Sigiriya', region:'Cultural Triangle', lat:7.96, lng:80.76, interests:['culture','adventure'], bestMonths:CULT, nights:'2 nights', blurb:'The fifth-century rock fortress rising above the central plains, best climbed at first light.' },
  { id:'dambulla', name:'Dambulla', region:'Cultural Triangle', lat:7.86, lng:80.65, interests:['culture'], bestMonths:CULT, nights:'Day visit', blurb:'A cave-temple complex with centuries of painted Buddhist murals.' },
  { id:'anuradhapura', name:'Anuradhapura', region:'North Central', lat:8.31, lng:80.40, interests:['culture'], bestMonths:CULT, nights:'1–2 nights', blurb:"One of the island's ancient capitals, with sacred sites, great dagobas and a living pilgrimage tradition." },
  { id:'polonnaruwa', name:'Polonnaruwa', region:'Cultural Triangle', lat:7.94, lng:81.0, interests:['culture','wildlife'], bestMonths:CULT, nights:'Day visit', blurb:'The medieval capital, with well-preserved ruins and the Gal Vihara rock carvings.' },
  { id:'mihintale', name:'Mihintale', region:'North Central', lat:8.35, lng:80.5, interests:['culture'], bestMonths:CULT, nights:'Day visit', blurb:'A sacred mountain associated with the arrival of Buddhism in Sri Lanka.' },
  { id:'kandy', name:'Kandy', region:'Hill Country', lat:7.29, lng:80.63, interests:['culture','tea'], bestMonths:[12,1,2,3,4], nights:'2 nights', blurb:'The last royal capital, set around a lake in the hills and home to the Temple of the Tooth.' },
  { id:'nuwara-eliya', name:'Nuwara Eliya', region:'Hill Country', lat:6.97, lng:80.77, interests:['tea','romance'], bestMonths:HILL, nights:'2 nights', blurb:'A cool-climate hill town among tea estates, with colonial-era bungalows.' },
  { id:'ella', name:'Ella', region:'Hill Country', lat:6.87, lng:81.05, interests:['tea','adventure'], bestMonths:[1,2,3,4,8,9], nights:'2 nights', blurb:'A hill village overlooking the Ella Gap, with walking trails and the railway close by.' },
  { id:'haputale', name:'Haputale', region:'Hill Country', lat:6.77, lng:80.96, interests:['tea','adventure'], bestMonths:[1,2,3,4,8,9], nights:'1–2 nights', blurb:'A quieter ridge-top tea town with long views towards the southern plains.' },
  { id:'horton-plains', name:'Horton Plains', region:'Hill Country', lat:6.8, lng:80.81, interests:['adventure','wildlife'], bestMonths:[1,2,3], nights:'Day visit', blurb:'A high plateau of grassland and cloud forest, known for World’s End; best visited early.' },
  { id:'knuckles', name:'Knuckles Range', region:'Hill Country', lat:7.43, lng:80.8, interests:['adventure'], bestMonths:HILL, nights:'1–2 nights', blurb:'A rugged massif of cloud forest and walking trails, away from the usual circuit.' },
  { id:'kitulgala', name:'Kitulgala', region:'West Hills', lat:6.99, lng:80.41, interests:['adventure'], bestMonths:[12,1,2,3,4], nights:'1 night', blurb:'A rainforest area on the Kelani River, known for river activities and birdlife.' },
  { id:'galle', name:'Galle Fort', region:'South Coast', lat:6.03, lng:80.22, interests:['culture','coast','romance'], bestMonths:WEST, nights:'2 nights', blurb:'A fortified old town on the southwest coast, shaped by Portuguese and Dutch rule.' },
  { id:'bentota', name:'Bentota', region:'West Coast', lat:6.42, lng:79.99, interests:['coast','wellness'], bestMonths:WEST, nights:'2–3 nights', blurb:'A beach-and-river stretch long associated with relaxed coastal stays and Ayurveda.' },
  { id:'mirissa', name:'Mirissa', region:'South Coast', lat:5.95, lng:80.46, interests:['coast','wildlife'], bestMonths:[11,12,1,2,3,4], nights:'2 nights', blurb:'A south-coast bay known for whale watching in season, and for quiet beaches.' },
  { id:'tangalle', name:'Tangalle', region:'South Coast', lat:6.02, lng:80.8, interests:['coast','romance','wellness'], bestMonths:WEST, nights:'3 nights', blurb:'An unhurried run of south-coast beaches and secluded villas.' },
  { id:'hiriketiya', name:'Hiriketiya', region:'South Coast', lat:5.97, lng:80.69, interests:['coast','adventure'], bestMonths:WEST, nights:'2 nights', blurb:'A small horseshoe bay near Dikwella, known for surfing and an easy-going atmosphere.' },
  { id:'rekawa', name:'Rekawa', region:'South Coast', lat:6.04, lng:80.85, interests:['coast','wildlife'], bestMonths:WEST, nights:'1 night', blurb:'A quiet beach known for turtle nesting and conservation work.' },
  { id:'yala', name:'Yala', region:'Southeast', lat:6.37, lng:81.52, interests:['wildlife'], bestMonths:[2,3,4,5,6,7], nights:'2 nights', blurb:'The best-known national park for leopard, in the dry southeast. Sightings are never guaranteed.' },
  { id:'udawalawe', name:'Udawalawe', region:'Southern Plains', lat:6.44, lng:80.89, interests:['wildlife','family'], bestMonths:[1,2,3,4,5,6,7,8,9,10,11,12], nights:'1–2 nights', blurb:'A national park of open grassland, known for its elephant herds.' },
  { id:'wilpattu', name:'Wilpattu', region:'Northwest', lat:8.45, lng:80.0, interests:['wildlife'], bestMonths:[2,3,4,5,6,7,8,9], nights:'2 nights', blurb:'The largest national park, a mosaic of forest and natural lakes known as villus.' },
  { id:'minneriya', name:'Minneriya', region:'Cultural Triangle', lat:8.03, lng:80.84, interests:['wildlife'], bestMonths:[7,8,9,10], nights:'Day visit', blurb:'A park known for the seasonal elephant gathering at its reservoir in the drier months.' },
  { id:'trincomalee', name:'Trincomalee', region:'East Coast', lat:8.57, lng:81.23, interests:['coast','culture'], bestMonths:EAST, nights:'3 nights', blurb:'A deep-water harbour town on the northeast coast, with the Koneswaram temple.' },
  { id:'nilaveli', name:'Nilaveli', region:'East Coast', lat:8.7, lng:81.19, interests:['coast','romance'], bestMonths:EAST, nights:'3 nights', blurb:'A long, calm beach north of Trincomalee, at its best in the east-coast season.' },
  { id:'pigeon-island', name:'Pigeon Island', region:'East Coast', lat:8.72, lng:81.2, interests:['coast','wildlife'], bestMonths:[5,6,7,8,9], nights:'Day visit', blurb:'A marine national park off Nilaveli, for snorkelling over coral and reef fish.' },
  { id:'pasikuda', name:'Pasikuda', region:'East Coast', lat:7.92, lng:81.56, interests:['coast','family'], bestMonths:EAST, nights:'2–3 nights', blurb:'A shallow, sheltered bay on the east coast, calm in season.' },
  { id:'arugam-bay', name:'Arugam Bay', region:'East Coast', lat:6.84, lng:81.83, interests:['coast','adventure'], bestMonths:[5,6,7,8,9], nights:'2–3 nights', blurb:'A surf town on the southeast coast; the season is typically May to September.' },
  { id:'jaffna', name:'Jaffna', region:'North', lat:9.67, lng:80.01, interests:['culture','culinary'], bestMonths:[2,3,4,5,6,7,8,9], nights:'2 nights', blurb:"The north's cultural capital, with distinctive Tamil heritage, temples and food." },
  { id:'mannar', name:'Mannar', region:'Northwest', lat:8.98, lng:79.91, interests:['wildlife','adventure'], bestMonths:[2,3,4,5,6,7,8,9], nights:'1–2 nights', blurb:'A dry island and coast known for baobab trees, birdlife and views towards Adam’s Bridge.' },
  { id:'kalpitiya', name:'Kalpitiya', region:'Northwest', lat:8.23, lng:79.76, interests:['coast','adventure','wildlife'], bestMonths:WEST, nights:'2 nights', blurb:'A lagoon-side peninsula known for dolphin watching and kitesurfing.' },
  { id:'sinharaja', name:'Sinharaja', region:'Southwest', lat:6.4, lng:80.4, interests:['wildlife','adventure'], bestMonths:HILL, nights:'1–2 nights', blurb:'A UNESCO-listed rainforest reserve, rich in endemic birds.' },
];

export const destinationById = (id: string) => destinations.find((d) => d.id === id);
