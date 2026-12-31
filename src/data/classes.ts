export interface ClassSession {
  type: "Strength & Balance" | "Tai Chi";
  shortType: "S&B" | "Tai Chi";
  location: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  time: string;
  price: string;
  includesRefreshments?: boolean;
}

export interface ClassDayGroup {
  day: ClassSession["day"];
  sessions: ClassSession[];
}

// Facts sourced directly from public/latest-class-info.pdf
export const classScheduleByDay: ClassDayGroup[] = [
  {
    day: "Monday",
    sessions: [
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Berrington Court, Kidderminster",
        day: "Monday",
        time: "10–11am",
        price: "£5",
      },
      {
        type: "Tai Chi",
        shortType: "Tai Chi",
        location: "Berrington Court, Kidderminster",
        day: "Monday",
        time: "11:15am–12:15pm",
        price: "£5",
      },
      {
        type: "Tai Chi",
        shortType: "Tai Chi",
        location: "Adams House, Kidderminster",
        day: "Monday",
        time: "1–2pm",
        price: "£5",
      },
    ],
  },
  {
    day: "Tuesday",
    sessions: [
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Carter Court, Kidderminster",
        day: "Tuesday",
        time: "9:30–10:30am",
        price: "£5",
        includesRefreshments: true,
      },
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Hume St Medical, Kidderminster",
        day: "Tuesday",
        time: "11:15am–12:15pm",
        price: "£5",
      },
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Blakedown Parish Rooms",
        day: "Tuesday",
        time: "2:30–3:30pm",
        price: "£5",
        includesRefreshments: true,
      },
    ],
  },
  {
    day: "Wednesday",
    sessions: [
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Stourport Sports Centre",
        day: "Wednesday",
        time: "10:30–11:30am",
        price: "£5",
      },
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Holy Innocence, Foley Park",
        day: "Wednesday",
        time: "1:30–2:30pm",
        price: "£5",
      },
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Holy Innocence, Foley Park",
        day: "Wednesday",
        time: "3–4pm",
        price: "£5",
      },
    ],
  },
  {
    day: "Thursday",
    sessions: [
      {
        type: "Tai Chi",
        shortType: "Tai Chi",
        location: "Drumart House, Cookley",
        day: "Thursday",
        time: "11:30am–12:30pm",
        price: "£5",
      },
    ],
  },
  {
    day: "Friday",
    sessions: [
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Berrington Court, Kidderminster",
        day: "Friday",
        time: "10–11am",
        price: "£5",
      },
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Purcell House, Kidderminster",
        day: "Friday",
        time: "11:30am–12:30pm",
        price: "£5",
      },
      {
        type: "Strength & Balance",
        shortType: "S&B",
        location: "Arch Hill Court, Kidderminster",
        day: "Friday",
        time: "2:15–3:15pm",
        price: "£5",
        includesRefreshments: true,
      },
    ],
  },
];
