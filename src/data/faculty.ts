export interface Faculty {
    id: string;
    name: string;
    designation: string;
    departmentId: string;
    researchFocus: string;
    email: string;
    image: string;
}

export const facultyMembers: Faculty[] = [
    // CSE
    {
        id: 'f1',
        name: 'Dr. K. Venkata Reddy',
        designation: 'Professor & HOD',
        departmentId: 'cse',
        researchFocus: 'Machine Learning & Cyber Security',
        email: 'hod.cse@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1587&auto=format&fit=crop',
    },
    {
        id: 'f2',
        name: 'Dr. S. Nagaraju',
        designation: 'Associate Professor',
        departmentId: 'cse',
        researchFocus: 'Cloud Architecture & Internet of Things',
        email: 'nagaraju.cse@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1470&auto=format&fit=crop',
    },
    // CSM (AI & ML)
    {
        id: 'f3',
        name: 'Dr. P. Ramesh',
        designation: 'Professor & HOD',
        departmentId: 'csm',
        researchFocus: 'Deep Learning & Computer Vision',
        email: 'hod.csm@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1587&auto=format&fit=crop',
    },
    // CAD (AI & Data Science)
    {
        id: 'f4',
        name: 'Dr. M. Lakshmi',
        designation: 'Professor & HOD',
        departmentId: 'cad',
        researchFocus: 'Big Data Analytics & Statistical Learning',
        email: 'hod.cad@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1588&auto=format&fit=crop',
    },
    // ECE
    {
        id: 'f5',
        name: 'Dr. B. Subba Reddy',
        designation: 'Professor & HOD',
        departmentId: 'ece',
        researchFocus: 'VLSI Design & Signal Processing',
        email: 'hod.ece@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1587&auto=format&fit=crop',
    },
    {
        id: 'f6',
        name: 'Dr. R. Prasad',
        designation: 'Associate Professor',
        departmentId: 'ece',
        researchFocus: 'Pressure Sensors & Embedded Systems',
        email: 'prasad.ece@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1587&auto=format&fit=crop',
    },
    // EEE
    {
        id: 'f7',
        name: 'Dr. G. Anantha Reddy',
        designation: 'Professor & HOD',
        departmentId: 'eee',
        researchFocus: 'Power Systems & Renewable Energy',
        email: 'hod.eee@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=1587&auto=format&fit=crop',
    },
    // MEC
    {
        id: 'f8',
        name: 'Dr. N. Venkateswarlu',
        designation: 'Professor & HOD',
        departmentId: 'mec',
        researchFocus: 'Thermal & Fluid Dynamics',
        email: 'hod.mec@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1587&auto=format&fit=crop',
    },
    // CIV
    {
        id: 'f9',
        name: 'Dr. T. Srinivasa Rao',
        designation: 'Professor & HOD',
        departmentId: 'civ',
        researchFocus: 'Structural & Environmental Engineering',
        email: 'hod.civ@srit.ac.in',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1587&auto=format&fit=crop',
    },
];
