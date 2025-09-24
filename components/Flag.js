import Image from 'next/image';

export default function Flag({ file, country, alt }) {
  return (
    <div className="text-center">
      <Image
         src={`/${file}`}   
        alt={alt ?? `drapeau ${country}`}
        width={64}
        height={48}
        className="mx-auto w-16 h-12 object-cover rounded shadow"
      />
      <p className="mt-2">{country}</p>
    </div>
  );
}