import type { Route } from "./+types/home";
import Navbar from "../../components/Navbar";
import Button from "../../components/UI/Button"
import {ArrowRightIcon, ArrowUpRight, Clock} from "lucide-react";
import {Layers} from "lucide-react";


export function meta({} : Route.MetaArgs) {
    return [
        {title: "New React Router App"},
        { name: "description", content: "Welcome to React Router App!" },


    ];
}
export default function Home() {
    return(
        <div className="home">
            <Navbar/>
            <section className="hero flex flex-col items-center justify-center text-center py-20">

                <div className="announce flex items-center gap-2 justify-center mt-10">
                    <div className="dot">
                        <div className="pulse"></div>
                    </div>
                    <p className="text-sm">Introducing Archify 2.0</p>
                </div>

                {/* Heading */}
                <h1 className="text-4xl md:text-5xl font-bold mt-6 max-w-3xl">
                    Build beautiful spaces at the speed of thought with Archify
                </h1>

                {/* Paragraph */}
                <p className="subtitle text-lg md:text-xl mt-6 max-w-2xl text-gray-600 leading-relaxed">
                    Archify is an AI-first design environment that helps you visualize,
                    render, and ship architecture projects faster than ever.
                </p>

                {/* Button */}
                <div className="actions mt-8 flex items-center justify-center gap-4">
                    <a
                        href="#upload"
                        className="flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600"
                    >
                        Start Building
                        <ArrowRightIcon className="w-4 h-4" />
                    </a>
                    <Button variant="outline" size="lg" className="demo">
                        Watch Demo
                    </Button>

                </div>

                <div className="relative mt-16 flex justify-center items-center">

                  <div className="absolute w-[605px] h-[300px] rounded-2xl border  overflow-hidden bg-gray-200 ">

                      <div className="absolute inset-0 bg-[linear-gradient(#dcdcdc_1px,transparent_1px), linear-gradient(90deg,#dcdcdc_1px, transparent_1px)]
                      bg-[osize:40px_40px] opacity-60"></div>

                      <div className="absolute inset-0 bg-[repeating-lineary-gradient(90deg,
                      rgba(0,0,0,0.15) 0px,
                      rgba(0,0,0,0.15) 1px,
                      transparent 1px,
                      transparenr 40px
                      )]"></div>
                  </div>

                    <div className="relative z-10 p-6 rounded-2xl border shadow-sm bg-white text-center ">

                        <div className="flex flex-col items-center gap-2">
                            <Layers className="w-6 h-6 text-gray-500"/>

                            <h3 className="text-lg font-semibold">Upload your floor plan</h3>
                            <p className="text-gray-500 text-sm">Supports JPG,PNG,Formats upto 10MB</p>


                        </div>
                        <p className="mt-4 text-orange-500 cursor-pointer">Upload images</p>

                    </div>

                </div>

            </section>

            <section className="projects">
                <div className="section-inner">
                    <div className="Section-head">
                        <div className="copy">
                            <h2 className="flex item-center justify-center gap-2">Projects</h2>
                            <p className="flex item-center justify-center">Your latest work and shared community projects,all in one place.</p>
                        </div>
                    </div>
                    <div className="project-grid flex justify-center mt-10">
                        <div className="project-card group w-full max-w-5xl">


                            <div className="preview relative overflow-hidden rounded-t-2xl  w-full bg-gray-200 flex items-center justify-center">

                                <img

                                        src="https://www.99acres.com/microsite/wp-content/blogs.dir/6161/files/2022/12/3D-floor-plan.jpg?1689856441"
                                        alt="Project"
                                        className="w-full h-auto object-cover"


                                        />





                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20 opacity-0 group-hover:opacity-100 transition"></div>
                                <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                                    Community
                                </div>

                            </div>


                            <div className="bg-white rounded-b-2xl shadow-md p-6 flex items-center justify-between">

                                <div>
                                    <h3 className="text-lg font-semibold">Project Manhattan</h3>

                                    <div className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                                        <Clock size={12} />
                                        <span>
            {new Date('2027-01-01').toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
            })}
          </span>
                                        <span>· By Neha Upadhyay</span>
                                    </div>
                                </div>

                                <div className="text-gray-500 group-hover:translate-x-1 transition">
                                    <ArrowUpRight size={18} />
                                </div>

                            </div>

                        </div>
                    </div>


                </div>

            </section>
        </div>
    );
}