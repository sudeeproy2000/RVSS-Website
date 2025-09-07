import { useState, useRef } from "react";
import {
  FiChevronDown,
  FiChevronUp,
  FiCheckCircle,
  FiMenu,
  FiX,
  FiShoppingCart,
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [openIndex, setOpenIndex] = useState(null); // desktop dropdown
  const [mobileOpen, setMobileOpen] = useState(false); // mobile drawer toggle
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState(null); // expanded section in mobile
  const hideTimerRef = useRef(null);

  const menuData = [
    {
      title: "Educational",
      subsections: [
        {
          heading: "Digital Learning Products",
          items: [
            {
              title: "Interective Display",
              desc: "Give a description",
              route: "/interactivedisplay",
            },
            { title: "Podiums", desc: "Give a description", route: "/podiums" },
            {
              title: "Digital Projector",
              desc: "Give a description",
              route: "/digitalprojector",
            },
            {
              title: "Interactive White Board",
              desc: "Give a description",
              route: "/interectivewhiteboard",
            },
            {
              title: "Visualiser",
              desc: "Give a description",
              route: "/visualiser",
            },
            {
              title: "Student Response System",
              desc: "Give a description",
              route: "/studentresponsesystem",
            },
          ],
        },
        {
          heading: "Digital Learning Solutions",
          items: [
            {
              title: "Digital Learning Lab",
              desc: "Give a description",
              route: "/digitallanguagelab",
            },
            {
              title: "Digital Board Solution",
              desc: "Give a description",
              route: "/digitalboardsolution",
            },
            {
              title: "Digital Teaching Solution",
              desc: "Give a description",
              route: "/digitalteachingsolution",
            },
            {
              title: "Recording and streaming Studio",
              desc: "Give a description",
              route: "/recordingandstreamingstudio",
            },
            {
              title: "Visual Classroom with LMS",
              desc: "Give a description",
              route: "/virtualclassroomwithlms",
            },
          ],
        },
        {
          heading: "Software Solutions",
          items: [
            {
              title: "Software A",
              desc: "Give a description",
              route: "/softwarea",
            },
            {
              title: "Software B",
              desc: "Give a description",
              route: "/softwareb",
            },
            {
              title: "Softeware C",
              desc: "Give a description",
              route: "/softwarec",
            },
            {
              title: "Software D",
              desc: "Give a description",
              route: "/softwared",
            },
          ],
        },
      ],
    },
    {
      title: "Security and Surveillanc",
      subsections: [
        {
          heading: "Cameras",
          items: [
            {
              title: "Network Cameras",
              desc: "Give a description",
              route: "/network-cameras",
            },
            {
              title: "PTZ Camera",
              desc: "Give a description",
              route: "/ptz-camera",
            },
            {
              title: "Panoramic Camera",
              desc: "Give a description",
              route: "/panoramic-camera",
            },
            {
              title: "Thermal Camera",
              desc: "Give a description",
              route: "/thermal-camera",
            },
          ],
        },
        {
          heading: "Mobile Surveillance",
          items: [
            {
              title: "Body worn camera",
              desc: "Give a description",
              route: "/body-worn-camera",
            },
            {
              title: "Network Video Recorder",
              desc: "Give a description",
              route: "/network-video-recorder",
            },
          ],
        },
        {
          heading: "Networking",
          items: [
            {
              title: "PoE Switch",
              desc: "Give a description",
              route: "/poe-switch",
            },
            {
              title: "SFP Switch",
              desc: "Give a description",
              route: "/sfp-switch",
            },
            {
              title: "PoE Injector",
              desc: "Give a description",
              route: "/poe-injector",
            },
            {
              title: "Industrial Switch",
              desc: "Give a description",
              route: "/industrial-switch",
            },
          ],
        },
        {
          heading: "Accessories",
          items: [
            {
              title: "PTZ Keyboard",
              desc: "Give a description",
              route: "/ptz-keyboard",
            },
            {
              title: "IR Illuminators",
              desc: "Give a description",
              route: "/ir-illuminators",
            },
            {
              title: "Hi-Fi Microphone",
              desc: "Give a description",
              route: "/hi-fi-microphone",
            },
          ],
        },
      ],
    },
    {
      title: "Displays & Conferencing",
      subsections: [
        {
          heading: "Digital Display Products",
          items: [
            {
              title: "LED Display Wall",
              desc: "Give a description",
              route: "/led-display-wall",
            },
            {
              title: "Professional Display",
              desc: "Give a description",
              route: "/professional-display",
            },
            {
              title: "Smart TV",
              desc: "Give a description",
              route: "/smart-tv",
            },
            {
              title: "Vertical Signage",
              desc: "Give a description",
              route: "/vertical-signage",
            },
            {
              title: "Information Kiosk",
              desc: "Give a description",
              route: "/information-kiosk",
            },
          ],
        },
        {
          heading: "Video Conferencing Solutions",
          items: [
            {
              title: "Video Conferencing Camera",
              desc: "Give a description",
              route: "/video-conferencing-camera",
            },
            {
              title: "Video Conferencing End-Point",
              desc: "Give a description",
              route: "/video-conferencing-end-point",
            },
            {
              title: "Video Conferencing Microphone",
              desc: "Give a description",
              route: "/video-conferencing-microphone",
            },
            {
              title: "Paperless Video Conferencing Solution",
              desc: "Give a description",
              route: "/paperless-video-conferencing-solution",
            },
          ],
        },
        {
          heading: "Digital Display Solutions",
          items: [
            {
              title: "Digital Token System",
              desc: "Give a description",
              route: "/digital-token-system",
            },
          ],
        },
      ],
    },
    {
      title: "Institutional Furniture",
      subsections: [
        {
          heading: "Seating",
          items: [
            {
              title: "Executive Chairs",
              desc: "Give a description",
              route: "/executive-chairs",
            },
            {
              title: "Cafe Chairs",
              desc: "Give a description",
              route: "/cafe-chairs",
            },
            {
              title: "Multi purpose chair",
              desc: "Give a description",
              route: "/multi-purpose-chair",
            },
            {
              title: "Training chairs",
              desc: "Give a description",
              route: "/training-chairs",
            },
          ],
        },
        {
          heading: "Education Furniture",
          items: [
            {
              title: "Classroom Furniture",
              desc: "Give a description",
              route: "/classroom-furniture",
            },
            {
              title: "Lecture Room Furniture",
              desc: "Give a description",
              route: "/lecture-room-furniture",
            },
            {
              title: "Computer Lab/Library Furniture",
              desc: "Give a description",
              route: "/computer-lab-library-urniture",
            },
            {
              title: "Hostel Furniture",
              desc: "Give a description",
              route: "/hostel-furniture",
            },
          ],
        },
        {
          heading: "Desk & Table",
          items: [
            {
              title: "Presidential Suites",
              desc: "Give a description",
              route: "/presidential-suites",
            },
            {
              title: "Premium Executive Tables",
              desc: "Give a description",
              route: "/premium-executive-tables",
            },
            {
              title: "Executive Tables",
              desc: "Give a description",
              route: "/executive-tables",
            },
            {
              title: "Conference Tables",
              desc: "Give a description",
              route: "/conference-tables",
            },
            {
              title: "Computer Desk",
              desc: "Give a description",
              route: "/computer-desk",
            },
            {
              title: "Cafe Tables",
              desc: "Give a description",
              route: "/cafe-tables",
            },
          ],
        },
        {
          heading: "Storages & Public Seating",
          items: [
            {
              title: "Steel Storages",
              desc: "Give a description",
              route: "/steel-storages",
            },
            {
              title: "Wooden Storages",
              desc: "Give a description",
              route: "/wooden-storages",
            },
            {
              title: "Auditorium Seating",
              desc: "Give a description",
              route: "/auditorium-seating",
            },
            {
              title: "Lounge Seating",
              desc: "Give a description",
              route: "/lounge-seating",
            },
            {
              title: "Coffee Tables",
              desc: "Give a description",
              route: "/coffee-tables",
            },
            {
              title: "Sofas",
              desc: "Give a description",
              route: "/sofas",
            },
          ],
        },
      ],
    },
  ];

  // === Dropdown positioning helpers ===
  const DROPDOWN_OFFSET = 120; // px offset for edge menus
  const DROPDOWN_TOP = 72; // navbar height (64px) + margin (8px)

  const getDropdownTransformX = (idx) => {
    if (idx === 0) return `translateX(calc(-50% + ${DROPDOWN_OFFSET}px))`; // Educational → shift right
    if (idx === menuData.length - 1)
      return `translateX(calc(-50% - ${DROPDOWN_OFFSET}px))`; // Institutional Furniture → shift left
    return "translateX(-50%)"; // others → center
  };

  // Desktop dropdown handlers
  const handleEnter = (index) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setOpenIndex(index);
  };

  const handleLeave = () => {
    hideTimerRef.current = setTimeout(() => {
      setOpenIndex(null);
    }, 150);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="h-16 flex items-center justify-between">
          {/* LEFT: Logo */}
          <div className="flex-shrink-0 cursor-pointer">
            <Link to="/">
              <img
                src="https://www.rvssgroup.com/assets/website/images/rvssGroup.png"
                alt="RVSS Group Logo"
                className="h-10 w-auto md:h-12"
              />
            </Link>
          </div>

          {/* CENTER: Desktop Menu */}
          <div className="hidden lg:flex flex-1 justify-center gap-8 items-center">
            {menuData.map((menu, idx) => (
              <div
                key={menu.title}
                className="relative"
                onMouseEnter={() => handleEnter(idx)}
                onMouseLeave={handleLeave}
              >
                <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition cursor-pointer">
                  {menu.title}
                  {openIndex === idx ? (
                    <FiChevronUp className="h-4 w-4" />
                  ) : (
                    <FiChevronDown className="h-4 w-4" />
                  )}
                </button>

                {/* Dropdown */}
                {openIndex === idx && (
                  <div
                    className={`fixed left-1/2 z-50 rounded-lg shadow-lg p-6
                      grid gap-6
                      ${
                        menu.subsections.length <= 3
                          ? "grid-cols-3 min-w-[700px]"
                          : "grid-cols-4 min-w-[900px]"
                      }`}
                    style={{
                      top: `${DROPDOWN_TOP}px`,
                      transform: getDropdownTransformX(idx),
                      backgroundImage:
                        "linear-gradient(174.2deg, rgba(255,244,228,1) 7.1%, rgba(240,246,238,1) 67.4%)",
                    }}
                    onMouseEnter={() => handleEnter(idx)}
                    onMouseLeave={handleLeave}
                  >
                    {menu.subsections.map((sec, sIdx) => (
                      <div key={sIdx}>
                        <h4 className="text-gray-600 font-semibold text-sm mb-3 cursor-default">
                          {sec.heading}
                        </h4>
                        <ul className="space-y-2">
                          {sec.items.map((it, itIdx) => (
                            <Link to={it.route} key={itIdx}>
                              <li className="flex items-start gap-2 p-2 rounded-md hover:bg-[#E8F2FC] cursor-pointer">
                                <FiCheckCircle className="mt-[2px] text-blue-500 flex-shrink-0" />
                                <div>
                                  <div className="text-sm font-medium">
                                    {it.title}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {it.desc}
                                  </div>
                                </div>
                              </li>
                            </Link>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT: Quote button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/request-a-quote">
              <button className="cursor-pointer bg-black text-white border border-black px-4 py-2 rounded-md flex items-center gap-1">
                Get a quote
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-gray-700 cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <FiX className="h-6 w-6" />
            ) : (
              <FiMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Top bar inside drawer */}
          <div className="flex items-center justify-between px-4 py-3 bg-white shadow">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 cursor-pointer">
                <Link to="/">
                  <img
                    src="https://www.rvssgroup.com/assets/website/images/rvssGroup.png"
                    alt="RVSS Group Logo"
                    className="h-10 w-auto md:h-12"
                  />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Close */}
              <button
                className="p-2"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* BLUE background area */}
          <div className="bg-blue-400 h-full overflow-auto">
            <div className="px-4 py-5 space-y-4">
              {menuData.map((m, idx) => {
                const expanded = mobileExpandedIndex === idx;
                return (
                  <div key={m.title}>
                    <button
                      onClick={() =>
                        setMobileExpandedIndex(expanded ? null : idx)
                      }
                      className="w-full flex items-center justify-between text-black text-lg font-medium py-3 cursor-pointer"
                    >
                      <span>{m.title}</span>
                      {expanded ? (
                        <FiChevronUp className="h-5 w-5" />
                      ) : (
                        <FiChevronDown className="h-5 w-5" />
                      )}
                    </button>

                    {expanded && (
                      <div className="mt-3">
                        <div className="bg-black rounded-lg p-4 max-h-[56vh] overflow-y-auto shadow">
                          {m.subsections.map((sec, sIdx) => (
                            <div key={sIdx} className="mb-5">
                              <h4 className="text-white font-semibold mb-2 cursor-default">
                                {sec.heading}
                              </h4>
                              <ul className="space-y-3">
                                {sec.items.map((it, itIdx) => (
                                  <li
                                    key={itIdx}
                                    className="cursor-pointer hover:bg-[#E8F2FC] rounded-md p-2"
                                  >
                                    <div className="text-blue-400 font-medium">
                                      {it.title}
                                    </div>
                                    {it.desc && (
                                      <p className="text-xs text-gray-500">
                                        {it.desc}
                                      </p>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
