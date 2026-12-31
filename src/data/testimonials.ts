export interface Testimonial {
  name: string;
  subtitle: string;
  text: string;
  rating: number;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Gail Stanhope",
    subtitle: "Class member",
    text: "The Freedom Flow Fitness class has been a turning point for my health. Following a broken hip and replacement, my mobility was limited. Today, I am back on my feet and moving well, entirely thanks to these amazing classes run by Sue, an exceptional instructor. She tailors the exercises perfectly for seniors. Keeping me Strong, Active and Moving with Ease. If you want to regain your strength and confidence, look no further!",
    rating: 5,
    image: "./images/testimonials/gail-stanhope.jpg",
  },
  {
    name: "Sue McAvilley",
    subtitle: "Class member",
    text: "I joined Sue's classes following a fall which resulted in complicated surgery to fix a fractured femur. When I joined the classes I was using a walking stick as both my mobility and confidence in walking were severely compromised. Sue gave me the necessary exercises to build the strength back in my leg which also resulted in increased confidence with walking, gardening and general chores. I walk totally unaided now and continue with the classes to maintain flexibility and balance to avoid future falls. The classes allow for each individual to move at their own pace. Excellent!",
    rating: 5,
    image: "./images/testimonials/sue-mcavilley.jpg",
  },
  {
    name: "Bill Powell",
    subtitle: "Class member",
    text: 'I have been attending Sue\'s weekly classes since March. I had broken bones in my back two years ago and my mobility was limited and my balance was affected. One hour of gentle exercise each week has helped me to improve in both areas. This week I visited my physiotherapist and she was particularly surprised by my ability to "jump" from my chair to a standing position. I believe Sue\'s classes are largely responsible for this improvement.',
    rating: 5,
    image: "./images/testimonials/bill-powell.jpg",
  },
];
