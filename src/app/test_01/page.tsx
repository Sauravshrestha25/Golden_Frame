"use client"
import React, { JSX } from "react";
import Counter from "@/components/Counter";
import Services from "@/components/Services";

export default function test01(): JSX.Element {
    return (
        <div className='bg-gray-300'>
            <div className=" sm:max-w-6xl mx-auto  p-4 flex flex-col justify-center items-center sm:flex-row  ">
                <div className=" grid grid-cols-2 items-center justify-center   gap-20 pl-30 ">
                    <div className="">
                        <div className="text-6xl">
                            <Counter end={20} duration={500} suffix={"+"} />
                        </div>
                        <p className="text-xl">CITIES TRAVELLED</p>
                    </div>
                    <div className="">
                        <div className="text-6xl">
                            <Counter end={100} duration={800} suffix={"+"} />
                        </div>
                        <div className="text-xl">HAPPY COUPLES</div>
                    </div>
                    <div className="">
                        <div className="text-6xl">
                            <Counter end={1} duration={100} suffix={"M+"} />
                        </div>
                        <p className="text-xl">PHOTOS DELIVERED</p>
                    </div>
                    <div className="">
                        <div className="text-6xl">
                            <Counter end={45} duration={600} suffix={"+"} />
                        </div>
                        <p className="text-xl">VIDEOS PRODUCED</p>
                    </div>
                </div>
                <div className="">
                    {" "}
                    <Services />
                </div>
            </div>
        </div>
    )
}