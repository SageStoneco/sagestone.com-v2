import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { industryPages } from "../../content/industries";

/* Pick a business type, see what piles up and what SageStone takes on.
   Every panel stays in the prerendered HTML so its copy and link are crawlable. */
export function HandOffPicker() {
  return (
    <Tabs.Root defaultValue={industryPages[0].slug}>
      <Tabs.List aria-label="Type of business" className="flex flex-wrap gap-2.5">
        {industryPages.map((industry) => (
          <Tabs.Trigger
            key={industry.slug}
            value={industry.slug}
            className="min-h-11 rounded-full border border-charcoal/20 px-5 text-[0.95rem] font-medium text-charcoal transition-colors hover:border-sage-ink hover:text-sage-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=active]:border-charcoal data-[state=active]:bg-charcoal data-[state=active]:text-cloud dark:border-chalk/25 dark:text-chalk dark:data-[state=active]:border-chalk dark:data-[state=active]:bg-chalk dark:data-[state=active]:text-pine"
          >
            {industry.name}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {industryPages.map((industry) => (
        <Tabs.Content
          key={industry.slug}
          value={industry.slug}
          forceMount
          className="mt-10 rounded-lg animate-in fade-in duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-8 focus-visible:ring-offset-background data-[state=inactive]:hidden md:mt-12"
        >
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h3 className="text-[1.35rem] leading-tight text-charcoal dark:text-chalk">What piles up</h3>
              <ul className="mt-5 flex flex-col gap-4">
                {industry.pains.map((pain) => (
                  <li key={pain} className="text-[1.05rem] leading-relaxed text-slate-olive dark:text-muted-foreground">
                    {pain}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[1.35rem] leading-tight text-charcoal dark:text-chalk">What we take on</h3>
              <dl className="mt-5 border-b border-border">
                {industry.tasks.slice(0, 4).map((task) => (
                  <div key={task.title} className="grid gap-1 border-t border-border py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <dt className="font-medium text-charcoal dark:text-chalk">{task.title}</dt>
                    <dd className="text-[1rem] leading-relaxed text-slate-olive dark:text-muted-foreground">{task.body}</dd>
                  </div>
                ))}
              </dl>
              <Link
                to={`/industries/${industry.slug}`}
                className="group mt-7 inline-flex items-center gap-2 font-medium text-sage-ink underline-offset-4 hover:underline"
              >
                More on {industry.name} support
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
