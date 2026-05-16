export const validatePakistaniPhone = (phone: string): boolean => {
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  const pkRegex = /^((\+92)?(0092)?(92)?(0)?)(3[0-9]{2})[0-9]{7}$/;
  return pkRegex.test(cleanPhone);
};

export const formatE164 = (phone: string): string => {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  if (cleanPhone.startsWith('92')) return `+${cleanPhone}`;
  if (cleanPhone.startsWith('03')) return `+92${cleanPhone.substring(1)}`;
  if (cleanPhone.length === 10) return `+92${cleanPhone}`;
  return `+${cleanPhone}`;
};
