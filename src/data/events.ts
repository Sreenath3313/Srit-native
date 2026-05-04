export interface Event {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    category: 'Workshop' | 'Seminar' | 'Festival' | 'Challenge';
    image: string;
}

export const events: Event[] = [
    {
        id: 'e1',
        title: 'Workshop on IP Awareness and Patent Filing',
        date: 'Jan 31, 2026',
        time: '10:00 AM - 04:00 PM',
        location: 'Seminar Hall, Main Block',
        description: 'A comprehensive workshop organized by the IIC Cell on Intellectual Property Rights awareness and patent filing procedures for faculty and students.',
        category: 'Workshop',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1470&auto=format&fit=crop',
    },
    {
        id: 'e2',
        title: 'Mini-Project Expo',
        date: 'Apr 21, 2025',
        time: '09:00 AM - 05:00 PM',
        location: 'EEE Department & Main Hall',
        description: 'An interdepartmental mini-project exhibition showcasing innovative projects by EEE and other department students. Judged by industry experts and senior faculty.',
        category: 'Festival',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1470&auto=format&fit=crop',
    },
    {
        id: 'e3',
        title: 'SURGETHON 2K24 - Innovation Marathon',
        date: 'Nov 10, 2024',
        time: '08:00 AM (24 Hours)',
        location: 'Innovation Lab, SRIT Campus',
        description: 'A 24-hour innovation marathon featuring breakthrough solutions in engineering excellence. Students collaborate to solve real-world problems through innovation and teamwork.',
        category: 'Challenge',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1470&auto=format&fit=crop',
    },
    {
        id: 'e4',
        title: 'Generative AI in Education - Expert Talk',
        date: 'Oct 28, 2024',
        time: '10:00 AM - 12:30 PM',
        location: 'Seminar Hall, Block C',
        description: 'An expert talk on how Generative AI is revolutionizing education and teaching methodologies. Covers AI innovations, EdTech trends, and knowledge sharing.',
        category: 'Seminar',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1632&auto=format&fit=crop',
    },
    {
        id: 'e5',
        title: 'FPGA & Cloud Computing Webinar',
        date: 'Oct 20, 2024',
        time: '02:00 PM - 04:00 PM',
        location: 'Virtual / ECE Department',
        description: 'A technical webinar on FPGA design, cloud computing, and edge computing organized by the ECE Department in collaboration with Pantech Solutions.',
        category: 'Seminar',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1472&auto=format&fit=crop',
    },
    {
        id: 'e6',
        title: 'Health Awareness Program',
        date: 'Mar 27, 2025',
        time: '09:30 AM - 01:00 PM',
        location: 'Main Auditorium',
        description: 'A health awareness program covering menstrual hygiene, adolescent health, life style modifications, PCOD prevention and screening organized by the Mechanical Engineering department.',
        category: 'Workshop',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1470&auto=format&fit=crop',
    },
];
