import { Brand } from '@/components/brand';

type AuthArtworkProps = {
  imageUrl?: string;
  alt: string;
};

export function AuthArtwork({ imageUrl, alt }: AuthArtworkProps) {
  return (
    <div
      className="relative hidden min-h-screen overflow-hidden bg-[#dce9df] lg:block"
      dir="ltr"
    >
      {imageUrl && <div className="absolute inset-0 bg-cover bg-center" role="img" aria-label={alt} style={{ backgroundImage: `url(${imageUrl})` }} />}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-8 py-7">
        <Brand compact />
      </div>
      {!imageUrl && (
        <>
          <div className="absolute -start-24 top-16 size-[34rem] rounded-full bg-sun/80" />
          <div className="absolute bottom-0 start-[17%] h-[67%] w-[42%] rounded-t-[14rem] border-[26px] border-pine border-b-0" />
          <div className="absolute bottom-0 end-[20%] flex h-[48%] w-[27%] items-center justify-center rounded-t-[9rem] bg-coral text-[8rem] font-serif text-[#f8ab98]">K</div>
          <p className="absolute bottom-10 end-10 max-w-40 text-xs uppercase leading-6 tracking-[0.28em] text-pine">A softer way to live</p>
        </>
      )}
    </div>
  );
}
