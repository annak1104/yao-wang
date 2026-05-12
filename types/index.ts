export type Service = {
  id: string;
  title: string;
  description: string;
  price: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  photo: string;
};

export type Review = {
  id: string;
  name: string;
  city: string;
  text: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
