import Image from 'next/image'

export type Person = { name: string; role: string; bio?: string; image: string }

export default function TeamCard({ person }: { person: Person }) {
  return (
    <article className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-navy-800 shadow-card hover:shadow-card-hover ring-1 ring-black/5 hover:ring-gold-400/60 transition-all duration-500">
      <Image src={person.image} alt={person.name} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
        className="object-cover object-top group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-800 via-navy-800/30 to-transparent opacity-90" />
      <span className="absolute top-0 left-0 h-1 w-0 bg-gold-400 group-hover:w-full transition-all duration-500" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-400">{person.role}</p>
        <h3 className="font-heading font-bold text-white text-lg leading-tight mt-1">{person.name}</h3>
        {person.bio && (
          <p className="text-white/75 text-sm leading-relaxed max-h-0 opacity-0 overflow-hidden group-hover:max-h-32 group-hover:opacity-100 group-hover:mt-3 transition-all duration-500">
            {person.bio}
          </p>
        )}
      </div>
    </article>
  )
}
