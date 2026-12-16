import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="mt-4 flex flex-col items-center text-center">
      <div className="relative h-28 w-28 overflow-hidden rounded-full ring-4 ring-white shadow-md dark:ring-gray-800 sm:h-32 sm:w-32">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="128px" className="object-cover" priority />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-600 text-4xl font-bold text-white">
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-4 text-xl font-bold sm:text-2xl">{name}</h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 sm:text-base">{bio}</p>
    </section>
  );
}
