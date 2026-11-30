import { products } from './products';

// Client 2026-11-30: a mix of all three categories, not only fruit.
const collageIds = ['flavoured-makhana', 'jowar-puffs', 'freeze-dried-strawberry-slices', 'chickpea-puffs'];

/** Decorative grid of real product photos. Callers mark the container aria-hidden. */
export function ProductCollage() {
  const photos = collageIds
    .map(id => products.find(product => product.id === id))
    .filter(product => product?.image);
  return (
    <div className="photo-collage">
      {photos.map(product => product?.image && (
        <img key={product.id} className={product.image.illustrative ? 'is-illustrative' : undefined} src={product.image.src} width={product.image.width} height={product.image.height} alt="" loading="lazy" decoding="async" />
      ))}
    </div>
  );
}
