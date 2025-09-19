import React, { JSX } from "react";

export default function Services(): JSX.Element {


    const services = [
        {
            title: "Photography",
            context: "Portraits, landscapes, events, and lifestyle photography capturing natural moments and creative compositions tailored to your vision."
        },
        {
            title: "Cinematography",
            context: "Cinematography and event coverage, focusing on storytelling and preserving memories through artistic and traditional styles."
        },
        {
            title: "Designing",
            context: "Custom-designed photo books, albums, and digital layouts crafted to showcase your images beautifully and uniquely."
        },
        {
            title: "Post-production",
            context: "Professional editing, color correction, retouching, and enhancement services for photos and videos to achieve a polished, cinematic finish."
        }
    ]

    return (
        <section className='flex flex-col sm:flex-row mx-auto'>

            <div className="flex flex-col  gap-4 px-4 mx-auto  font-marcellus ">
                {
                    services.map((service, index) => (
                        <div key={index} className='p-4 cursor-pointer  bg-white shadow-md transtion-transform transition-colors duration-300 hover:scale-103 hover:border-red-300 hover:border-2 rounded-md '>
                            <h3 className="font-bold mb-4 text-lg sm:text-xl ">{service.title}</h3>
                            <p className=' block '>{service.context}</p>
                        </div>
                    ))
                }
            </div>
        </section>

    );
}
