import React from "react";
import Marsbg from "../../images/mars-bg.webp";
import Spon from "../../Assets/MarsColonyUBC26-27SponsorshipGuide.pdf";
import Contacts from "../Extras/Contacts";
import CustomButton from "../Extras/CustomButton.js";
import SponsorsSlider from "./SponsorsSlider";

function Sponserships() {
  return (
    <>
      <div className="containerr">
        <img src={Marsbg} alt="" className="h-[400px] w-full mt-16 stretch" />

        <div className="centered text-6xl">Our Sponsors</div>
      </div>
      <div className="mt-6"> 
        <SponsorsSlider />  
      </div>
      <div className="justify-center" style={{ marginLeft: "18vw" }}>
        <h3
          className="mt-8 text-start font-medium w-9/12"
          style={{ color: "#a83939" }}
        >
          We've partnered with
          <span style={{ color: "#ffc400" }}> Awesome Organizations</span>
        </h3>
        <p className="text-start w-9/12">
          Thank you! We rely heavily on the support to industry and community
          partners like all those listed on this page. Their generosity has
          allowed us to achieve more that any of us thought possible.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 px-3 mb-10">
        <CustomButton
          text={"Sponsorship Guide"}
          color={"red"}
          target_link={Spon}
          className="!w-[200px]"
        />
        <CustomButton
          text={"Sponsor us now"}
          color={"red"}
          target_link={
            "https://donate.give.ubc.ca/page/80953/donate/1?transaction.dirgift=UBC+Mars+Colony%20G2316"
          }
          className="!w-[200px]"
        />
      </div>

      <div className="contact-us">
        <Contacts bgcolor={"red-footer"} />
      </div>

      <div
        className="text-center p-3 text-white"
        style={{ backgroundColor: "#28282B" }}
      >
        © 2023 Copyright: UBCmarscolony.com
      </div>
    </>
  );
}
export default Sponserships;
