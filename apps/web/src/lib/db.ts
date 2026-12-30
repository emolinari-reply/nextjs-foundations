import "server-only";

// Product writes are unavailable until a persistent database is configured.
export const db = {
  products: {
    async update(_args: {
      where: { id: string };
      data: { name?: string; price?: number; inventory?: number };
    }): Promise<void> {
      throw new Error("Product updates require a configured database.");
    },
    async delete(_args: { where: { id: string } }): Promise<void> {
      throw new Error("Product deletion requires a configured database.");
    },
  },
};
