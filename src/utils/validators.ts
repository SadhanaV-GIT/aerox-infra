export const isEmailValid = (email: string) => /\S+@\S+\.\S+/.test(email);

export const isPhoneValid = (phone: string) => /^\+?[0-9]{7,15}$/.test(phone);

export const isNotEmpty = (value: string) => value.trim().length > 0;
