import type { Metadata } from "next";
import { Building2, ChevronDown, Factory, Package, Store, Truck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { EntityCard } from "@/components/beyond-retail/EntityCard";
import { beyondRetail } from "@/config/beyondRetail";

export const metadata: Metadata = {
  title: "Beyond Retail Data Model | Beyond Syntax Labs",
  description: "Explore the canonical Beyond Retail company, locations, products, and suppliers.",
};

const relationships = [
  ["Company", "Beyond Retail", "Owns the retail supply-chain network"],
  ["Distribution", "Warehouses", "Receive, hold, and transfer product stock"],
  ["Retail", "Stores", "Serve customers across Delhi"],
  ["Catalog", "Products", "Products managed through inventory"],
] as const;

export default function BeyondRetailPage() {
  return (
    <div className="pb-20 pt-14 sm:pt-20">
      <Container>
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-cyan-600 uppercase dark:text-cyan-300">
          Canonical learning world
        </p>
        <div className="mt-4 max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.05em] text-zinc-950 sm:text-6xl dark:text-white">
            Beyond Retail data model
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            The fictional retail supply-chain company behind every Beyond Syntax Labs example. Its entities are deliberately consistent, so learners can focus on engineering rather than decoding a new domain.
          </p>
        </div>

        <section
          className="mt-12 rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-50/80 via-white to-indigo-50/50 p-6 shadow-sm sm:p-9 dark:border-cyan-300/20 dark:bg-gradient-to-br dark:from-cyan-400/10 dark:via-zinc-950 dark:to-indigo-500/10"
          aria-labelledby="hierarchy-heading"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyan-100 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-200">
              <Building2 size={24} />
            </span>
            <div>
              <p className="font-mono text-xs font-semibold uppercase text-cyan-700 dark:text-cyan-200">
                Company · New Delhi, India
              </p>
              <h2 id="hierarchy-heading" className="mt-1 text-2xl font-bold text-zinc-950 dark:text-white">
                {beyondRetail.company.companyName}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {beyondRetail.company.description}
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-4">
            {relationships.map(([label, title, description], index) => (
              <div
                key={title}
                className="relative rounded-2xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-black/20"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300/80">
                  {label}
                </p>
                <p className="mt-2 font-bold text-zinc-950 dark:text-white">{title}</p>
                <p className="mt-1 text-sm leading-5 text-zinc-600 dark:text-zinc-400">{description}</p>
                {index < relationships.length - 1 && (
                  <ChevronDown
                    className="absolute -bottom-6 left-1/2 z-10 size-5 -translate-x-1/2 rounded-full border border-zinc-200 bg-white p-1 text-zinc-500 shadow-sm md:-right-6 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:rotate-[-90deg] dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-500"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="warehouses-heading">
          <SectionHeading
            icon={<Factory size={20} />}
            eyebrow="Distribution network"
            title="Warehouses"
            count={beyondRetail.warehouses.length}
            id="warehouses-heading"
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {beyondRetail.warehouses.map((warehouse) => (
              <EntityCard
                key={warehouse.locationId}
                entityId={warehouse.locationId}
                entityName={warehouse.locationName}
                description={warehouse.description}
                icon={<Factory size={20} />}
              />
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="stores-heading">
          <SectionHeading
            icon={<Store size={20} />}
            eyebrow="Retail network"
            title="Stores"
            count={beyondRetail.stores.length}
            id="stores-heading"
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beyondRetail.stores.map((store) => (
              <EntityCard
                key={store.locationId}
                entityId={store.locationId}
                entityName={store.locationName}
                description={store.description}
                icon={<Store size={20} />}
              />
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="products-heading">
          <SectionHeading
            icon={<Package size={20} />}
            eyebrow="Inventory catalog"
            title="Products"
            count={beyondRetail.products.length}
            id="products-heading"
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beyondRetail.products.map((product) => (
              <EntityCard
                key={product.productId}
                entityId={product.productId}
                entityName={product.productName}
                description={product.description}
                icon={<Package size={20} />}
              />
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="suppliers-heading">
          <SectionHeading
            icon={<Truck size={20} />}
            eyebrow="Supply network"
            title="Suppliers"
            count={beyondRetail.suppliers.length}
            id="suppliers-heading"
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {beyondRetail.suppliers.map((supplier) => (
              <EntityCard
                key={supplier.supplierId}
                entityId={supplier.supplierId}
                entityName={supplier.supplierName}
                description={supplier.description}
                icon={<Truck size={20} />}
              />
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

function SectionHeading({
  icon,
  eyebrow,
  title,
  count,
  id,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  count: number;
  id: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase text-cyan-700 dark:text-cyan-300">
          {icon}
          {eyebrow}
        </p>
        <h2 id={id} className="mt-2 text-3xl font-bold tracking-[-0.04em] text-zinc-950 dark:text-white">
          {title}
        </h2>
      </div>
      <p className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs text-zinc-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
        {count} entities
      </p>
    </div>
  );
}
