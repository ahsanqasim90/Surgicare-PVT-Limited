export const companyDetails={
  name:'Surgicare',
  established:'2016',
  tagline:'Empowering Healthcare Through Quality.',
  address:'House # 02, Street # 09, Amir Town, Harbanspura, Lahore',
  phones:['+92 349 6937866'],
  email:'surgicare04@gmail.com',
  website:'https://surgicarepk.vercel.app',
  ntn:'6054812-8',
  strn:'3277876347011'
};

export const phoneHref=value=>`tel:${value.replace(/[^+\d]/g,'')}`;
