import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product, priority = false }) {
  const [first, second] = product.image;
  const onSale = product.price > product.offerPrice;

  return (
    <Link href={`/product/${product._id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <Image
          src={first}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className={`object-cover object-top transition duration-700 group-hover:scale-[1.03] ${
            second ? "group-hover:opacity-0" : ""
          }`}
        />
        {second && (
          <Image
            src={second}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover object-top opacity-0 transition duration-700 group-hover:opacity-100"
          />
        )}
        {!product.inStock && (
          <span className="absolute left-3 top-3 bg-ivory px-2 py-1 text-[10px] font-semibold uppercase tracking-label">
            Sold out
          </span>
        )}
        {product.inStock && onSale && (
          <span className="absolute left-3 top-3 bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-label text-white">
            Sale
          </span>
        )}
      </div>
      <div className="pt-3">
        <p className="eyebrow">{product.category}</p>
        <h3 className="mt-1 font-sans text-sm font-medium leading-snug">{product.name}</h3>
        <p className="mt-1 text-sm">
          {formatPrice(product.offerPrice)}
          {onSale && <span className="ml-2 text-stone line-through">{formatPrice(product.price)}</span>}
        </p>
      </div>
    </Link>
  );
}
