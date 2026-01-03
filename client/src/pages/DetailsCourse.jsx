import React from "react";
import back_for_details from "../assets/Courses/back_for_details.png";
import image6 from "../assets/Courses/image6.png";
import { HiCheckCircle } from "react-icons/hi";
import { IoCloudDownloadOutline } from "react-icons/io5";
import { SlScreenDesktop } from "react-icons/sl";
import { LuPin } from "react-icons/lu";
import { useState } from "react";
import { FaAngular } from "react-icons/fa";
import { HiChevronDown, HiChevronUp } from "react-icons/hi";
import row_poi from "../assets/Courses/row_poi.png";
import Frame from "../assets/Courses/Frame.png";
import Ellipse from "../assets/Courses/Ellipse 51.png";
import Rectangledetailscourse from "../assets/Courses/Rectangledetailscourse.png";
import circle_cou from "../assets/Courses/circle_cou.png";
import aboutImg2 from "../assets/aboutus2.png";
import aboutImg3 from "../assets/aboutus3.png";
import aboutImg4 from "../assets/aboutus4.png";
import aboutImg5 from "../assets/aboutus5.png";
import aboutImg6 from "../assets/aboutus6.png";
import aboutImg7 from "../assets/aboutus7.png";
import aboutImg8 from "../assets/aboutus8.png";
import aboutImg9 from "../assets/aboutus9.png";
import aboutImg10 from "../assets/aboutus10.png";





