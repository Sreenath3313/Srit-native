export interface Department {
    id: string;
    name: string;
    shortName: string;
    overview: string;
    facultyCount: number;
    studentsCount: number;
    image: string;
    researchFocus: string[];
    laboratories: string[];
    placementStats: {
        rate: string;
        highestPackage: string;
        topRecruiters: string[];
    };
}

export const departments: Department[] = [
    {
        id: 'cse',
        name: 'Computer Science & Engineering',
        shortName: 'CSE',
        overview: 'Computer Science and Engineering animates our world, driving knowledge creation and innovation that touches every aspect of our lives, from communications devices to the latest medical technology. The B.Tech program in CSE was started in 2008 with an intake of 60, increased to 120 in 2011. CSE graduates capture leading academic appointments as well as opportunities in renowned computer industries.',
        facultyCount: 25,
        studentsCount: 480,
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1470&auto=format&fit=crop',
        researchFocus: ['Artificial Intelligence', 'Cybersecurity', 'Cloud Computing', 'Internet of Things'],
        laboratories: ['AI & ML Lab', 'Advanced Programming Lab', 'Networks Security Lab', 'Data Structures Lab'],
        placementStats: {
            rate: '90%',
            highestPackage: '7 LPA',
            topRecruiters: ['Infosys', 'TCS', 'Wipro', 'Cognizant'],
        },
    },
    {
        id: 'csm',
        name: 'CSE - Artificial Intelligence & Machine Learning',
        shortName: 'CSM',
        overview: 'The CSE-AI&ML program prepares students to become leaders in the rapidly expanding fields of artificial intelligence and machine learning. The curriculum integrates core computer science fundamentals with advanced AI techniques including deep learning, natural language processing, and computer vision.',
        facultyCount: 15,
        studentsCount: 240,
        image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1632&auto=format&fit=crop',
        researchFocus: ['Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Reinforcement Learning'],
        laboratories: ['Deep Learning Lab', 'Cognitive Computing Lab', 'AI Applications Lab'],
        placementStats: {
            rate: '92%',
            highestPackage: '7 LPA',
            topRecruiters: ['EduSkills', 'Infosys', 'TCS', 'Wipro'],
        },
    },
    {
        id: 'cad',
        name: 'CSE - Artificial Intelligence & Data Science',
        shortName: 'CAD',
        overview: 'The CSE-AI&DS program focuses on the intersection of artificial intelligence and data science, equipping students with skills in big data analytics, predictive modeling, and intelligent system design to solve complex real-world problems.',
        facultyCount: 12,
        studentsCount: 180,
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1470&auto=format&fit=crop',
        researchFocus: ['Big Data Analytics', 'Predictive Modeling', 'Data Visualization', 'Statistical Learning'],
        laboratories: ['Data Analytics Lab', 'Big Data Lab', 'AI Systems Lab'],
        placementStats: {
            rate: '88%',
            highestPackage: '6 LPA',
            topRecruiters: ['TCS', 'Infosys', 'Wipro', 'EduSkills'],
        },
    },
    {
        id: 'ece',
        name: 'Electronics & Communications Engineering',
        shortName: 'ECE',
        overview: 'Electronics & Communications Engineering drives knowledge creation and innovation that touches every aspect of our lives, from communications devices to medical technology. The department focuses on VLSI design, embedded systems, signal processing and 5G communications.',
        facultyCount: 20,
        studentsCount: 360,
        image: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=1587&auto=format&fit=crop',
        researchFocus: ['VLSI Design', 'Embedded Systems', 'Signal Processing', '5G Communications'],
        laboratories: ['VLSI Design Lab', 'Microprocessors Lab', 'Microwave Lab', 'Communication Lab'],
        placementStats: {
            rate: '85%',
            highestPackage: '6 LPA',
            topRecruiters: ['Wipro', 'Cognizant', 'TCS', 'Infosys'],
        },
    },
    {
        id: 'eee',
        name: 'Electrical & Electronics Engineering',
        shortName: 'EEE',
        overview: 'This branch provides students with a wide range of fundamental knowledge in core disciplines such as Electrical Circuits, Electrical Machines, Power Systems, Control Systems and many others. The department prepares graduates for careers in power generation, distribution and renewable energy sectors.',
        facultyCount: 18,
        studentsCount: 300,
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1469&auto=format&fit=crop',
        researchFocus: ['Power Systems', 'Renewable Energy', 'Control Systems', 'Electrical Machines'],
        laboratories: ['Power Electronics Lab', 'Electrical Machines Lab', 'Control Systems Lab', 'Measurements Lab'],
        placementStats: {
            rate: '82%',
            highestPackage: '5 LPA',
            topRecruiters: ['L&T', 'Schneider Electric', 'TCS', 'Infosys'],
        },
    },
    {
        id: 'mec',
        name: 'Mechanical Engineering',
        shortName: 'MEC',
        overview: 'Mechanical Engineering is perhaps the most diverse of the engineering disciplines. In addition to physics and mathematics, it encompasses key elements of aerospace, electrical, civil and many other fields. The department prepares students for careers in manufacturing, automotive, and industrial sectors.',
        facultyCount: 20,
        studentsCount: 360,
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1470&auto=format&fit=crop',
        researchFocus: ['Thermal Engineering', 'Advanced Manufacturing', 'CAD/CAM', 'Fluid Dynamics'],
        laboratories: ['Thermal Lab', 'CAD/CAM Lab', 'Fluid Mechanics Lab', 'Workshop'],
        placementStats: {
            rate: '80%',
            highestPackage: '7 LPA',
            topRecruiters: ['Mobileum', 'Infosys', 'TCS', 'L&T'],
        },
    },
    {
        id: 'civ',
        name: 'Civil Engineering',
        shortName: 'CIV',
        overview: 'Civil Engineering is one of the oldest branches of engineering that enhances the standard of living of a nation through infrastructural development. The department focuses on structural engineering, environmental engineering, geotechnical engineering and transportation engineering.',
        facultyCount: 15,
        studentsCount: 240,
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1470&auto=format&fit=crop',
        researchFocus: ['Structural Engineering', 'Environmental Engineering', 'Geotechnical Engineering', 'Transportation'],
        laboratories: ['Surveying Lab', 'Concrete Technology Lab', 'Soil Mechanics Lab', 'Environmental Lab'],
        placementStats: {
            rate: '78%',
            highestPackage: '5 LPA',
            topRecruiters: ['L&T', 'Shapoorji Pallonji', 'TCS', 'Infosys'],
        },
    },
];
