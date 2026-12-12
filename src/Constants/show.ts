export const Navbarlist = [
        {
            icons: "/assetsport/house_button.png",
            Navname: "Spotlight",
            Link: "#Spotlight"
        },
        //  {
        //     icons: "/assetsport/house_button.png",
        //     Navname: "About Me",
        //     Link: "#About"
        // },
        {
            icons: "/assetsport/biodata.png",
            Navname: "Details",
            Link: "#Details"
        },
        {
            icons: "/assetsport/work.png",
            Navname: "Work",
            Link: "#Work"
        },
        {
            icons: "/assetsport/phone3d.png",
            Navname: "Contact",
            Link: "#Contact"
        },
];

export interface Testimonial {
  id: number;
  review: string;
  name: string;
  role: string;
  company: string;
  rating: string;
  avatar: string; // 3D SVG avatar URL
}

export const clientReviews: Testimonial[] = [
  {
    id: 1,
    review:
      "Working with the developer was an amazing experience. He transformed our outdated website into a modern, responsive platform with a clean design and smooth user experience. His attention to detail and commitment to quality are outstanding. Highly recommended!",
    name: "Emily Johnson",
    role: "Marketing Director",
    company: "GreenLeaf",
    rating: "🌟🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Emily&backgroundColor=b6e3f4,c0aede,ffd5dc",
  },
  {
    id: 2,
    review:
      "The developer delivered an excellent e-commerce website for our business. The website is fast, scalable, and easy to manage. Since launching, we’ve seen significant improvements in customer engagement. Fantastic work!",
    name: "Mark Rogers",
    role: "Founder",
    company: "TechGear Shop",
    rating: "🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Mark&backgroundColor=c0aede,d1d4f9,ffd5dc",
  },
  {
    id: 3,
    review:
      "I’m extremely happy with the developer's work. He understood our requirements perfectly and turned our ideas into a beautiful, functional website. His problem-solving skills and technical knowledge are impressive.",
    name: "John Dohsas",
    role: "Project Manager",
    company: "UrbanTech",
    rating: "🌟🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=John&backgroundColor=b6e3f4,d1d4f9",
  },
  {
    id: 4,
    review:
      "The developer was a pleasure to work with. He built a professional website that exceeded our expectations. His frontend and backend development skills are excellent, and he consistently delivered high-quality results.",
    name: "Ethan Smith",
    role: "CEO",
    company: "BrightStar Enterprises",
    rating: "🌟🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Ethan&backgroundColor=ffd5dc,ffdfbf",
  },
  {
    id: 5,
    review:
      "From the initial discussion to the final delivery, the developer maintained excellent communication and professionalism. He created a responsive website that works seamlessly across devices. I would definitely work with him again.",
    name: "Sophia Williams",
    role: "Creative Director",
    company: "PixelStudio",
    rating: "🌟🌟🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Sophia&backgroundColor=c0aede,ffd5dc",
  },
  {
    id: 6,
    review:
      "The developer helped us build a powerful web application using modern technologies. The interface is intuitive, the performance is smooth, and the overall experience is excellent. He is talented, reliable, and dedicated to his work.",
    name: "Daniel Brown",
    role: "Founder",
    company: "CloudSync",
    rating: "🌟🌟🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Daniel&backgroundColor=b6e3f4,ffdfbf",
  },
  {
    id: 7,
    review:
      "I highly recommend this developer for web development projects. He paid close attention to every detail and ensured the final product matched our vision. His ability to solve complex technical problems made the entire process stress-free.",
    name: "Olivia Martinez",
    role: "Product Manager",
    company: "NovaTech",
    rating: "🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Olivia&backgroundColor=ffd5dc,d1d4f9",
  },
  {
    id: 8,
    review:
      "The developer did a fantastic job developing our business website. The design is modern, the navigation is simple, and the website performs beautifully on mobile and desktop. His dedication and technical expertise truly stand out.",
    name: "Michael Anderson",
    role: "Business Owner",
    company: "Apex Solutions",
    rating: "🌟🌟🌟🌟",
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Michael&backgroundColor=c0aede,b6e3f4",
  },
];


