import Image from "next/image";

interface CallCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export default function CallCard({ title, description, imageSrc, imageAlt }: CallCardProps) {
  return (
    <div className="w-full md:w-1/2 bg-background-secondary p-2 md:p-3">
      {/* unoptimized: в <img src> стоит постоянный адрес файла, а не
          /_next/image?url=…, чтобы поиск по картинкам связывал скриншот с
          сайтом. Исходники уже WebP по 33–47 КБ, оптимизатор почти ничего
          не экономил. */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={700}
        height={400}
        unoptimized
        className="w-full h-auto"
      />
      <div className="mt-6 md:mt-8 lg:mt-10 px-2 md:px-3 pb-6 md:pb-8 lg:pb-10 text-center">
        <h3 className="title-medium-semibold">{title}</h3>
        <p className="body-text text-text-secondary mt-2 lg:w-[65%] lg:mx-auto whitespace-pre-line">{description}</p>
      </div>
    </div>
  );
}
