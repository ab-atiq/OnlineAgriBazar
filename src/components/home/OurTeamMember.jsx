import React from "react";

export default function OurTeamMember() {
  const teamMembers = [
    {
      name: "Mr. David Liam",
      role: "Farmer",
      image: "/img/team_img1.jpg",
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#",
        pinterest: "#",
      },
    },
    {
      name: "Anna Rose Greene",
      role: "Farmer",
      image: "/img/team_img2.jpg",
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#",
        pinterest: "#",
      },
    },
    {
      name: "Emma Jane Greene",
      role: "Farmer",
      image: "/img/team_img3.jpg",
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#",
        pinterest: "#",
      },
    },
  ];

  return (
    <div className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center items-center space-x-2 text-yellow-500 font-medium mb-4">
          <span className=" inline-flex items-center space-x-2 px-3 py-1 border border-gray-300 rounded-full text-yellow-600 text-sm font-medium mb-4">
            <span className="text-yellow-500 text-2xl">🌱</span>
            <span className="text-2xl">Our Team Member</span>
          </span>
        </div>

        <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-12">
          Meet Our Team of Agricultural <br className="hidden lg:inline" />{" "}
          Innovator Experts
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="relative group rounded-3xl overflow-hidden shadow-xl"
            >
              <img
                src={member.image}
                alt={`Profile of ${member.name}`}
                className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/400x400/000000/ffffff?text=User";
                }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-green-600 bg-opacity-90 text-white p-6 transition-transform duration-500">
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-sm font-medium opacity-80">{member.role}</p>
              </div>

              {/* Social media icons with hover effect */}
              <div className="absolute top-4 right-4 flex flex-col space-y-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {Object.entries(member.social).map(([key, value]) => (
                  <a
                    key={key}
                    href={value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-green-600 shadow-md hover:bg-gray-200 transition-colors"
                  >
                    {key === "facebook" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 320 512"
                        className="h-4 w-4 fill-current"
                      >
                        <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 227.46 0c-73.23 0-121.08 44.38-121.08 124.72v70.62H22.89V288h83.33v224h92.05V288z" />
                      </svg>
                    )}
                    {key === "twitter" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                        className="h-4 w-4 fill-current"
                      >
                        <path d="M459.37 151.716c.119 1.764.119 3.528.119 5.292 0 162.133-123.018 349.52-349.52 349.52-69.658 0-134.406-20.24-189.57-54.897 9.539 1.114 19.14 1.671 28.809 1.671 56.637 0 108.995-19.344 150.395-51.579-53.518-1.002-98.882-36.467-114.316-85.111 7.567.653 15.192.981 22.853.981 11.233 0 22.404-1.467 33.155-4.354-57.734-11.603-101.378-62.585-101.378-122.628 0-2.822.316-5.631.956-8.411 15.308 8.441 32.887 13.565 52.28 14.18-31.547-21.134-52.285-57.078-52.285-97.747 0-21.493 5.519-41.54 15.343-58.835 56.593 69.467 141.67 114.931 236.416 119.513-2.126-8.212-3.23-16.711-3.23-25.503 0-61.942 50.181-112.123 112.123-112.123 32.321 0 61.644 13.627 82.128 35.597 25.642-4.99 50.009-14.595 72.091-27.525-8.498 26.54-26.354 48.875-49.888 63.156 22.855-2.613 44.887-8.797 65.347-17.994-15.163 24.322-34.441 45.197-56.166 62.486z" />
                      </svg>
                    )}
                    {key === "linkedin" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 448 512"
                        className="h-4 w-4 fill-current"
                      >
                        <path d="M416 32H32C14.33 32 0 46.33 0 64v384c0 17.67 14.33 32 32 32h384c17.67 0 32-14.33 32-32V64c0-17.67-14.33-32-32-32zM128 416H64V192h64v224zm-32-256c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm288 256h-64V288c0-17.67-14.33-32-32-32-17.67 0-32 14.33-32 32v128h-64V192h64v22.8c11.33-14.4 25.6-26.4 44.8-35.2 19.2-8.8 38.4-13.2 57.6-13.2 52.8 0 96 43.2 96 96v160z" />
                      </svg>
                    )}
                    {key === "pinterest" && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 496 512"
                        className="h-4 w-4 fill-current"
                      >
                        <path d="M496 256c0 137-111 248-248 248S0 393 0 256 111 8 248 8s248 111 248 248zM172 201c-6-1-12 1-14 6-2 6 2 12 7 13 22 4 41 29 41 53 0 18-9 28-21 28-14 0-21-9-21-22 0-8 6-25 6-36 0-3-1-6-4-6-10 0-26 15-26 42 0 27 18 48 50 48 31 0 54-27 54-61 0-31-15-56-32-65zM248 448c-105.8 0-192-86.2-192-192S142.2 64 248 64s192 86.2 192 192-86.2 192-192 192zm68-208c5-1 12 1 14 6 2 6-2 12-7 13-22 4-41 29-41 53 0 18 9 28 21 28 14 0 21-9 21-22 0-8-6-25-6-36 0-3 1-6 4-6 10 0 26 15 26 42 0 27-18 48-50 48-31 0-54-27-54-61 0-31 15-56 32-65z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
