import { DevElement } from '~/components/DevElement/DevElement';
import { LazyRotatingText } from '~/components/lazy/LazyRotatingText';
import { TITLES } from '~/constants';

export function HeroSection() {
  return (
    <section className="w-full py-10 pt-[25vh] text-center">
      <div className="relative z-10 mx-auto flex w-fit max-w-4xl flex-col gap-5 px-4 text-end">
        <h1 className="text-cyan-400 [text-shadow:0_0_16px_rgba(34,211,238,0.6)]">
          Barry Michael Doyle
        </h1>
        {/*
          Deliberately not a heading: it's a decorative restatement of the h1,
          so it stays out of the document outline.
        */}
        <p className="flex flex-1 justify-end gap-2 text-end text-2xl leading-6 font-semibold text-cyan-400 [text-shadow:0_0_12px_rgba(34,211,238,0.6)] md:text-[2rem] md:leading-10 lg:text-[2.25rem] lg:leading-12">
          <LazyRotatingText
            texts={TITLES.map((title) => title.replaceAll(' Engineer', ''))}
            staggerFrom="last"
            transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            staggerDuration={0.025}
            rotationInterval={2500}
          />{' '}
          Engineer
        </p>
        <div className="flex w-full justify-end">
          <DevElement className="color-white w-129 max-w-full" />
        </div>
      </div>
    </section>
  );
}
