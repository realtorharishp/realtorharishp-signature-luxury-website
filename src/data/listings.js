export const listings = [
  {
    slug: 'glen-heather',
    status: 'For Sale',
    title: '2351 Glen Heather Lane',
    city: 'Prosper, Texas 75078',
    price: '$799,999',
    image: '/listings/glen-heather/front-exterior.jpg',
    facts: ['5 Bed', '4.5 Bath', '3,915 Sq Ft', 'Built 2021'],
    link: '/listings/glen-heather'
  },
  {
    slug: 'glen-heather-lease',
    status: 'For Lease',
    title: '2351 Glen Heather Lane',
    city: 'Prosper, Texas 75078',
    price: '$4,799 / Month',
    image: '/listings/glen-heather/front-exterior.jpg',
    facts: ['5 Bed', '4.5 Bath', '3,915 Sq Ft', 'Built 2021'],
    link: '/listings/glen-heather'
  },
  {
    slug: '412-watertown',
    status: 'For Lease',
    title: '412 Watertown Drive',
    city: 'McKinney, Texas 75071',
    price: '$3,499 / Month',
    image: '/listings/closed/412-watertown.jpg',
    facts: ['5 Bed', '3 Bath', '3,060 Sq Ft', 'Built 2026'],
    link: '/listings/412-watertown'
  },
  {
    slug: '605-ridgewood',
    status: 'For Lease',
    title: '605 Ridgewood Drive',
    city: 'Van Alstyne, Texas 75495',
    price: '$2,199 / Month',
    image: '/listings/605-ridgewood/exterior.jpg',
    facts: ['3 Bed', '2.5 Bath', '1,890 Sq Ft', 'Built 2024'],
    link: '/listings/605-ridgewood'
  },
  {
    slug: 'washington',
    status: 'For Lease',
    title: '9929 George Washington Dr',
    city: 'McKinney, Texas 75070',
    price: '$2,199 / Month',
    image: '/listings/washington/washington-1.jpg',
    gallery: Array.from(
      { length: 15 },
      (_, i) => `/listings/washington/washington-${i + 1}.jpg`
    ),
    facts: ['3 Bed', '2 Bath', '1,700 Sq Ft', 'Built 2005'],
    link: '/listings/washington'
  },
  {
    slug: 'bird-creek',
    status: 'Premium Residential Sale',
    title: '725 Bird Creek Drive',
    city: 'Little Elm, Texas 75068',
    price: '$313,999',
    image: '/premium-listings/bird-creek-front.png',
    facts: ['3 Bed', '2 Bath', '2,025 Sq Ft', 'Built 2017'],
    link: '/listings/bird-creek/'
  },
  {
    slug: 'Yarrow',
    status: 'LEASED',
    title: '625 Yarrow Street',
    city: 'Little Elm, Texas 75068',
    price: '$3,595',
    image: '/listings/Yarrow/Yarrow-1.jpg',
    gallery: Array.from(
      { length: 15 },
      (_, i) => `/listings/Yarrow/Yarrow-${i + 1}.jpg`
    ),
    facts: ['5 Bed', '4 Bath', '4,070 Sq Ft', 'Built 2018'],
    link: '/listings/Yarrow/Yarrow'
  },
  {
    slug: '400-stonebrook-303',
    status: 'Commercial Property',
    title: '400 Stonebrook Pkwy #303',
    city: 'Frisco, TX',
    price: '$429,999',
    image: '/listings/400-stonebrook-303/stonebrook-1.jpg',
    facts: ['4 Offices', '1 Bath', '1,225 Sq Ft', 'Suite #303'],
    link: '/listings/400-stonebrook'
  },
  
  {
    slug: '4414-silverweed-lane',
    status: 'Investor Opportunity',
    title: '4414 Silverweed Lane',
    city: 'Melissa, TX',
    price: '$379,999',
    image: '/listings/4414-silverweed-lane/silverweed-1.jpg',
    facts: ['3 Bed', '2.5 Bath', '1,862 Sq Ft', 'Built 2024'],
    link: '/listings/4414-silverweed-lane'
  },
 
  {
    slug: '400-stonebrook-301',
    status: 'Commercial Lease',
    title: '400 Stonebrook Pkwy #301',
    city: 'Frisco, TX',
    price: '$3,299',
    image: '/listings/400-stonebrook-301/stone-1.jpg',
    gallery: Array.from(
      { length: 15 },
      (_, i) => `/listings/400-stonebrook-301/stone-${i + 1}.jpg`
    ),
    facts: ['4 Offices', '1 Bath', '1,225 Sq Ft', 'Suite #301'],
    link: '/listings/400-stonebrook-pkwy'
  }
]
