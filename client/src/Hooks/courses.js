// client/src/Hooks/courses.js

// Images
import angularImg from "../assets/Courses/image6.png";
import awsImg from "../assets/Courses/group.png";
import vueImg from "../assets/Courses/image8.png";
import powerbiImg from "../assets/Courses/image11.png";
import pythonImg from "../assets/Courses/image12.png";
import reactImg from "../assets/Courses/image10.png";
import testingImg from "../assets/Courses/image13.png";
import coreuiImg from "../assets/Courses/Group 2145logos.png";

// Courses Data
const courses = [
    {
        id: 1,
        title: "Angular JS",
        description:
            "A JavaScript-based open-source front-end web framework for developing single-page applications.",
        image: angularImg,
        status: "Opened",
        popularity: 95,
    },
    {
        id: 2,
        title: "AWS",
        description:
            "AWS Coaching and Certification helps you build and validate your skills so you can get more out of the cloud.",
        image: awsImg,
        status: "Opened",
        popularity: 98,
    },
    {
        id: 3,
        title: "Vue JS",
        description:
            "An open-source model–view–viewmodel front end JavaScript framework for building user interfaces.",
        image: vueImg,
        status: "Coming Soon",
        popularity: 80,
    },
    {
        id: 4,
        title: "Power BI",
        description:
            "An interactive data visualization software developed by Microsoft.An interactive  software developed by Microsoft.",
        image: powerbiImg,
        status: "Opened",
        popularity: 90,
    },
    {
        id: 5,
        title: "Python",
        description:
            "Python is an interpreted high-level general-purpose programming language.",
        image: pythonImg,
        status: "Opened",
        popularity: 99,
    },
    {
        id: 6,
        title: "React JS",
        description:
            "React is a free and open-source front-end JavaScript library for building user interfaces.",
        image: reactImg,
        status: "Opened",
        popularity: 100,
    },
    {
        id: 7,
        title: "Software Testing",
        description:
            "The process of evaluating and verifying that a software product does what it is supposed to do.",
        image: testingImg,
        status: "Archived",
        popularity: 60,
    },
    {
        id: 8,
        title: "Core UI",
        description:
            "Learn the fastest way to build a modern dashboard for any platforms and browsers.",
        image: coreuiImg,
        status: "Coming Soon",
        popularity: 75,
    },
];

export default courses;
