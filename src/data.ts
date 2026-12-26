// عدّل محتواك من هنا
export const about = "I'm Mohamed, a freelance Flutter developer with 1-2 years of experience. I build clean, reliable mobile apps and responsive websites, from the first sketch to the shipped release. Let's build something great together!";
export const services: [string, string][] = [
  ['Mobile Apps', 'End-to-end Flutter apps for Android and iOS from a single codebase.'],
  ['Web Development', 'Responsive websites built with HTML, CSS and JavaScript.'],
  ['UI Implementation', 'Turning designs into accurate, responsive interfaces.'],
  ['Landing Pages', 'Clean, focused pages with attention to layout and typography.'],
  ['Git Delivery', 'Every project tracked in Git, with a clean history you can build on.'],
];
// ضع صورك في public/ واكتب أسماءها في images: [صغيرة فوق، صغيرة تحت، كبيرة]
export const projects = [
  { name: 'VET Platform', tag: 'Educational', url: 'https://m66312267-code.github.io/ALMAHS/', images: ['vet1.jpg', 'vet2.jpg', 'vet3.jpg'] },
  { name: 'Almahs Design', tag: 'Web Tool', url: 'https://m66312267-code.github.io/Almahs-Design/', images: ['design1.jpg', 'design2.jpg', 'design3.jpg'] },
  { name: 'Ebda3 Platform', tag: 'Educational', url: 'https://alshehab-bice.vercel.app/', images: ['p1a.jpg', 'p1b.jpg', 'p1c.jpg'] },
  { name: 'Birthday Surprise', tag: 'Personal', url: '', images: ['p2a.jpg', 'p2b.jpg', 'p2c.jpg'] },
  { name: 'Rose Garden', tag: 'Personal', url: '', images: ['p3a.jpg', 'p3b.jpg', 'p3c.jpg'] },
];
const C = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
// صور مؤقتة من البرومت: بدّلها بصور من شغلك قبل النشر
export const marquee = `248bfc5d-56db-4239-9b8b-55d078c89c70 42da50f7-535b-49bc-a72a-0138b2f15755 7ada20e6-bbc6-453e-b6a4-680482f45f83 3bf83841-dc08-4ce8-8854-b34e6bbe7dd9 f5d2e3bf-2320-43f8-94ec-8b451f0537d8 2a92fa81-1507-4698-b82e-641a8e1ebd54 12228a3b-6b4d-4054-87b2-0b7b2e21a464 55e16004-e636-4340-8194-9719ea9f0033 1185e3d2-9101-42b5-bee0-54c53c1e2c66 7e8cae29-2041-43ae-ae70-4aa1ca292eba 18674b94-060b-4a3b-9fd4-5d25a0951ace ef3346bf-f2a4-4657-8941-0b7dbf781c0e f43de64a-7d88-4b0b-b9cb-d93ae4378f7d 02e9b7cc-3194-4206-b4d5-6280cce7170f 8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3 0fcce704-0219-4d80-876f-fe1effbef7b5 78f09194-6f98-4b51-8bf2-555b3d613e5a ec416072-5508-4057-81b3-db72b42c510c c95010ee-ded7-45ac-82ca-b76f4e742dd7 c77626df-fc94-46d4-a032-069923d39ef0 5f31a038-b188-4d05-81e9-1427fc36609b`.split(' ').map(i => C + i + '.webp');
