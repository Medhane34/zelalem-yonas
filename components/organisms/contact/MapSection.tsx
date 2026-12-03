// components/organisms/contact/MapSection.tsx
"use client";

export const MapSection = () => {
  const officeLocation = {
    address: "123 Legal Avenue, Suite 500, Law District, City, State 12345",
    // Replace with your actual Google Maps embed URL
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9503398796587!2d-74.00601528459418!3d40.71277597932672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a315c877ba9%3A0x3d7becb83c6c6c1e!2s123%20Legal%20Ave%2C%20New%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1234567890"
  };

  return (
    <section className="w-full bg-white dark:bg-gray-900">
      {/* Section Header */}
      {/* <div className="container mx-auto px-4 py-12">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Find Our Office
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Conveniently located in the heart of the legal district with easy access 
            and ample parking for our clients.
          </p>
        </div>
      </div> */}

      {/* Full Width Map Container */}
      <div className="w-full">
        <div className="w-full h-96 md:h-[500px] lg:h-[600px] relative">
          <iframe
            src={officeLocation.embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Zelalem & Yonas Law Office Location"
            className="absolute inset-0"
          />
        </div>
      </div>
    </section>
  );
};