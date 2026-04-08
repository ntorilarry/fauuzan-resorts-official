const CTA = () => {
  return (
    <div
      className="relative py-36 bg-black bg-cover bg-center mx-2 my-14"
      style={{
        backgroundImage:
          "linear-gradient(#21362bb3, #21362bb3), url(https://cdn.prod.website-files.com/67a24bae4b2f487fcce5db59/67a272adef8af4e05239afa0_66b51b22120c288af3521394_faena_background.jpg)",
        backgroundPosition: "0 0, 50% 0",
        backgroundSize: "auto, cover",
      }}
    >
      <div className="relative">
        <div className="px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl">
          <div className="max-w-2xl mx-auto text-center">
            <p className="mt-5  text-lg font-semibold text-white text-opacity-70">
              THE LOCATION
            </p>
            <h1 className="mt-3 text-4xl text-white font-medium">
              A Destination Without the Distance
            </h1>
            <p className="mt-5  text-sm leading-6 font-normal text-white text-opacity-70">
              Located minutes from the Jersey Shore and within easy reach of
              New York City and Philadelphia, Fauzan Shore Club offers a rare
              destination wedding and event feel without the need for travel.
              Close to private airports and major transit routes, your guests
              arrive effortlessly to an experience that feels worlds away.
            </p>
            <a href="/contact-us" className="inline-block bg-[#d6ac63] mt-5 text-white  hover:bg-[#d6ac63]/25  px-12 py-4 text-sm uppercase font-medium transition-colors ">
              INQUIRE NOW
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CTA;
