interface PageHeaderProps {
  title: string;
  deck: string;
  meta: { label: string; value: string }[];
}

export function PageHeader({ title, deck, meta }: PageHeaderProps) {
  return (
    <header className="border-b-2 border-ink pb-9 pt-10 sm:pb-11 sm:pt-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h1 className="font-poster text-[clamp(2.75rem,6vw,5.25rem)]">
            {title}
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-soft sm:text-lg">
            {deck}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule pt-5 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium text-muted">{item.label}</dt>
              <dd className="mt-1 text-sm font-semibold text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
