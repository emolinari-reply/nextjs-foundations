import "server-only";

// A persistent database has not been configured for these examples.
export const db = {
  post: {
    async create(_args: { data: { title: string; content: string } }): Promise<{ slug: string }> {
      throw new Error("Post creation requires a configured database.");
    },
  },
  products: {
    async update(_args: { where: { id: string }; data: { name: string; price: number } }): Promise<void> {
      throw new Error("Product updates require a configured database.");
    },
  },
};
