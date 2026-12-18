import Image, { type ImageProps } from "next/image";

/** Hosts configured in next.config.ts images.remotePatterns. */
const OPTIMIZABLE = [/^\/media\//, /^https:\/\/images\.unsplash\.com\//, /^https:\/\/res\.cloudinary\.com\//, /^https:\/\/ik\.imagekit\.io\//, /^https:\/\/[^/]+\.googleusercontent\.com\//];

/** next/image wrapper: optimises known hosts and uploaded media, passes others through untouched. */
export function MediaImage(props: ImageProps & { src: string }) {
  const optimizable = OPTIMIZABLE.some((r) => r.test(props.src)) && !props.src.endsWith(".svg");
  return <Image {...props} unoptimized={props.unoptimized ?? !optimizable} alt={props.alt} />;
}