export default function AboutUs() {


    const projects = [
        {
            title: "Angular Hello World Project",
            description: "Hello, World offers a tremendous opportunity to hone your skills if you are just starting with Angular and Typescript.",
        },
        {
            title: "Angular Bare Bones project",
            description: "",
        },
        {
            title: "Data Binding In Forms",
            description: "",
        },
        {
            title: "Angular Projects On Local Storage",
            description: "",
        },
        {
            title: "AngularJS In Patterns",
            description: "",
        },
        {
            title: "NGRX Libraries",
            description: "",
        },
        {
            title: "Data Binding In Forms",
            description: "",
        },
        {
            title: "Admin Panel Framework",
            description: "",
        },
    ];






    const [openIndex, setOpenIndex] = useState(null);

    const items = [
        { title: "01 HTML", content: "Learn the structure of web pages, tags, forms, and semantic elements." },
        { title: "02 CSS", content: "Style your HTML with colors, layouts, Flexbox, Grid, and responsive design." },
        { title: "03 Bootstrap", content: "Use Bootstrap classes to build responsive and mobile-first websites quickly." },
        { title: "04 JavaScript", content: "Make your web pages interactive with variables, functions, DOM manipulation, and events." },
        { title: "05 DOM", content: "Learn Document Object Model to access and manipulate HTML elements dynamically." },
        { title: "06 Angular JS", content: "Introduction to AngularJS framework, data binding, controllers, and modules." },
        { title: "07 Environment", content: "Set up development environment, Node.js, npm, and code editors." },
        { title: "08 MVC Architecture", content: "Understand Model-View-Controller pattern and how it applies in AngularJS." },
        { title: "09 Directives", content: "Learn built-in directives like ng-if, ng-for, ng-show, and creating custom directives." },
        { title: "10 Modules", content: "Organize your AngularJS app using modules for better maintainability." },
        { title: "11 Dependency Injection", content: "Manage services and components efficiently using dependency injection." },
    ];


    return (
        <div className="space-y-40">

            <section
                className="relative w-full h-[835px] bg-cover bg-center flex items-center rounded-2xl overflow-hidden"
                style={{ backgroundImage: `url(${back_for_details})` }}
            >
                {/* Overlay to keep blue dark */}
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Content */}
                <div className="relative z-10 flex items-center gap-16 px-8 md:px-16 lg:px-32 w-full">

                    <img
                        src={image6}
                        alt="Angular JS"
                        className="w-[281px] h-[298px] object-contain"
                    />

                    <div className=" ml-24 md:ml-56 lg:ml-96">
                        <h2 className="text-[#FF8B36] text-5xl md:text-6xl lg:text-8xl font-black drop-shadow-2xl leading-tight">
                            <span className="whitespace-nowrap">Angular JS:</span>
                        </h2>
                        <p className="text-white mt-6 text-3xl md:text-4xl lg:text-6xl font-extrabold drop-shadow-xl">
                            <span className="whitespace-nowrap">Basic to</span> Advance Level Coding
                        </p>
                    </div>

                </div>
            </section>



            {/* Content and About Course */}
            <section
                id="about"
                className="relative w-full py-20 px-8 md:px-16 lg:px-32 flex flex-col md:flex-row items-stretch gap-10"
            >
                {/* الصورة الأولى - فوق على اليمين */}
                <img
                    src={row_poi}
                    alt="Decoration"
                    className="absolute top-4 right-8 w-24 h-24 object-contain z-10"
                />

                {/* Left: About */}
                <div className="w-full md:w-1/2 flex flex-col">
                    <h2 className="text-[#FF8B36] text-3xl font-bold mb-4">About The Course</h2>
                    <p className="text-[#191919] text-lg leading-relaxed font-semibold">
                        Angular JS is a JavaScript-based open-source <br />
                        front-end web framework for developing single-page<br />
                        applications. It was maintained mainly by Google and<br />
                        a community of individuals and corporations.
                    </p>

                    <h2 className="text-[#FF8B36] text-3xl mt-12 font-bold mb-4">Objectives</h2>
                    <ul className="text-[#191919] text-lg leading-relaxed font-semibold space-y-8">
                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Utilizing AngularJS formats adequately</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>
                                Questioning and adjusting information in various
                                <br />databases and getting to be plainly gifted with
                                <br />the API
                            </span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Quickly making perplexing structures</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Understanding two-way (proportional) information authoritative</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Presenting route usefulness in web applications</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Overseeing conditions with Injection frameworks</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Securing web applications from dangers and pernicious clients</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Building different AngularJS orders</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Organizing the web application utilizing the vigorous index structure</span>
                        </li>

                        <li className="flex items-start gap-2">
                            <HiCheckCircle className="text-green-500 mt-1 w-6 h-6 flex-shrink-0" />
                            <span>Organizing, composing, and ultimately sending the application</span>
                        </li>
                    </ul>
                </div>

                {/* Right: Content */}
                <div className="relative w-full md:w-1/2 flex flex-col space-y-4">
                    <h2 className="text-[#F98149] text-3xl font-bold mb-4">Course Content</h2>

                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="border rounded-lg p-4 cursor-pointer bg-white shadow-sm flex flex-col"
                        >
                            {/* Title + Arrow */}
                            <div
                                className="flex justify-between items-center"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <h3 className="font-semibold text-[#003F7D] text-lg">{item.title}</h3>
                                {openIndex === index ? (
                                    <HiChevronUp className="w-6 h-6 text-[#003F7D]" />
                                ) : (
                                    <HiChevronDown className="w-6 h-6 text-[#003F7D]" />
                                )}
                            </div>

                            {/* Content */}
                            {openIndex === index && (
                                <p className="mt-2 text-gray-700">{item.content}</p>
                            )}
                        </div>
                    ))}

                    {/* الصورة الثانية - تحت على اليسار، ربعها داخل في آخر item */}
                    <img
                        src={circle_cou}
                        alt="Decoration"
                        className="absolute -bottom-16 -left-8 w-32 h-32 object-contain opacity-40 z-0"
                    />
                </div>
            </section>
            <div className="w-full flex items-center my-8 px-8 md:px-16 lg:px-32 mb-8">
                <span className="text-[#F98149] font-bold text-xl">Angular JS Projects</span>
                <hr className="flex-grow border-t-2 border-[#F98149] ml-4" />
            </div>


            <section className="w-full py-20 px-8 md:px-16 lg:px-32">
                <div className="grid grid-cols-4 gap-6 auto-rows-min">
                    {projects.map((project, index) => {
                        // Card1 يغطي صفين
                        if (index === 0) {
                            return (
                                <div
                                    key={index}
                                    className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-3 row-span-2"
                                >
                                    <div className="flex items-center gap-3">
                                        <FaAngular className="text-[#DD0031] w-8 h-8" />
                                        <h3 className="font-semibold text-[#003F7D] text-lg">{project.title}</h3>
                                    </div>
                                    {project.description && (
                                        <p className="text-gray-700 text-sm leading-relaxed mt-2">{project.description}</p>
                                    )}
                                </div>
                            );
                        }

                        // Card8: تحت Card1
                        if (index === 7) {
                            return (
                                <div
                                    key={index}
                                    className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-3"
                                >
                                    <div className="flex items-center gap-3">
                                        <FaAngular className="text-[#DD0031] w-8 h-8" />
                                        <h3 className="font-semibold text-[#003F7D] text-lg">{project.title}</h3>
                                    </div>
                                    {project.description && (
                                        <p className="text-gray-700 text-sm leading-relaxed mt-2">{project.description}</p>
                                    )}
                                </div>
                            );
                        }

                        // باقي الكروت
                        return (
                            <div
                                key={index}
                                className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-3"
                            >
                                <div className="flex items-center gap-3">
                                    <FaAngular className="text-[#DD0031] w-8 h-8" />
                                    <h3 className="font-semibold text-[#003F7D] text-lg">{project.title}</h3>
                                </div>
                                {project.description && (
                                    <p className="text-gray-700 text-sm leading-relaxed mt-2">{project.description}</p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>
            <section className="w-full px-8 md:px-16 lg:px-32 mt-4">
                <div
                    className="w-full h-[339px] rounded-[46px] bg-cover bg-center flex items-center"
                    style={{
                        backgroundImage: `url(${Rectangledetailscourse})`,
                        mixBlendMode: "multiply",
                    }}
                >
                    {/* محتوى داخلي */}
                    <div className="w-full flex justify-between items-center px-12">

                        {/* اليسار: النص */}
                        <div className="max-w-[800px]">
                            <h2 className="text-white text-4xl md:text-5xl font-semibold leading-tight">
                                Wanna check more <br />
                                about the course?
                            </h2>
                        </div>

                        {/* اليمين: الأزرار */}
                        <div className="flex flex-col items-end gap-6">
                            {/* Action Buttons */}
                            <div className="flex justify-center gap-3 mb-4">
                                <button className="flex items-center gap-2 border-2 border-orange-500 px-3 py-2 rounded-2xl text-black text-sm hover:bg-orange-100 transition whitespace-nowrap">
                                    <SlScreenDesktop className="text-orange-500 w-4 h-4" />
                                    Live Demo
                                </button>

                                <button onClick={() => navigate("/details-course")}
                                    className="flex items-center gap-2 border-2 border-orange-500 px-3 py-2 rounded-2xl text-black text-sm hover:bg-orange-100 transition whitespace-nowrap">
                                    <LuPin className="text-orange-500 w-4 h-4" />
                                    Enroll Now
                                </button>
                            </div>

                            {/* Download Curriculum Button */}
                            <div className="flex justify-center">
                                <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-3xl font-medium text-sm transition shadow-md">
                                    <IoCloudDownloadOutline className="w-4 h-4" />
                                    Download Curriculum
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            <div className="w-full flex items-center my-8 px-8 md:px-16 lg:px-32 mb-8">
                <span className="text-[#F98149] font-bold text-xl">Tools & Platforms</span>
                <hr className="flex-grow border-t-2 border-[#F98149] ml-4" />
            </div>

            <section className="w-full py-16 px-8 md:px-16 lg:px-32">
                <div className="flex justify-between items-center gap-6">

                    {[1, 2, 3, 4, 5, 6].map((_, index) => (
                        <div
                            key={index}
                            className="w-[216px] h-[216px] bg-contain bg-no-repeat bg-center rounded-full flex items-center justify-center"
                            style={{ backgroundImage: `url(${Ellipse})` }}
                        >
                            <img
                                src={Frame}
                                alt=""
                                className="w-[139px] h-[55px] object-contain"
                            />
                        </div>
                    ))}

                </div>
            </section>









        </div>
    );
}