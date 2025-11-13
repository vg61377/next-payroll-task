export const getFullImageUrl = (path: string) => {
  if (!path) return "/placeholder.png"; 
  return path.startsWith("http") ? path : `${process.env.NEXT_PUBLIC_API_BASE_URL}${path}`;
};
