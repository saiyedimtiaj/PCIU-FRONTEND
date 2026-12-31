import PhotoGallery from "./_ui/PhotoGallery";
import { getHomeGallery } from "@/lib/api/home";

export default async function GallerySection() {
  const gallery = await getHomeGallery();

  return <PhotoGallery items={gallery} />;
}
