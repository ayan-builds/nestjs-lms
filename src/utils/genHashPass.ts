import bcrypt from 'bcrypt';
export const genHashPass = async (pass: string) => {
  const saltRounds = 10;
  const hash = await bcrypt.hash(pass, saltRounds);
  return hash;
};
