import bulkAppImage from "../assets/portfolio9.png";
import otpAppImage from "../assets/portfolio10.jpg";

const apps = [
  {
    name: "WhatsApp Bulk Messaging App",
    description:
      "A powerful application to run WhatsApp campaigns, send bulk messages, and track performance with ease.",
    features: [
      "Bulk WhatsApp campaigns",
      "Personalized messaging",
      "Delivery & read tracking",
      "Campaign analytics dashboard",
    ],
    image: bulkAppImage,
  },
  {
    name: "WhatsApp OTP Sender",
    description:
      "A secure and fast WhatsApp OTP delivery system to authenticate users and boost trust in your business.",
    features: [
      "Instant OTP delivery",
      "High delivery rate",
      "Secure & reliable",
      "Easy API integration",
    ],
    image: otpAppImage,
  },
];

const BulkMessagingSection = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
          Our <span className="text-indigo-600">WhatsApp Solutions</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          Explore our cutting-edge WhatsApp-based applications built to make
          customer communication seamless, scalable, and effective.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {apps.map(({ name, description, features, image }) => (
            <div
              key={name}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 p-6 text-left"
            >
              <img
                src={image}
                alt={name}
                className="h-40 w-full object-cover rounded-lg mb-4"
                loading="lazy"
              />
              <h3 className="text-xl font-bold text-indigo-700 mb-2">{name}</h3>
              <p className="text-gray-600 mb-4">{description}</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
                {features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              {/* <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                Learn More
              </button> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BulkMessagingSection;
