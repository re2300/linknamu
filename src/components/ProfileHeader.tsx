import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="mt-6 flex flex-col items-center text-center">
      <div className="relative h-24 w-24 overflow-hidden rounded-full ring-1 ring-zinc-200 ring-offset-4 ring-offset-zinc-50 dark:ring-zinc-700 dark:ring-offset-zinc-950">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="96px" className="object-cover" priority />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-emerald-600 text-3xl font-semibold text-white">
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-5 text-xl font-semibold tracking-tight">{name}</h1>
      <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">{bio}</p>
    </section>
  );
}
