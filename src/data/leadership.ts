export interface Leader {
    id: string;
    name: string;
    title: string;
    message: string;
    image: string;
}

export const leadershipMembers: Leader[] = [
    {
        id: 'l1',
        name: 'Dr. A. Ramamurthy',
        title: 'Chairman',
        message: 'Our vision is to impart quality technical education and foster a culture of innovation that transforms students into global leaders.',
        image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'l2',
        name: 'Sri B. Venkata Reddy',
        title: 'Secretary & Correspondent',
        message: 'We are committed to providing state-of-the-art infrastructure and an ecosystem where creativity and research thrive.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000',
    },
    {
        id: 'l3',
        name: 'Dr. T. Hitendra Sarma',
        title: 'Principal',
        message: 'SRIT stands as a beacon of academic excellence. We empower our students to be industry-ready and morally upright.',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1000',
    }
];
