import { useContext } from 'react';
import { ArtworkRoot } from './artwork';

export default function SceneImage({ name, width, height, sizes }) {
  const root = useContext(ArtworkRoot);
  const src = root + name + '.webp';
  return (
    <img
      loading="lazy"
      decoding="async"
      alt=""
      width={width}
      height={height}
      sizes={sizes}
      srcSet={sizes ? `${root}mobile/${name}.webp 816w, ${src} ${width}w` : undefined}
      src={src}
    />
  );
}
