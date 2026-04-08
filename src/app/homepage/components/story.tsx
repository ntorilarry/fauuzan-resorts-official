import Image from "next/image";

const Story = () => {
  return (
    <div className="my-16">
      <div
        className="relative pt-14 pb-72 bg-black bg-cover bg-center mx-2 my-14"
        style={{
          backgroundImage:
            "linear-gradient(#1471bd70, #fff0 33%), url(https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a3de47b29408fb673d646d_Faena%20copy.webp)",
          backgroundPosition: "0 0, 50% 70%",
          backgroundSize: "auto, cover",
        }}
      >
        <div className="relative">
          <div className="px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-white font-semibold uppercase">
                Create Your{" "}
                <span className="italic text-[#d6ac63]">Unforgettable </span> Experience
              </h1>

              <a href="/contact-us" className="inline-block bg-[#d6ac63] mt-8 text-white  hover:bg-[#d6ac63]/25  px-12 py-4 text-sm uppercase font-medium transition-colors ">
                INQUIRE NOW
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 mx-auto sm:px-6 lg:px-24 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16  gap-y-12">
          <div className="">
            <Image
              className="w-full h-full object-cover"
              src="https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/69a5f24465ced5f95675b27e_Screenshot%202026-03-02%20at%203.24.40%E2%80%AFPM-p-800.png"
              alt=""
              width={1000}
              height={600}
            />
          </div>

          <div className="">
            <div className="max-w-lg mx-auto lg:max-w-none">
              <h2 className="text-3xl flex justify-center text-gray-900 sm:text-4xl lg:text-5xl">
                Where Luxury Becomes
              </h2>
              <h2 className="text-3xl  text-gray-900 sm:text-4xl lg:text-5xl italic text-center">
                A Destination
              </h2>

              <blockquote className="mt-4 lg:mt-6">
                <p className="text-sm font-normal leading-6 text-gray-700">
                  Fauzan Shore Club is designed as a private estate destination
                  for curated luxury experiences, exclusive gatherings, and
                  premium event programming. From multi-day wedding weekends and
                  corporate retreats to brand activations and wellness events,
                  every space has been crafted for elevated engagement.
                  <br />
                  <br />
                 <span className="italic font-semibold">Hosting at Fauzan Shore Club</span> means offering your guests
                  an experience that reshapes expectations, elevates every moment,
                  and leaves a lasting impression.
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;
