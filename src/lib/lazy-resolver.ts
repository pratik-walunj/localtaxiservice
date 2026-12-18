import type { FieldValues, Resolver } from "react-hook-form";

type ZodResolverSchema = Parameters<typeof import("@hookform/resolvers/zod").zodResolver>[0];

/**
 * A react-hook-form resolver that loads zod and the schema the first time the form is
 * validated (on blur or submit), instead of with the page. This keeps about 45 KB of
 * JavaScript off every page that shows a booking form.
 */
export function lazyZodResolver<T extends FieldValues>(load: () => Promise<ZodResolverSchema>): Resolver<T> {
  let resolver: Resolver<T> | null = null;
  return async (values, context, options) => {
    if (!resolver) {
      const [{ zodResolver }, schema] = await Promise.all([import("@hookform/resolvers/zod"), load()]);
      resolver = zodResolver(schema) as unknown as Resolver<T>;
    }
    return resolver(values, context, options);
  };
}
