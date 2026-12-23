export const marketSections = [
  {
  title: 'Upcoming Open Houses',
  items: [
    {
      slug: 'glen-heather',
      status: 'Open House',
      when: 'Saturday, December 26, 2:00 to 4:00 PM',
      // The card disappears by itself after this time.
      ends: '2026-12-26T16:00:00-06:00',
      address: '2351 Glen Heather Lane',
      city: 'Prosper, Texas 75078',
      price: '$799,999 or $4,799 / Month',
      image: '/listings/glen-heather/front-exterior.jpg',
      link: '/listings/glen-heather'
    },
    {
      slug: 'bird-creek',
      status: 'Open House',
      when: 'Sunday, December 27, 1:00 to 3:00 PM',
      // The card disappears by itself after this time.
      ends: '2026-12-27T15:00:00-06:00',
      address: '725 Bird Creek Drive',
      city: 'Little Elm, Texas 75068',
      price: '$313,999',
      image: '/premium-listings/bird-creek-front.jpg',
      facts: ['3 Bed', '2 Bath', '2,025 Sq Ft', 'Built 2017'],
      link: '/listings/bird-creek/'
    }
  ]
},

  {
    title: 'Available for Lease',
    items: [
      {
        address: '605 Ridgewood Drive',
        // This offer stops showing after December 31, 2026.
        note: Date.now() < Date.parse('2027-01-01T00:00:00-06:00') ? '$500 off the first month if leased by December 31, 2026' : '',
        city: 'Van Alstyne, Texas 75495',
        price: '$2,199 / Month',
        image: '/listings/605-ridgewood/exterior.jpg',
        status: 'For Lease',
        link: '/listings/605-ridgewood'
      },
      {
        address: '9929 George Washington Dr',
        city: 'McKinney, Texas 75072',
        price: '$2,199 / Month',
        image: '/listings/washington/washington-1.jpg',
        status: 'For Lease',
        link: '/listings/washington',
        vouchers: true
      },
      {
        address: '412 Watertown Drive',
        city: 'McKinney, Texas 75071',
        price: '$3,499 / Month',
        image: '/listings/closed/412-watertown.jpg',
        status: 'For Lease',
        link: '/listings/412-watertown',
        vouchers: true
      },
      {
        address: '2351 Glen Heather Lane',
        city: 'Prosper, Texas 75078',
        price: '$4,799 / Month',
        image: '/listings/glen-heather/front-exterior.jpg',
        status: 'For Lease',
        link: '/listings/glen-heather'
      }
    ]
  },

  {
    title: 'Under Contract',
    items: []
  },

  {
    title: 'Recently Closed',
     items: [
       {
          address: '412 Watertown Drive',
          city: 'McKinney, TX 75071',
          price: 'Closed December 2026',
          image: '/listings/closed/412-watertown.jpg',
          link: '/listings/412-watertown',
          status: 'SOLD'
        },
       {
          address: '1600 Swan Street',
          city: 'Van Alstyne, TX 75495',
          price: '$3,299 / Month',
          image: 'https://cdn.aryeo.com/listings/1600-swan-st-van-alstyne-tx-75495-28750729/resized/large/large-01a08d71-3928-716a-ac40-16f9bbf3c670.jpeg',
          status: 'Leased'
        },
       {
          address: '625 Yarrow Street',
          city: 'Little Elm, Texas 75068',
          price: '$3,595 / Month',
          image: '/listings/Yarrow/Yarrow-1.jpg',
          link: '/listings/Yarrow/Yarrow',
          status: 'Leased'
        },
        
       {
          address: '6451 Still Water Court',
          city: 'Midlothian, Texas 76065',
          price: '$3,699 / Month',
          image: '/listings/stillwater/stillwater-1.jpg',
          status: 'Leased'
        } , 
      
       {
          address: '754 Corner Post Path',
          city: 'Celina, TX, 75009',
          price: '$549,999',
          image: '/listings/corner/corner-1.jpg',
          status: 'SOLD'
        },
       
       {
          address: '5109 Fort Buckner Drive',
          city: 'Mckinney, TX',
          price: '$605,000',
          image: '/listings/fort-buckner.jpg',
          status: 'SOLD'
        },
       {
          address: '2661 Archgate CT',
          city: 'Prosper, TX',
          price: '$1,300,100',
          image: '/listings/archgate.jpg',
          status: 'SOLD'
        },

       {
          address: '5544 Riverton CT',
          city: 'Plano, TX',
          price: '$1,350,100',
          image: '/listings/5544-Riverton-CT.jpg',
          status: 'SOLD'
        },

         {
          address: '717 Dotty Drive',
          city: 'Mckinney, TX',
          price: '$370,000',
          image: '/listings/dotty/dotty-1.jpg',
          status: 'SOLD'
        },

        {
          address: '6204 Emery Hill Drive',
          city: 'Mckinney, TX',
          price: '$359,999',
          image: '/listings/closed/6204-emery-hill.jpg',
          note: 'Image is a builder rendering',
          status: 'SOLD'
        },
       
        {
          address: '2761 Douglas Lane',
          city: 'Prosper, TX',
          price: '$1,041,000',
          image: '/listings/douglas.jpg',
          status: 'SOLD'
        },
       
        {
          address: '9650 Amberwoods Lane',
          city: 'Frisco, TX, 75035',
          price: '$520,999',
          image: '/listings/9650-amberwoods-lane/amber-1.jpg',
          status: 'SOLD'
        },
       
        {
          address: '6007 Alderton Drive',
          city: 'Mckinney, TX',
          price: '$363,000',
          image: '/listings/alderton/alderton-1.jpg',
          status: 'SOLD'
        },

      {
          address: '1418 Old Stead Drive',
          city: 'Mckinney, TX',
          price: '$359,999',
          image: '/listings/oldstead/oldstead-1.jpg',
          status: 'SOLD'
        },
       
       {
          address: '4433 Ginger Road',
          city: 'Celina, TX',
          price: '$670,000',
          image: '/listings/ginger.jpg',
          status: 'SOLD'
        },
       {
          address: '1324 Rockwell Drive',
          city: 'Little Elm, TX, 75068',
          price: '$2,530 / Month',
          image: '/listings/1324-rockwell/rockwell.jpg',
          status: 'Leased'
        }
       
      ]
  }
]
