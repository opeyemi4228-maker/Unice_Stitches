export default function Prose({ children }) {
  return (
    <div className="container-page max-w-3xl pb-24 text-[15px] leading-relaxed text-ink/80 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:text-3xl [&_h2]:text-ink [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
      {children}
    </div>
  );
}
