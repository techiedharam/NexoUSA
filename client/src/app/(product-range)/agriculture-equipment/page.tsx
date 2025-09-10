"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const products = [
  {
    id: 1,
    name: "Agricultural Guard (Forged)",
    partNumber: "118344",
    description: "Our high-quality forged agricultural guard is designed for durability and precision, ensuring efficient performance during harvesting operations.",
    specifications: {
      "Total Length": "170.5 mm",
      "Width": "150.5 mm", 
      "Square Hole Size": "12.5 mm",
      "Hole-to-Hole Center Distance": "76.2 mm",
      "Slot Width": "5 mm",
      "Material": "EN8D (High Strength Steel)"
    },
    applications: [
      "Compatible with MacDon machinery",
      "Ideal for use in combine harvesters", 
      "Specifically designed for harvesting operations"
    ],
    features: [
      "Made from premium EN8D material for strength and long service life",
      "Precision-forged for perfect fit and reliable performance",
      "Designed to handle tough field conditions"
    ],
    images: [
      "/assets/agricultureProducts/prod1/p1.1.png",
      "/assets/agricultureProducts/prod1/p1.2.png",
      "/assets/agricultureProducts/prod1/p1.3.png",
      "/assets/agricultureProducts/prod1/p1.4.png",
      "/assets/agricultureProducts/prod1/p1.5.png",
      "/assets/agricultureProducts/prod1/p1.6.png",
      "/assets/agricultureProducts/prod1/p1.7.png",
      "/assets/agricultureProducts/prod1/p1.8.png",
      "/assets/agricultureProducts/prod1/p1.9.png"
    ]
  },
  {
    id: 2,
    name: "Agricultural Guard (Forged)",
    partNumber: "BU215A",
    description: "The BU215A forged agricultural guard is engineered for strength and precision, delivering excellent performance and durability in demanding field conditions.",
    specifications: {
      "Total Length": "175.5 mm",
      "Total Width": "150.5 mm",
      "Square Hole Size": "12.5 mm",
      "Hole-to-Hole Center Distance": "76.2 mm",
      "Slot Width": "5 mm",
      "Material": "EN8D (High-Strength Steel)"
    },
    applications: [
      "Compatible with Gomselmash machinery",
      "Suitable for use in combine harvesters",
      "Ideal for harvesting operations"
    ],
    features: [
      "Manufactured from EN8D for superior strength and wear resistance",
      "Forged construction ensures long-lasting durability",
      "Designed to withstand heavy-duty harvesting conditions"
    ],
    images: [
      "/assets/agricultureProducts/prod2/p2.1.png",
      "/assets/agricultureProducts/prod2/p2.2.png",
      "/assets/agricultureProducts/prod2/p2.3.png",
      "/assets/agricultureProducts/prod2/p2.4.png",
      "/assets/agricultureProducts/prod2/p2.5.png",
      "/assets/agricultureProducts/prod2/p2.6.png",
      "/assets/agricultureProducts/prod2/p2.7.png"
    ]
  },
  {
    id: 3,
    name: "Agricultural Guard (Forged)",
    partNumber: "1307299C1",
    description: "The 1307299C1 forged agricultural guard is built for precision and durability, ensuring smooth and efficient harvesting operations. Its high-strength material and induction-hardened design make it ideal for heavy-duty applications in the field.",
    specifications: {
      "Total Length": "167 mm",
      "Width": "103.5 mm",
      "Square Hole Size": "12.5 mm",
      "Hole-to-Hole Center Distance": "76.2 mm",
      "Slot Width": "5 mm",
      "Material": "EN8D (High Strength Steel)"
    },
    applications: [
      "Compatible with John Deere and Case IH combine harvesters",
      "Perfect for use in harvesting equipment"
    ],
    features: [
      "High Wear Resistance: Built to last in tough field conditions",
      "Induction Hardened: Provides exceptional strength and long service life",
      "Precision Forged: Ensures perfect fit and smooth performance"
    ],
    images: [
      "/assets/agricultureProducts/prod3/p3.1.png",
      "/assets/agricultureProducts/prod3/p3.2.png",
      "/assets/agricultureProducts/prod3/p3.3.png",
      "/assets/agricultureProducts/prod3/p3.4.png",
      "/assets/agricultureProducts/prod3/p3.5.png",
      "/assets/agricultureProducts/prod3/p3.6.png",
      "/assets/agricultureProducts/prod3/p3.7.png"
    ]
  },
  {
    id: 4,
    name: "Dual Knife Guard (Forged)",
    partNumber: "H229540",
    description: "The H229540 dual knife forged guard is designed for superior strength and long-lasting performance. Built with high-quality PN8D material and double-hardened for extra durability, it ensures smooth and reliable cutting during harvesting operations.",
    specifications: {
      "Total Length": "174 mm",
      "Width": "126 mm",
      "Hole Size": "10.85 mm",
      "Hole-to-Hole Center Distance": "76.2 mm",
      "Slot Width": "5 mm",
      "Material": "PN8D (High Strength Steel)"
    },
    applications: [
      "Specifically designed for John Deere harvesting equipment",
      "Ideal for use in combine harvesters",
      "Suitable for dual knife systems"
    ],
    features: [
      "Double Hardened: Provides longer life and maximum wear resistance",
      "Dual Knife Guard: Ensures efficient cutting and reduced downtime",
      "Precision Forged: Delivers accurate fit and consistent performance"
    ],
    images: [
      "/assets/agricultureProducts/prod4/p4.1.png",
      "/assets/agricultureProducts/prod4/p4.2.png",
      "/assets/agricultureProducts/prod4/p4.3.png",
      "/assets/agricultureProducts/prod4/p4.4.png",
      "/assets/agricultureProducts/prod4/p4.5.png"
    ]
  },
  {
    id: 5,
    name: "Agricultural Guard with Blades (Forged)",
    partNumber: "3820015",
    description: "The 3820015 forged agricultural guard is designed for maximum cutting efficiency and durability. It comes pre-fitted with two high-carbon steel blades, providing excellent cutting performance and a clean cut during harvesting operations.",
    specifications: {
      "Total Length": "190 mm",
      "Width": "151 mm",
      "Hole Size": "12 mm (with tap)",
      "Hole-to-Hole Center Distance": "76.2 mm",
      "Slot Width": "4.5 mm",
      "Material": "EN8D (High Strength Steel)",
      "Blades": "2 pcs, High Carbon Steel"
    },
    applications: [
      "Designed for CLAAS harvesting machines",
      "Suitable for use in combine harvesters",
      "Ideal for heavy-duty harvesting operations"
    ],
    features: [
      "Wear-Resistant & Sturdy: Long service life in tough field conditions",
      "Clean Cutting: Ensures smooth and efficient crop harvesting",
      "Pre-Fitted Blades: Saves installation time and improves productivity"
    ],
    images: [
      "/assets/agricultureProducts/prod5/p5.1.png",
      "/assets/agricultureProducts/prod5/p5.2.png",
      "/assets/agricultureProducts/prod5/p5.3.png",
      "/assets/agricultureProducts/prod5/p5.4.png",
      "/assets/agricultureProducts/prod5/p5.5.png",
      "/assets/agricultureProducts/prod5/p5.6.png"
    ]
  }
];

