import React, { useEffect, useState } from "react";
import sedraImage from "../../assets/seedraImage.png";
import { FaFire } from "react-icons/fa";
import leaf from "../../assets/leafcopy.png";
import collectLeaf from "../../assets/collectLeaf copy.png";
import leafAll from "../../assets/leafAll.svg";
import { API } from "../../API/api";
import Homecard from "./homeCard/Homecard";
const Home = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    API.get("/products").then((res) => setData(res.data.products));
  }, []);
  const ourProductsButtons =
    "flex items-center gap-3 justify-center border-2 border-[#EFEFEF] rounded-[8px] py-[20px] px-[32px] cursor-pointer hover:border-green-100";
  return (
    <>
      <section className="mt-8 mb-12  container px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EAF1EB] rounded-[24px] flex justify-between items-center overflow-hidden">
          <div className="p-12 ">
            <h1 className="text-[48px] max-w-[650px] font-extrabold text-[#1F2533] mb-4 leading-snug">
              SEEDRA Basil Seeds for Indoor and Outdoor Planting
            </h1>

            <p className="text-[16px] text-gray-[#1F2533] max-w-[560px] mb-6">
              Be sure of our quality - the freshest batches of this season.
              Non-GMO, Heirloom - our seeds were tested and have the best
              germination ratings. Your easy growing experience is our guarantee
            </p>

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center ">
                <FaFire className="text-red-600 w-[46px] h-[46px] mr-2" />
                <p className="text-[42px] font-bold text-[#1F2533]">$12.56</p>
              </div>

              <del className="text-[22px] text-[#70737C] line-through">
                $15.56
              </del>
            </div>

            <div className="  flex space-x-4">
              <button className="cursor-pointer bg-green-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300 shadow-md">
                Add to cart
              </button>

              <button className=" cursor-pointer bg-transparent border border-green-600 text-green-600 font-medium py-3 px-6 rounded-lg hover:bg-green-50 transition duration-300">
                Discover
              </button>
            </div>
          </div>

          <div className="relative h-full hidden lg:block z-10">
            <img
              src={collectLeaf}
              alt="Small decorative leaves collection"
              className="absolute top-4 left-[-60px] w-auto h-auto z-5 pointer-events-none"
            />

            <img
              src={sedraImage}
              alt="Seedra product packaging"
              className="w-full h-auto object-cover transform scale-110 translate-y-2 relative z-20"
            />

            <img
              src={leaf}
              alt="Decorative leaf element"
              className="absolute bottom-0 top-[270px] right-0 z-10 pointer-events-none w-52 h-auto"
            />
          </div>
        </div>
        <div className="container bg-[#FFE62E17] flex flex-col gap-2 items-center justify-center py-[30px] mt-8 rounded-[12px]">
          {" "}
          <h1 className="text-[#1F2533] text-[24px]">We sell seeds </h1>
          <p className="text-[#70737C] text-[16px]">
            that always sprout and gardening supplies which never break
          </p>
        </div>
      </section>
      <section className="container">
        <div className="flex justify-between items-center">
          <h1 className="text-[36px] text-[#1F2533]">Our products.</h1>
          <button className="text-[16px] text-[#359740] border-1 border-[#EFEFEF] rounded-[8px] py-[11px] px-[30px] cursor-pointer ">
            View all (12)
          </button>
        </div>
        <div className="flex items-center justify-between mt-[40px] ">
          <div className={ourProductsButtons}>
            <img src={leafAll} alt="" />
            <button className="text-[14px] text-[#1F2533] ">ALL</button>
          </div>
          <div className={ourProductsButtons}>
            <img src={leafAll} alt="" />
            <button className="text-[14px] text-[#1F2533] ">BUNDLES</button>
          </div>{" "}
          <div className={ourProductsButtons}>
            <img src={leafAll} alt="" />
            <button className="text-[14px] text-[#1F2533] ">HERBS</button>
          </div>{" "}
          <div className={ourProductsButtons}>
            <img src={leafAll} alt="" />
            <button className="text-[14px] text-[#1F2533] ">VEGETABLES</button>
          </div>{" "}
          <div className={ourProductsButtons}>
            <img src={leafAll} alt="" />
            <button className="text-[14px] text-[#1F2533] ">FRUITS</button>
          </div>{" "}
          <div className={ourProductsButtons}>
            <img src={leafAll} alt="" />
            <button className="text-[14px] text-[#1F2533] ">SUPPLIES</button>
          </div>{" "}
          <div className={ourProductsButtons}>
            <img src={leafAll} alt="" />
            <button className="text-[14px] text-[#1F2533] ">FLOWERS</button>
          </div>
        </div>
        <div className="container  mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {data?.slice(20, 28).map((product) => (
              <div key={product.id} className="flex justify-center">
                <Homecard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
