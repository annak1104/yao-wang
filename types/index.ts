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

export type Promotion = {
  id: string;
  title: string;
  description: string;
  date: string;
};

export type ContactRequest = {
  id: string;
  name: string;
  phone: string;
  message?: string;
  createdAt: string;
};
