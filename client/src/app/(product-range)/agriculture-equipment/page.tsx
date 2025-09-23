"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { products } from "@/utils/ProductList";

const AgricultureEquipment = () => {
  const [activeProduct, setActiveProduct] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const handleWhatsAppEnquiry = (productName: string) => {
    const message = `Hi, I'm interested in ${productName}. Can you provide more details about pricing and availability?`;
    const whatsappUrl = `https://wa.me/15028897313?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleEmailEnquiry = (productName: string) => {
    const subject = `Enquiry for ${productName}`;
    const body = `Hi,\n\nI'm interested in ${productName}.\n\nPlease provide more details about:\n- Pricing\n- Availability\n- Technical specifications\n- Delivery options\n\nThank you.`;
    const mailtoUrl = `mailto:ice_air@hotmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, "_blank");
  };

  // 🔍 Filtered products
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.partNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gray-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <h1 className="text-4xl font-bold mb-3">Agriculture Equipment</h1>
          <p className="text-gray-300 text-lg">
            Professional farming solutions for modern agriculture
          </p>
        </div>
      </div>

      {/* 🔍 Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <input
          type="text"
          placeholder="Search by product name, part number, or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Product Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div
              key={product.id}
              id={`product-${product.id}`}
              className={`mb-16 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="lg:flex lg:items-start lg:gap-8">
                {/* Product Images */}
                <div
                  className={`lg:w-1/2 ${
                    index % 2 === 1 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    className="product-swiper rounded-2xl overflow-hidden shadow-lg"
                  >
                    {product.images.map((image, imgIndex) => (
                      <SwiperSlide key={imgIndex}>
                        <div className="relative h-80 lg:h-[500px] flex items-center justify-center bg-white">
                          <Image
                            src={image}
                            alt={`${product.name} - Image ${imgIndex + 1}`}
                            width={600}
                            height={500}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Product Info */}
                <div
                  className={`lg:w-1/2 mt-6 lg:mt-0 ${
                    index % 2 === 1 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                      {product.name}
                    </h2>
                    {product.partNumber && (
                      <p className="text-sm text-gray-600 mb-3">
                        Part Number:{" "}
                        <span className="font-semibold text-green-700">
                          {product.partNumber}
                        </span>
                      </p>
                    )}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => handleWhatsAppEnquiry(product.name)}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg text-sm"
                      >
                        WhatsApp
                      </button>
                      <button
                        onClick={() => handleEmailEnquiry(product.name)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-sm"
                      >
                        Email
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 py-10">
            No products found matching your search.
          </p>
        )}
      </div>
    </div>
  );
};

export default AgricultureEquipment;