const AgricultureEquipment = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const handleWhatsAppEnquiry = (productName: string) => {
    const message = `Hi, I'm interested in ${productName}. Can you provide more details about pricing and availability?`;
    const whatsappUrl = `https://wa.me/15028897313?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmailEnquiry = (productName: string) => {
    const subject = `Enquiry for ${productName}`;
    const body = `Hi,\n\nI'm interested in ${productName}.\n\nPlease provide more details about:\n- Pricing\n- Availability\n- Technical specifications\n- Delivery options\n\nThank you.`;
    const mailtoUrl = `mailto:ice_air@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, '_blank');
  };

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-gray-50 to-gray-100">
             {/* Enhanced Header */}
       <div className="bg-gray-800 text-white shadow-lg">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
           <div className="text-center">
             <h1 className="text-4xl font-bold mb-3">Agriculture Equipment</h1>
             <p className="text-gray-300 text-lg">Professional farming solutions for modern agriculture</p>
             <div className="mt-4 flex justify-center space-x-4">
               <div className="flex items-center text-gray-300">
                 <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                 </svg>
                 Premium Quality
               </div>
               <div className="flex items-center text-gray-300">
                 <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                 </svg>
                 Expert Support
               </div>
               <div className="flex items-center text-gray-300">
                 <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                 </svg>
                 Fast Delivery
               </div>
             </div>
           </div>
         </div>
       </div>

             {/* Professional Product Showcase */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
         {products.map((product, index) => (
           <div key={product.id} className={`mb-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
             <div className="lg:flex lg:items-start lg:gap-8">
               {/* Professional Product Images */}
               <div className={`lg:w-1/2 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                 <div className="relative">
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
                           <div className="relative w-full h-full flex items-center justify-center p-4">
                             <Image
                               src={image}
                               alt={`${product.name} - Image ${imgIndex + 1}`}
                               width={600}
                               height={500}
                               className="max-w-full max-h-full object-contain"
                               style={{ objectPosition: 'center' }}
                             />
                           </div>
                         </div>
                       </SwiperSlide>
                     ))}
                   </Swiper>
                 </div>
               </div>

                {/* Professional Product Content */}
                <div className={`lg:w-1/2 mt-6 lg:mt-0 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="bg-white p-4 rounded-2xl shadow-lg h-full flex flex-col border border-gray-100">
                   <div className="mb-4">
                      <div className="mb-3">
                        <h2 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h2>
                                                                                               {product.partNumber && (
                            <div className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md border-2 border-purple-700">
                              Part Number: #{product.partNumber}
                            </div>
                          )}
                      </div>
                     <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
                   </div>

                    {/* Enhanced Specifications */}
                   {product.specifications && (
                     <div className="mb-4">
                                                                                             <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                           <svg className="w-4 h-4 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                             <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                           </svg>
                           Specifications
                         </h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                         {Object.entries(product.specifications).map(([key, value]) => (
                           <div key={key} className="flex justify-between items-center py-1.5 px-2 bg-gray-50 rounded border border-gray-200">
                             <span className="text-gray-700 font-medium text-xs">{key}:</span>
                             <span className="text-gray-900 font-semibold text-xs">{value}</span>
                           </div>
                         ))}
                       </div>
                     </div>
                   )}

                    {/* Applications */}
                    {product.applications && (
                                            <div className="mb-4">
                         <h3 className="text-base font-semibold text-gray-900 mb-2">Applications</h3>
                         <ul className="space-y-1">
                                                       {product.applications.map((application, appIndex) => (
                              <li key={appIndex} className="flex items-center text-gray-700 text-xs">
                                <svg className="w-3 h-3 text-blue-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                {application}
                              </li>
                            ))}
                         </ul>
                       </div>
                    )}

                                                                           {/* Features */}
                                        <div className="mb-4">
                       <h3 className="text-base font-semibold text-gray-900 mb-2">Key Features</h3>
                       <ul className="space-y-1">
                                                   {product.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center text-gray-700 text-xs">
                              <svg className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                       </ul>
                     </div>

                                     {/* Stock Status */}
                   <div className="mb-4">
                     <div className="flex items-center justify-between">
                                               <div className="text-xs text-gray-500">
                          <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">In Stock</span>
                        </div>
                     </div>
                   </div>

                                                                           {/* Action Buttons */}
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row gap-3">
                                                 <button
                           onClick={() => handleWhatsAppEnquiry(product.name)}
                           className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center text-sm"
                         >
                           <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                             <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                           </svg>
                           Enquire on WhatsApp
                         </button>
                         <button
                           onClick={() => handleEmailEnquiry(product.name)}
                           className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center text-sm"
                         >
                           <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                             <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                             <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                           </svg>
                           Enquire via Email
                         </button>
                      </div>
                                             <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm">
                         <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                           <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                         </svg>
                         Download Brochure
                       </button>
                    </div>

                  

                  
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Product Navigation */}
      <div className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">All Products</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {products.map((product, index) => (
              <div
                key={product.id}
                onClick={() => {
                  const element = document.getElementById(`product-${product.id}`);
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="cursor-pointer group"
              >
                <div className="bg-gray-100 rounded-lg p-4 hover:bg-gray-200 transition-colors">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={200}
                    height={150}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                    unoptimized
                  />
                  <h4 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                    {product.name}
                  </h4>
                  {product.partNumber && (
                    <p className="text-sm text-gray-500">Part: {product.partNumber}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .product-swiper .swiper-button-next,
        .product-swiper .swiper-button-prev {
          color: #10b981;
          background: rgba(255, 255, 255, 0.9);
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }
        
        .product-swiper .swiper-pagination-bullet {
          background: #10b981;
        }
        
        .product-swiper .swiper-pagination-bullet-active {
          background: #10b981;
        }
      `}</style>
    </div>
  );
};

export default AgricultureEquipment;