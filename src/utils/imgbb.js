/**
 * Uploads an image file to ImgBB using NEXT_PUBLIC_IMGBB_API_KEY
 * and returns the hosted image URL.
 */
export async function uploadImageToImgBB(file) {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey || apiKey.includes("your_imgbb")) {
    throw new Error("ImgBB API key is not configured.");
  }

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body: formData,
  });

  const result = await response.json();
  if (!response.ok || !result?.data?.url) {
    throw new Error(result?.error?.message || "Image upload failed.");
  }

  return result.data.display_url || result.data.url;
}