export const suggestmedias = [
    {
            name:'LinkedIn',
            Piclink:'/assetsport/linked3d.png',
            Connect_URL: 'https://www.linkedin.com',
            target_URL:'https://www.linkedin.com'
    },
    {
            name:'X.com',
            Piclink:'/assetsport/x3d.png',
            Connect_URL: 'https://www.x.com',
            target_URL:'https://www.x.com'
    },
    {
            name:'Instagram',
            Piclink:'/assetsport/inta3d.png',
            Connect_URL: 'https://www.instagram.com',
            target_URL:'https://www.instagram.com'
    },
    {
            name:'fb',
            Piclink:'/assetsport/fb3d.png',
            Connect_URL: 'https://www.facebook.com',
            target_URL:'https://www.facebook.com'
    },
    {
            name:'zoom',
            Piclink:'/assetsport/zoom3d.png',
            Connect_URL: 'https://www.zoom.com',
            target_URL:'https://www.zoom.com'
    },
    {
            name:'telegram',
            Piclink:'/assetsport/tele3d.png',
            Connect_URL: 'https://www.t.me/fireaditya_shine',
            target_URL:'https://www.telegram.org'
    },
]

export const mail = {
  email:'aditya1611code@gmail.com'
}


 export const projects = [
  {
    title: 'Podcastr - AI Podcast Platform',
    description:
      'Podcastr is an AI-powered SaaS platform that transforms podcast creation. Its text-to-multiple-voices functionality allows creators to generate diverse voiceovers from a single text input.',
    details:
      'Built with Next.js, Tailwind CSS, TypeScript, Framer Motion, and Convex for performance and scalability.',
    image: null,
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Convex'],
    href: 'https://chatgpt.com',
  },
  {
    title: 'LiveDoc - Real-Time Google Docs Clone',
    description:
      'LiveDoc is a collaborative application for real-time document editing. Multiple collaborators can work together while changes are synchronized instantly.',
    details:
      'Built with Next.js and Liveblocks to deliver a collaborative document-editing experience.',
    image: null,
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Liveblocks'],
    href: 'https://chatgpt.com',
  },
  {
    title: 'CarePulse - Health Management System',
    description:
      'An innovative healthcare platform that streamlines patient registration, appointment scheduling, and medical record management for healthcare providers and patients.',
    details:
      'Built with Next.js, Appwrite, Twilio, and Sentry to simplify healthcare workflows and SMS notifications.',
    image: '/image11.png',
    technologies: ['Next.js', 'Appwrite', 'Twilio', 'Sentry'],
    href: 'https://chatgpt.com',
  },
  {
    title: 'Horizon - Online Banking Platform',
    description:
      'Horizon is an online banking platform with a centralized finance dashboard. Users can connect bank accounts, monitor transactions, and transfer money.',
    details:
      'Built with Next.js, Appwrite, Dwolla, and Plaid for a streamlined financial management experience.',
    image: '/image12.png',
    technologies: ['Next.js', 'Appwrite', 'Dwolla', 'Plaid'],
    href: 'https://chatgpt.com',
  },
  {
    title: 'Imaginify - AI Photo Manipulation App',
    description:
      'Imaginify is an AI-powered SaaS application for photo manipulation, featuring AI image editing, payments, and a credits-based usage model.',
    details:
      'Built with Next.js, Cloudinary AI, Clerk, and Stripe.',
    image: '/image13.png',
    technologies: ['Next.js', 'Cloudinary', 'Clerk', 'Stripe'],
    href: 'https://chatgpt.com',
  },
]

export const projectshow = [
     {
      name:'Proj1',
      Imgl:"/Project/proj1.svg"
     },
     {
      name:'Proj2',
      Imgl:"/Project/proj2.svg" 
     },
     {
      name:'Proj3',
      Imgl:"/Project/proj3.svg"
     },
     {
      name:'Proj4',
      Imgl:"/Project/proj4.svg"
     },
     {
      name:'Proj5',
      Imgl:"/Project/proj5.svg"
     },
]


//https://www.figma.com/design/SfwaOY9iPiaOZTac6K5PGT/3D-Three.js-Portfolio?node-id=0-1&p=f