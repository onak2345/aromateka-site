// Сначала настоящее фото images/photos/product-N.jpg, если файла нет — прежняя картинка
export function Photo({ product, className, sizes }) {
  const src = (w) => `images/${product.image}-${w}.jpg`;
  const fallback = (e) => { const i = e.currentTarget; i.onerror = null; i.srcset = `${src(480)} 480w, ${src(640)} 640w, ${src(960)} 960w`; i.src = src(640); };
  return <img key={product.id} className={className} src={`images/photos/${product.image}.jpg`} onError={fallback} sizes={sizes} width="640" height="480" alt={product.alt} style={{ aspectRatio: '4 / 3', objectFit: 'cover' }} />;
}
