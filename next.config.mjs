/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['aos'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http', hostname: '**' },
    ],
  },
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/Login.html', destination: '/login', permanent: true },
      { source: '/login.html', destination: '/login', permanent: true },
      { source: '/SignUp.html', destination: '/register', permanent: true },
      { source: '/signup.html', destination: '/register', permanent: true },
      { source: '/Register.html', destination: '/register', permanent: true },
      { source: '/register.html', destination: '/register', permanent: true },
      { source: '/HotelDetails.html', destination: '/hotels', permanent: true },
      { source: '/rooms.html', destination: '/rooms', permanent: true },
      { source: '/payment.html', destination: '/payment', permanent: true },
      { source: '/booking.html', destination: '/book', permanent: true },
      { source: '/bookingCar.html', destination: '/book?type=car', permanent: true },
      { source: '/bookingTour.html', destination: '/book?type=tour', permanent: true },
      { source: '/cairo.html', destination: '/hotels?city=Cairo', permanent: true },
      { source: '/cairo', destination: '/hotels?city=Cairo', permanent: true },
      { source: '/alex.html', destination: '/hotels?city=Alexandria', permanent: true },
      { source: '/alex', destination: '/hotels?city=Alexandria', permanent: true },
      { source: '/giza.html', destination: '/hotels?city=Giza', permanent: true },
      { source: '/giza', destination: '/hotels?city=Giza', permanent: true },
      { source: '/fbc.html', destination: '/feedback', permanent: true },
    ];
  },
};

export default nextConfig;
