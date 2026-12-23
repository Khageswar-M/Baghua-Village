
export const navigationItems = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Village",
    path: "/village",
    children: [
      {
        label: "About Village",
        path: "/village/about",
      },
      {
        label: "Gallery",
        path: "/village/gallery",
      },
      {
        label: "History",
        path: "/village/history",
      },
    ],
  },
  {
    label: "Events",
    path: "/events",
  },
  {
    label: "Puja",
    path: "/puja",
    children: [
      {
        label: "Durga Puja",
        path: "/puja/durga-puja",
      },
      {
        label: "Ganesh Puja",
        path: "/puja/ganesh-puja",
      },
      {
        label: "Dola Purnima",
        path: "/puja/dola-purnima",
      },
    ],
  },
  {
    label: "Notices",
    path: "/notices",
  },
  {
    label: "People",
    path: "/people",
  },
];
